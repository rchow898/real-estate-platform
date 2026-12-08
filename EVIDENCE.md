# Engineering & Resilience Evidence

## Chaos & Resilience Drill Log

### Drill 1: Database Disconnect Test — PASS
- **Action:** Stopped PostgreSQL container (`docker compose -f docker-compose.prod.yml stop db`) and refreshed `http://localhost`.
- **Observed Behavior:**
  - Page header (`Featured Real Estate`) remained intact with zero unhandled React exceptions in Chrome DevTools Console.
  - Accessible error banner (`role="alert"`, `aria-live="assertive"`) displayed `"Service Temporarily Unavailable"` with a keyboard-focusable **Retry Connection** button.
- **Recovery:** Started `db`, waited 5 seconds, tabbed to **Retry Connection**, and pressed `Enter`. The alert dismissed and property cards repopulated without a page reload.

### Drill 2: Malformed Media & RESO 500 API Failure — PASS
- **Broken Image Fallback (`prop-101`):**
  - Updated `prop-101` `image_url` in PostgreSQL to `https://broken-domain.invalid/missing-house.jpg` and reloaded `http://localhost`.
  - Confirmed `prop-101` rendered the clean gray `"Property Photo Unavailable"` inline SVG fallback while preserving its `16:9` aspect ratio, 3-column grid alignment, and `alt` text before restoring the valid image URL.
- **BullMQ Exponential Backoff (`https://httpstat.us/500`):**
  - Pointed `RESO_API_BASE_URL` to an HTTP `500` endpoint, restarted `api`, and triggered `POST /api/admin/trigger-sync`.
  - Verified in container logs that BullMQ caught the upstream `500` error, retried with exponential backoff (`2s`, `4s`, `8s` delays), and moved the failed job cleanly into the Redis failed queue without crashing the Node server or altering existing PostgreSQL property records.

### Drill 3: Blindfolded Keyboard & Screen Reader Defense
- **Screen Reader Used:** Windows Narrator / NVDA
- **Date Tested:** 2026-12-08

| Task | What to Do | What You Must Hear Announced | Pass / Fail |
| :--- | :--- | :--- | :--- |
| **1. Landmark Navigation** | Navigate through the page structure | Announces `"Featured Real Estate, heading level 1"`, `"Property search filters, search"`, and `"Sponsored Content, complementary"` | |
| **2. Filter Form** | Tab into both dropdowns and the submit button | Announces `"Min Price, pop up button"` and `"Property Type, pop up button"` (never `"unlabeled select"`) | |
| **3. Sponsor Identification** | Navigate to the sponsor call-to-action link | Clearly reads `"Sponsored"` before the headline, and announces `"Check Eligibility: Pacific Coast Mortgage (opens in a new tab), link"` | |
| **4. Property Card Facts** | Step through the first property card | Reads price, title (`"heading level 3"`), full street address, and the specs list (`"3 beds, 2 baths, 2,100 sqft"`) without reading raw HTML or duplicate text | |
| **5. Save Favorite Toggle** | Tab to the heart button and press `Space` | Announces `"Save 1428 Elm Avenue to favorites, toggle button, not pressed"` → after pressing `Space`, announces `"pressed"` | |

#### Terminal & Accessibility Notes
- _Paste any screen reader adjustments or terminal output here._