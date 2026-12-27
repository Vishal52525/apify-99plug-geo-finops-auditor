# 99plug AI Citation (GEO), Technical SEO & SaaS FinOps Auditor

Audit 1 to 100 B2B websites per run for **AI Search Citation Readiness (GEO / AEO)**, **12 AI bot crawler permissions** (`GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`), **`/llms.txt` discovery**, **Schema.org JSON-LD depth**, **edge security headers**, **TTFB speed**, and **replaceable closed-SaaS spend** — exported as clean **JSON, CSV, Excel, or MCP tool output**.

Built by **[99plug.com](https://99plug.com)** — open-source alternative to Profound, Peec AI, and Otterly.AI ([Free Web Tracker](https://99plug.com/open-geo)).

---

## Why Agencies, SEO Teams & AI Agents Use This Actor

- **Zero Proxy Burn (Ultra-Fast):** Lightweight direct HTTP auditing completes 20+ domains in seconds with predictable **Pay-Per-Event** pricing.
- **12 AI Search Crawlers Audited:** Instantly catches accidental `robots.txt` blocks hurting ChatGPT Search, Claude, Perplexity, and Google AI Overviews citations.
- **Built for Sales & Agency Prospecting:** Returns a ready-to-share `https://99plug.com/plug?url=...` scorecard link and estimated monthly closed-SaaS savings for every domain.
- **Native n8n, Make, Clay & MCP Ready:** Clean, typed JSON output schema works directly inside autonomous AI agents (`Claude Code`, `Cursor`, `ChatGPT`, `n8n`, `Make.com`).

---

## Pricing (Pay-Per-Event)

| Event | Trigger | Price (USD) | Notes |
| :--- | :--- | ---: | :--- |
| `audit-completed` | 1 successfully audited domain | **$0.05 / domain** | Unreachable / failed URLs are **not** charged |

Example: Auditing 100 B2B prospect websites = **$5.00 total** (vs $95–$1,000/mo closed GEO SaaS subscriptions).

---

## Input Parameters

| Field | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `urls` | `string[]` | `["https://99plug.com"]` | List of public website URLs or domains to audit (1–100 per run) |
| `concurrency` | `integer` | `3` | Parallel audit workers (1–10) |
| `includeSwaps` | `boolean` | `true` | Include detected closed-SaaS tools & open-source Docker replacement savings |

---

## Sample Output JSON

```json
{
  "url": "https://99plug.com",
  "httpStatus": 200,
  "ttfbMs": 26,
  "overallScore": 96,
  "grade": "A+",
  "aiDiscovery": {
    "robotsTxt": true,
    "llmsTxt": true,
    "sitemapXml": true,
    "jsonLdCount": 2,
    "blockedAiBots": []
  },
  "securityHeaders": {
    "hsts": true,
    "csp": true,
    "xFrameOptions": true,
    "xContentTypeOptions": true
  },
  "detectedPaidSaas": [],
  "estimatedMonthlySavingsUsd": 0,
  "shareableScorecardUrl": "https://99plug.com/plug?url=https%3A%2F%2F99plug.com"
}
```

---

## API, JavaScript, Python & MCP Integration

### Call via Apify JavaScript SDK
```js
import { ApifyClient } from "apify-client";
const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor("aesthetic_essence/apify-99plug-geo-finops-auditor").call({
  urls: ["https://99plug.com", "https://example.com"],
  concurrency: 3,
});
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
```

### Connect 99plug Free 17-Tool Remote MCP (Claude Code · Cursor · Gemini CLI)
```bash
claude mcp add --transport http 99plug https://99plug.com/api/mcp
```

### Explore More Open-Source FinOps & GEO Tools
- **Free 4-Domain Competitive AI Visibility Tracker:** [99plug.com/open-geo](https://99plug.com/open-geo)
- **WhatsApp + Twenty CRM + n8n Agency-in-a-Box:** [99plug.com/agency-box](https://99plug.com/agency-box)
- **MIT FinOps CLI (`v1.2.0`):** [github.com/Vishal52525/99plug-finops-cli](https://github.com/Vishal52525/99plug-finops-cli)
- **64 Free B2B SaaS FinOps Calculators:** [99plug.com/tools](https://99plug.com/tools)
