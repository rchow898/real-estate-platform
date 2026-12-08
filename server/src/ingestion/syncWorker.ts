import { Queue, Worker, Job } from 'bullmq';
import { Redis } from 'ioredis';

const connection = new Redis(process.env.REDIS_URL || 'redis://redis:6379', {
  maxRetriesPerRequest: null,
});

export const syncQueue = new Queue('mls-sync-queue', {
  connection,
  defaultJobOptions: {
    attempts: 3, // Retry up to 3 times on failure
    backoff: {
      type: 'exponential',
      delay: 2000, // Wait 2s, then 4s, then 8s between retries
    },
    removeOnComplete: 50,
    removeOnFail: false, // Keep failed jobs in Redis for inspection
  },
});

export const syncWorker = new Worker(
  'mls-sync-queue',
  async (job: Job) => {
    const baseUrl = process.env.RESO_API_BASE_URL;
    if (!baseUrl) {
      throw new Error('RESO_API_BASE_URL is not configured');
    }

    console.log(`[MLS Sync] Attempt ${job.attemptsMade + 1} fetching from ${baseUrl}...`);

    const response = await fetch(baseUrl);
    if (!response.ok) {
      throw new Error(`RESO API failed with HTTP ${response.status}`);
    }

    const data = await response.json();
    console.log(`[MLS Sync] Sync completed successfully.`);
    return data;
  },
  { connection }
);

syncWorker.on('failed', (job, err) => {
  console.error(
    `[MLS Sync] Job ${job?.id} failed (attempt ${job?.attemptsMade}/${job?.opts.attempts}): ${err.message}`
  );
});