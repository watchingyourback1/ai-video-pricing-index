# AIVideoWatch — 2026 AI Video Pricing, API Floors & Official MCP Documentation

**Canonical Live Platform:** [https://aivideowatch.com](https://aivideowatch.com)  
**Interactive Cost-Per-Clip Calculator:** [https://aivideowatch.com/cost-per-clip-calculator](https://aivideowatch.com/cost-per-clip-calculator)  
**299 Direct Pay-Per-Second API Pricing Table:** [https://aivideowatch.com/api-pricing](https://aivideowatch.com/api-pricing)  
**Open Datasets & Academic DOIs Hub:** [https://aivideowatch.com/datasets](https://aivideowatch.com/datasets)  
**REST API, OpenAPI 3.1 & Embed Badges:** [https://aivideowatch.com/api-docs](https://aivideowatch.com/api-docs)

---

## What AIVideoWatch Audits

AIVideoWatch is an independent AI video pricing and cross-platform arbitrage benchmark tracking **53 platforms**, **31 canonical video models** (including Seedance 2.5, Kling 4.0, Wan 3.0, Google Veo 3.1, Magi-2, Sora 2, and Runway Gen-4.5), **232 retail subscription plans**, and **299 direct pay-per-second API endpoints** under a **CC BY 4.0** open-data license.

Instead of comparing raw token or credit bundles, every offer is normalized into:

1. **Raw Single-Try Cost (`1.0x`)** — USD per generated second and per 10-second clip.
2. **Production Retry-Adjusted Cost (`2.5x` T2V / `3.0x` Conservative)** — real cost per *usable* finished clip after prompt/motion retries ([Retry Tax Methodology](https://aivideowatch.com/guides/ai-video-retry-tax-real-cost-per-minute)).
3. **Cross-Platform Arbitrage Spread** — highlighting where aggregator wrappers charge **3x to 15.8x** more than the cheapest verified host for the exact same underlying model ([Aggregator Markup Audit](https://aivideowatch.com/guides/multi-model-aggregator-markup-audit)).

---

## Official Remote & Stdio MCP Server (`com.aivideowatch/pricing-mcp`)

Give Claude Code, Cursor, Windsurf, Cline, or any MCP-compatible AI agent real-time AI video pricing & budget math with zero API keys:

### Streamable HTTP (Zero Install, No Auth)

```json
{
  "mcpServers": {
    "aivideowatch": {
      "url": "https://aivideowatch.com/api/mcp"
    }
  }
}
```

### Local Stdio via `npx`

```json
{
  "mcpServers": {
    "aivideowatch": {
      "command": "npx",
      "args": ["-y", "aivideowatch", "mcp"]
    }
  }
}
```

- **Exposed Read-Only Tools:** `cheapest_video_model`, `calculate_cost_per_clip`, `compare_video_models`, `list_top_video_platforms`
- **Official MCP Registry:** `com.aivideowatch/pricing-mcp` (`v1.0.1`)
- **Glama Connector (Grade A):** [https://glama.ai/mcp/connectors/com.aivideowatch/pricing-mcp](https://glama.ai/mcp/connectors/com.aivideowatch/pricing-mcp)

---

## Free Unauthenticated JSON, CSV & `llms.txt` Endpoints

| Feed | URL | Format |
| :--- | :--- | :--- |
| Full Pricing & Plan Dataset | [https://aivideowatch.com/api/v1/pricing.json](https://aivideowatch.com/api/v1/pricing.json) | JSON (`CORS *`) |
| Cost-Per-Usable-Clip Benchmark | [https://aivideowatch.com/api/v1/cost-per-clip.json](https://aivideowatch.com/api/v1/cost-per-clip.json) | JSON (`CORS *`) |
| Cost-Per-Clip CSV Export | [https://aivideowatch.com/api/v1/cost-per-clip.csv](https://aivideowatch.com/api/v1/cost-per-clip.csv) | CSV |
| OpenAPI 3.1 Specification | [https://aivideowatch.com/api/v1/openapi.json](https://aivideowatch.com/api/v1/openapi.json) | OpenAPI 3.1 |
| LLM Context Summary | [https://aivideowatch.com/llms.txt](https://aivideowatch.com/llms.txt) | Markdown |

---

## Benchmark Guides, Comparisons & Permanent DOIs

- [2026 AI Video Pricing Report](https://aivideowatch.com/guides/2026-ai-video-pricing-report)
- [Cheapest AI Video APIs Ranked (2026)](https://aivideowatch.com/best/cheapest-ai-video-api)
- [How Much Does a 1-Minute AI Video Cost in 2026?](https://aivideowatch.com/guides/how-much-does-a-1-minute-ai-video-cost)
- [Kling 4.0 vs Seedance 2.5 Pricing & API Comparison](https://aivideowatch.com/compare/kling-4-0-vs-seedance-2-5)
- **CERN Zenodo Dataset DOI:** [https://doi.org/10.5281/zenodo.24715193](https://doi.org/10.5281/zenodo.24715193)
- **CERN Zenodo Technical Note Paper DOI:** [https://doi.org/10.5281/zenodo.24724427](https://doi.org/10.5281/zenodo.24724427)
- **Figshare Dataset DOI:** [https://doi.org/10.6084/m9.figshare.35171947](https://doi.org/10.6084/m9.figshare.35171947)
- **npm SDK:** [`aivideowatch`](https://www.npmjs.com/package/aivideowatch) · **PyPI SDK:** [`aivideowatch`](https://pypi.org/project/aivideowatch/)
