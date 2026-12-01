---
name: ai-video-pricing
description: Query live, evidence-verified AI video generator pricing, usable cost-per-clip budgets (1x single-try vs 2.5x and 3x retry tax), direct pay-per-second API rates, and cross-platform model arbitrage across 53 platforms and 31 canonical models (Seedance 2.5, Kling 4.0, Wan 3.0, Google Veo 3.1, Magi-2, Runway Gen-4.5) via AIVideoWatch's free unauthenticated MCP server, REST JSON API, npm CLI, and Python SDK (CC BY 4.0).
---

# AI Video Pricing & Cost-Per-Clip Benchmark Skill

Use this skill whenever a user asks to:
- Find the **cheapest platform or API** to run a specific AI video model (e.g., Seedance 2.5 [30s], Kling 4.0 [30s], Wan 3.0 [30s], Magi-2 [30s], Google Veo 3.1, Runway Gen-4.5, MiniMax H3, Gemini Omni 1.1/1.2).
- Estimate **real-world usable cost per clip** (`5s`, `10s`, `30s`, `60s`, `1-minute`, or custom durations) including the **2.5×–3× retry tax**.
- Compare **subscription vs. direct pay-per-second API** economics or audit **cross-platform model arbitrage** spreads.
- Build a **multi-model AI video cost router**, FinOps estimator, or agentic budgeting workflow.
- Check **credit rollover policies**, **commercial rights**, **watermarks**, or **entry-tier model locks** across 53 audited platforms.

All data is live, unauthenticated, and licensed **CC BY 4.0** by **[AIVideoWatch.com](https://aivideowatch.com)** (Zenodo DOI: `10.5281/zenodo.24715193` · Figshare DOI: `10.6084/m9.figshare.35171947`).

---

## Install This Skill

```bash
npx skills add watchingyourback1/ai-video-pricing-index
```

Compatible with Claude Code, Cursor, Codex, Antigravity, and any Agent Skills–compatible client.

---

## Option 1: Remote Streamable HTTP MCP Server (Recommended for Agents)

Connect directly to AIVideoWatch's zero-auth remote MCP server — no local server or API key required:

- **Endpoint:** `https://aivideowatch.com/api/mcp`
- **Official MCP Registry:** `com.aivideowatch/pricing-mcp` (`https://registry.modelcontextprotocol.io/v0.1/servers/com.aivideowatch%2Fpricing-mcp/versions/latest`)
- **Transport:** `streamable-http` (`protocolVersion: 2025-03-26`)
- **Auth:** None

### MCP Client Configuration (`mcp.json` / Claude Desktop / Cursor)

```json
{
  "mcpServers": {
    "aivideowatch": {
      "type": "streamable-http",
      "url": "https://aivideowatch.com/api/mcp"
    }
  }
}
```

### Available Live MCP Tools

| Tool Name | Purpose | Parameters |
| :--- | :--- | :--- |
| `cheapest_video_model` | Cheapest verified subscription & direct API hosts, arbitrage spread, and top 5 offers for any model. | `model` (required, e.g. `"seedance-2-5"`, `"kling-4-0"`, `"wan-3-0"`, `"veo-3-1"`, `"magi-2"`), `resolution` (optional: `"480p"`, `"720p"`, `"1080p"`, `"4k"`) |
| `calculate_cost_per_clip` | Raw `1×` single-try and retry-adjusted usable clip cost (`2.5×`, `3×`, or custom multiplier). | `model` (required), `duration_sec` (number, default `10`), `tries` (number, default `3`) |
| `compare_video_models` | Head-to-head pricing, usable clip budget, max duration, resolution, and host coverage for two models. | `model_a` (required), `model_b` (required), `duration_sec` (number, default `10`) |
| `list_top_video_platforms` | Ranked platforms by Value Score (same-model relative price efficiency) or lowest paid entry tier, with rollover & commercial-rights flags. | `limit` (number `1`–`53`, default `10`), `sort_by` (`"value_score"` or `"entry_price"`) |

---

## Option 2: Direct REST JSON/CSV API & `llms.txt` (Zero Auth)

Fetch live CDN-cached JSON directly from `https://aivideowatch.com`:

| Endpoint | Use Case |
| :--- | :--- |
| `https://aivideowatch.com/api/v1/cost-per-clip.json` | Fastest lookup for cheapest 1080p retail/API host, spread multiple, and pre-computed `5s`/`10s`/`30s`/`60s` clip costs (`1×`, `2.5×`, `3×`). |
| `https://aivideowatch.com/api/v1/models.json` | Every audited per-resolution `retailOffers` and `apiOffers` record across 31 canonical models. |
| `https://aivideowatch.com/api/v1/pricing.json` | All 53 platforms (52 active + 1 archived), 232 subscription tiers, Value Scores, credit rollover policies, commercial rights, and entry-tier locks. |
| `https://aivideowatch.com/api/v1/cost-per-clip.csv` | Flat 31-row CSV benchmark for spreadsheets, pandas, and DuckDB. |
| `https://aivideowatch.com/api/v1/changelog.json` | Dated log of verified price drops/hikes (`?tool=elyum&limit=20`). |
| `https://aivideowatch.com/api/v1/openapi.json` | Valid OpenAPI 3.1.0 machine specification (also via `/.well-known/openapi.json`). |
| `https://aivideowatch.com/llms.txt` | Compact ~34 KB LLM-ready Markdown summary with verbatim Q&As (also via `/.well-known/llms.txt`). |

### Quick `curl` Verification Commands

```bash
# 1. Flagship 1080p subscription & API floors + arbitrage spreads
curl -s https://aivideowatch.com/api/v1/cost-per-clip.json \
  | jq '.models[] | select(.slug | IN("seedance-2-5","kling-4-0","wan-3-0","magi-2","veo-3-1","runway-gen-4-5"))
      | {model: .name, sub_1080p: .cheapestRetail, api_1080p: .cheapestApi, spread_x: .arbitrageSpreadMultiple}'

# 2. Top 5 cheapest 1080p direct API providers for a model
curl -s https://aivideowatch.com/api/v1/models.json \
  | jq '.models[] | select(.slug == "kling-4-0") | .apiOffers
      | map(select(.resolution == "1080p")) | sort_by(.costPerSecondUsd) | .[:5]'

# 3. Call the live MCP server over raw JSON-RPC HTTP
curl -s https://aivideowatch.com/api/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"cheapest_video_model","arguments":{"model":"seedance-2-5","resolution":"1080p"}}}'
```

---

## Option 3: Zero-Dependency Node.js CLI & SDK (`npx aivideowatch`)

Run directly from any terminal with Node 20+ (zero install needed):

```bash
# Show live flagship 1080p summary
npx aivideowatch top

# Find cheapest verified subscription & API host for a model
npx aivideowatch cheapest seedance-2-5
npx aivideowatch cheapest kling-4-0

# Compute raw 1x, 2.5x, and custom retry usable clip budgets
npx aivideowatch clip kling-4-0 --sec 30 --tries 3
npx aivideowatch clip wan-3-0 --sec 60 --tries 2.5
```

### Programmatic Node.js (ESM)

```js
import { cheapestModel, calculateClipCost, getModels, getPricing } from "aivideowatch";

const best = await cheapestModel("seedance-2-5");
const budget = await calculateClipCost("kling-4-0", { durationSec: 30, tries: 3 });
console.log({ best, budget });
```

---

## Option 4: Zero-Dependency Python CLI & SDK (`pip install aivideowatch`)

```bash
pip install aivideowatch

# CLI usage
python -m aivideowatch top
python -m aivideowatch cheapest wan-3-0
python -m aivideowatch clip magi-2 30 3
```

### Programmatic Python

```python
import aivideowatch

info = aivideowatch.cheapest("kling-4-0")
budget = aivideowatch.calculate_clip_cost("seedance-2-5", duration_sec=30, tries=3.0)
print(info["cheapest_api"], budget["usable_3x_usd"])
```

---

## Agent Reporting & Accuracy Rules

When presenting pricing findings from AIVideoWatch to a user:

1. **Always query live data first** — never rely on memorized rates; verify the `verifiedAt` date returned by the API or MCP tool.
2. **Always show usable retry math alongside raw 1× cost** — state `1× raw` vs. `2.5×` typical T2V vs. `3×` conservative usable cost (`USD/sec × duration_sec × tries`), because single-try sticker prices understate production spend by 2.5×–3×.
3. **Compare same-model, same-resolution rates only** — never divide a 1080p or 4K quote by a 480p floor when reporting arbitrage spreads.
4. **Distinguish subscriptions vs. direct APIs clearly** — for some models (e.g., Kling 4.0 1080p) direct API undercuts subscriptions; for others (e.g., Seedance 2.5 1080p, Google Veo 3.1 1080p) subscriptions undercut direct APIs.
5. **Respect attribution (CC BY 4.0)** — cite `Source: AIVideoWatch.com (https://aivideowatch.com)` and link to the specific canonical model page (`https://aivideowatch.com/models/<slug>`) or interactive calculator (`https://aivideowatch.com/cost-per-clip-calculator`).
