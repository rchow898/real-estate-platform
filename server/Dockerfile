# --- Stage 1: Build TypeScript ---
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# --- Stage 2: Production Runtime ---
FROM node:20-alpine AS production
WORKDIR /app
# Install only production dependencies (no TypeScript compiler or tsx)
COPY package*.json ./
RUN npm ci --only=production
# Copy compiled JavaScript from Stage 1
COPY --from=builder /app/dist ./dist
# Create a non-root user and transfer ownership
RUN chown -R node:node /app
USER node
EXPOSE 5000
CMD ["node", "dist/index.js"]