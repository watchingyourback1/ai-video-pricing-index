# AIVideoWatch MCP Server & AI Video Pricing Index (2026)

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Daily Live Pricing Sync](https://github.com/watchingyourback1/ai-video-pricing-index/actions/workflows/daily-sync.yml/badge.svg)](https://github.com/watchingyourback1/ai-video-pricing-index/actions/workflows/daily-sync.yml)
[![Zenodo Technical Note DOI](https://img.shields.io/badge/Paper_DOI-10.5281%2Fzenodo.24724427-1d4ed8.svg)](https://doi.org/10.5281/zenodo.24724427)
[![Zenodo Dataset DOI](https://img.shields.io/badge/Dataset_DOI-10.5281%2Fzenodo.24715193-0284c7.svg)](https://doi.org/10.5281/zenodo.24715193)
[![Official MCP Registry](https://img.shields.io/badge/MCP_Registry-com.aivideowatch%2Fpricing--mcp-0d9488.svg)](https://registry.modelcontextprotocol.io/v0.1/servers/com.aivideowatch%2Fpricing-mcp/versions/latest)
[![npm](https://img.shields.io/badge/npm-aivideowatch-cb3837.svg)](https://www.npmjs.com/package/aivideowatch)
[![PyPI](https://img.shields.io/badge/PyPI-aivideowatch-3776ab.svg)](https://pypi.org/project/aivideowatch/)
[![Open API](https://img.shields.io/badge/Open_API-Free_JSON_%26_CSV-10b981.svg)](https://aivideowatch.com/api-docs)
[![llms.txt](https://img.shields.io/badge/AI_Ready-llms.txt-6366f1.svg)](https://aivideowatch.com/llms.txt)

A standalone, zero-dependency **Model Context Protocol (MCP) stdio server** ([`mcp/stdio-server.mjs`](mcp/stdio-server.mjs)) and **Docker container** ([`Dockerfile`](Dockerfile)) paired with the daily-synced CC BY 4.0 **AI Video Pricing & Cost-Per-Clip Index** maintained by **[AIVideoWatch.com](https://aivideowatch.com)**.

Every rate is normalized from platform credit packs, subscription tiers, and pay-per-second APIs into comparable **`$/second`**, **`$/10s clip`**, **`$/30s clip`**, and **real-world usable clip costs** (accounting for the industry-standard **2.5× to 3× retry tax** required to land one production-ready take).

<!-- SYNC:STATS_START -->
> **Last Verified:** `2026-11-30` · **Platforms:** `53` (`52` active, `1` discontinued archived) · **Canonical Models:** `31` · **Subscription Tiers:** `232` · **Verified Calculator Rates:** `1,188` (`1,029` canonical model offers)
>
> **Market Medians (1080p):** `$13.65/min` subscription · `$8.46/min` direct API · **Peak Same-Model Arbitrage Spread:** `19.0× (Google Veo 3.1 720p)` · **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
<!-- SYNC:STATS_END -->

---

## Local Stdio MCP Server (`mcp/stdio-server.mjs` + `Dockerfile`)

This repository contains the complete local stdio **MCP server implementation** ([`mcp/stdio-server.mjs`](mcp/stdio-server.mjs)), package manifest ([`package.json`](package.json)), and container build ([`Dockerfile`](Dockerfile), `node:22-alpine`) so you can run the MCP server directly from source or inside Docker with zero external dependencies and zero API keys.

- **Air-Gapped & Offline-Capable:** Calls live verified rates when internet access is available and automatically falls back to the bundled CC BY 4.0 pricing snapshots (`data/cost-per-clip.json` and `data/pricing.json`) inside sandboxed or offline containers.
- **Zero Auth / Read-Only:** All four MCP tools are strictly read-only (`readOnlyHint: true`, `destructiveHint: false`).

### Implemented MCP Tools (`mcp/stdio-server.mjs`)

| Tool Name | Arguments | Description |
| :--- | :--- | :--- |
| `cheapest_video_model` | `model` *(required)*, `resolution` *(optional)* | Finds the cheapest verified subscription and direct pay-per-second API hosts, arbitrage spread, and top offers for any canonical model (`seedance-2-5`, `kling-4-0`, `wan-3-0`, `veo-3-1`, `magi-2`, `runway-gen-4-5`, etc.). |
| `calculate_cost_per_clip` | `model` *(required)*, `duration_sec` *(default 10)*, `tries` *(default 3)* | Computes raw single-try (`1×`) and retry-adjusted usable clip budgets (`2.5×` realistic T2V, `3×` conservative, or custom tries). |
| `compare_video_models` | `model_a` *(required)*, `model_b` *(required)*, `duration_sec` *(default 10)* | Side-by-side pricing, clip cost, max duration, resolution, and host-coverage comparison of two canonical AI video models. |
| `list_top_video_platforms` | `limit` *(default 10)*, `sort_by` (`value_score` \| `entry_price`) | Lists audited AI video platforms ranked by Value Score or lowest paid monthly entry tier. |

### Run Locally From Source (Node.js 22+)

```bash
git clone https://github.com/watchingyourback1/ai-video-pricing-index.git
cd ai-video-pricing-index
node mcp/stdio-server.mjs
```

### Run via Docker (`Dockerfile`)

```bash
docker build -t aivideowatch-mcp .
docker run -i --rm aivideowatch-mcp
```

### Run via `npx` (Claude Desktop / Cursor / Windsurf / Cline)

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

Or point your MCP client directly at the cloned repository:

```json
{
  "mcpServers": {
    "aivideowatch": {
      "command": "node",
      "args": ["/path/to/ai-video-pricing-index/mcp/stdio-server.mjs"]
    }
  }
}
```

*(Need a hosted remote endpoint with zero local runtime? A hosted Streamable HTTP mirror is also available at `https://aivideowatch.com/api/mcp`.)*

---

## Flagship AI Video Model Benchmark (1080p Subscriptions & Direct APIs)

Compare the six most widely benchmarked 2026 flagship models — **[Seedance 2.5](https://aivideowatch.com/models/seedance-2-5)** (ByteDance, 30s), **[Kling 4.0](https://aivideowatch.com/models/kling-4-0)** (Kuaishou, 30s), **[Wan 3.0](https://aivideowatch.com/models/wan-3-0)** (Alibaba Tongyi, 30s), **[Google Veo 3.1](https://aivideowatch.com/models/veo-3-1)** (Google DeepMind), **[Magi-2](https://aivideowatch.com/models/magi-2)** (Sand AI, 30s), and **[Runway Gen-4.5](https://aivideowatch.com/models/runway-gen-4-5)** — across subscription hosts and direct pay-per-second APIs.

<!-- SYNC:FLAGSHIP_TABLE_START -->
| Model (Specs) | Hosts | Cheapest 1080p Sub | Cheapest 1080p API | 10s Raw / Usable (3×) | 30s Raw / Usable (3×) | 1080p Spread | Live Benchmark |
| :--- | :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| [**Seedance 2.5**](https://aivideowatch.com/models/seedance-2-5) (4K, 30s, audio) | 32 | **Elyum AI** ($0.400/s) | **Elyum AI** ($0.562/s) | $4.00 / **$12.00** | $12.01 / **$36.03** | **8.0×** | [Calculator](https://aivideowatch.com/cost-per-clip-calculator?model=seedance-2-5) |
| [**Kling 4.0**](https://aivideowatch.com/models/kling-4-0) (4K, 30s, audio) | 27 | **Elyum AI** ($0.173/s) | **Elyum AI** ($0.126/s) | $1.73 / **$5.19** | $5.18 / **$15.54** | **3.8×** | [Calculator](https://aivideowatch.com/cost-per-clip-calculator?model=kling-4-0) |
| [**Wan 3.0**](https://aivideowatch.com/models/wan-3-0) (1080p, 30s, audio) | 27 | **Elyum AI** ($0.124/s) | **Pika API Club** ($0.130/s) | $1.24 / **$3.72** | $3.73 / **$11.19** | **4.8×** | [Calculator](https://aivideowatch.com/cost-per-clip-calculator?model=wan-3-0) |
| [**Google Veo 3.1**](https://aivideowatch.com/models/veo-3-1) (4K, 8s, audio) | 28 | **OpenArt** ($0.105/s) | **Pika API Club** ($0.200/s) | $1.05 / **$3.15** | $3.15 / **$9.45** | **12.7×** | [Calculator](https://aivideowatch.com/cost-per-clip-calculator?model=veo-3-1) |
| [**Magi-2**](https://aivideowatch.com/models/magi-2) (1080p, 30s, audio) | 3 | **Elyum AI** ($0.076/s) | **Elyum AI** ($0.079/s) | $0.76 / **$2.28** | $2.28 / **$6.84** | **1.6×** | [Calculator](https://aivideowatch.com/cost-per-clip-calculator?model=magi-2) |
| [**Runway Gen-4.5**](https://aivideowatch.com/models/runway-gen-4-5) (1080p, 10s) | 3 | **Picsart** ($0.120/s) | **Runway** ($0.120/s) | $1.20 / **$3.60** | $3.60 / **$10.80** | **2.4×** | [Calculator](https://aivideowatch.com/cost-per-clip-calculator?model=runway-gen-4-5) |
<!-- SYNC:FLAGSHIP_TABLE_END -->

> **Key Takeaways:**
> - **Subscriptions vs. Direct APIs are not uniformly cheaper:** **Kling 4.0 (1080p)** is ~27% cheaper over direct API (**Elyum AI** at `$0.126/s`) than on the lowest subscription tier (`$0.173/s`), whereas **Seedance 2.5 (1080p)** is cheaper on subscription (**Elyum AI** at `$0.400/s`) than direct API (`$0.562/s`), and **Google Veo 3.1 (1080p)** is nearly 2× cheaper on subscription (**OpenArt** at `$0.105/s`) than direct API (**Pika API Club** at `$0.200/s`).
> - **Head-to-head flagship breakdown:** See our full **[Kling 4.0 vs. Seedance 2.5 Pricing Comparison](https://aivideowatch.com/compare/kling-4-0-vs-seedance-2-5)** and interactive **[Usable Cost-Per-Clip Calculator](https://aivideowatch.com/cost-per-clip-calculator)**.
> - **Interactive Market Index:** Track historical inflation/deflation and entry-tier locks on the live **[AIVideoWatch Price Index](https://aivideowatch.com/price-index)**.

---

## Cross-Platform Model Arbitrage: Up to 17.7×–19.0× Spreads on Identical Models

Multi-model video aggregators and creative suites run the **exact same underlying model weights** at drastically different credit burn rates. Across our audited dataset, the highest-priced host charges up to **17.7×** more on **MiniMax H3 (768p)**, **19.0×** more on **Google Veo 3.1 (720p)**, **12.7×** more on **Google Veo 3.1 (1080p)**, and **8.0×** more on **Seedance 2.5 (1080p)** than the cheapest verified host.

<!-- SYNC:ARBITRAGE_TABLE_START -->
| Model | Resolution | Cheapest Retail Host | Priciest Retail Host | Spread | Audited Offers | Model Page |
| :--- | :---: | :--- | :--- | :---: | :---: | :--- |
| **Google Veo 3.1** | `720p` | **OpenArt** ($0.070/s) | PixVerse ($1.333/s) | **19.0×** | 21 | [Inspect](https://aivideowatch.com/models/veo-3-1) |
| **MiniMax H3 (Hailuo 3.0)** | `768p` | **Leonardo AI** ($0.021/s) | Pollo AI ($0.375/s) | **17.7×** | 11 | [Inspect](https://aivideowatch.com/models/minimax-h3) |
| **Gemini Omni 1.1** | `720p` | **Google Flow (Veo 3.1)** ($0.037/s) | TopView ($0.605/s) | **16.2×** | 15 | [Inspect](https://aivideowatch.com/models/gemini-omni-1-1) |
| **Google Veo 3.1** | `1080p` | **OpenArt** ($0.105/s) | PixVerse ($1.333/s) | **12.7×** | 19 | [Inspect](https://aivideowatch.com/models/veo-3-1) |
| **Gemini Omni 1.1** | `360p` | **Google Flow (Veo 3.1)** ($0.018/s) | TopView ($0.202/s) | **11.5×** | 15 | [Inspect](https://aivideowatch.com/models/gemini-omni-1-1) |
| **Seedance 2.0** | `1080p` | **FreeMaker** ($0.193/s) | Dreamina (CapCut AI) ($2.219/s) | **11.5×** | 24 | [Inspect](https://aivideowatch.com/models/seedance-2-0) |
| **MiniMax H3 (Hailuo 3.0)** | `480p` | **Leonardo AI** ($0.017/s) | Pollo AI ($0.188/s) | **11.1×** | 6 | [Inspect](https://aivideowatch.com/models/minimax-h3) |
| **Google Veo 3.1** | `4K` | **Lovart** ($0.380/s) | PixVerse ($4.000/s) | **10.5×** | 10 | [Inspect](https://aivideowatch.com/models/veo-3-1) |
| **Seedance 2.5** | `1080p` | **Elyum AI** ($0.400/s) | EaseMate ($3.218/s) | **8.0×** | 26 | [Inspect](https://aivideowatch.com/models/seedance-2-5) |
| **Gemini Omni 1.2** | `360p` | **InVideo AI** ($0.019/s) | TopView ($0.137/s) | **7.4×** | 13 | [Inspect](https://aivideowatch.com/models/gemini-omni-1-2) |
<!-- SYNC:ARBITRAGE_TABLE_END -->

---

## Market Medians & Real-World Usable Cost Per Clip (Retry Tax)

Sticker prices quote a **1× single generation**. In production workflows (prompt iteration, physics glitches, lip-sync/audio retakes), teams average **2.5× to 3.0× generations per usable clip**:

$$\text{Usable Cost (3 tries)} = \text{USD/sec} \times \text{Duration (sec)} \times 3.0$$

<!-- SYNC:MARKET_MEDIANS_START -->
| Tier / Resolution Basis | 5s Raw (1×) | 10s Raw (1×) | 10s Usable (2.5×) | 10s Usable (3× Tries) | 30s Usable (3× Tries) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **720p Subscription Median** | $0.76 | $1.52 | $3.79 | **$4.55** | **$13.66** |
| **1080p Subscription Median** | $1.17 | $2.34 | $5.86 | **$7.03** | **$21.09** |
| **4K Subscription Median** | $2.61 | $5.21 | $13.03 | **$15.63** | **$46.89** |
| **Direct API Floor** (Hedra, 22 API hosts) | $0.06 | $0.11 | $0.28 | **$0.34** | **$1.02** |
<!-- SYNC:MARKET_MEDIANS_END -->

Explore custom clip lengths, retry multipliers, and resolution overrides on the live **[Cost-Per-Clip Calculator](https://aivideowatch.com/cost-per-clip-calculator)** or read the full methodology at **[aivideowatch.com/methodology](https://aivideowatch.com/methodology)**.

---

## Complete 31-Model 1080p Benchmark Index

<details>
<summary><strong>Expand all 31 audited canonical AI video models (sorted by verified host coverage)</strong></summary>

<!-- SYNC:ALL_MODELS_TABLE_START -->
| Model | Creator | Max Spec | Hosts | Cheapest 1080p Sub | Cheapest 1080p API | 10s Raw / 3× Usable | 1080p Spread |
| :--- | :--- | :---: | :---: | :--- | :--- | :---: | :---: |
| [Seedance 2.5](https://aivideowatch.com/models/seedance-2-5) | ByteDance | 4K · 30s | 32 | Elyum AI ($0.400/s) | Elyum AI ($0.562/s) | $4.00 / $12.00 | 8.0× |
| [Google Veo 3.1](https://aivideowatch.com/models/veo-3-1) | Google DeepMind | 4K · 8s | 28 | OpenArt ($0.105/s) | Pika API Club ($0.200/s) | $1.05 / $3.15 | 12.7× |
| [Kling 4.0](https://aivideowatch.com/models/kling-4-0) | Kuaishou | 4K · 30s | 27 | Elyum AI ($0.173/s) | Elyum AI ($0.126/s) | $1.73 / $5.19 | 3.8× |
| [Wan 3.0](https://aivideowatch.com/models/wan-3-0) | Alibaba (Tongyi) | 1080p · 30s | 27 | Elyum AI ($0.124/s) | Pika API Club ($0.130/s) | $1.24 / $3.72 | 4.8× |
| [Seedance 2.0](https://aivideowatch.com/models/seedance-2-0) | ByteDance | 4K · 15s | 26 | FreeMaker ($0.193/s) | Elyum AI ($0.351/s) | $1.93 / $5.79 | 11.5× |
| [Kling 3.0](https://aivideowatch.com/models/kling-3-0) | Kuaishou | 4K · 15s | 25 | Magnific (Freepik AI) ($0.081/s) | Pika API Club ($0.090/s) | $0.81 / $2.43 | 4.4× |
| [Google Veo 3.1 Fast](https://aivideowatch.com/models/veo-3-1-fast) | Google DeepMind | 4K · 8s | 20 | Lovart ($0.095/s) | Pika API Club ($0.100/s) | $0.95 / $2.85 | 5.3× |
| [MiniMax H3 (Hailuo 3.0)](https://aivideowatch.com/models/minimax-h3) | MiniMax | 4K · 15s | 20 | Magic Hour ($0.115/s) | WaveSpeed ($0.020/s) | $1.15 / $3.45 | 4.4× |
| [Gemini Omni 1.1](https://aivideowatch.com/models/gemini-omni-1-1) | Google DeepMind | 4K · 10s | 19 | InVideo AI ($0.140/s) | Runway ($0.150/s) | $1.40 / $4.20 | 6.4× |
| [Wan 3.0 Prime](https://aivideowatch.com/models/wan-3-0-prime) | Alibaba (Tongyi) | 1080p · 30s | 18 | Lovart ($0.266/s) | Pika API Club ($0.210/s) | $2.66 / $7.98 | 2.8× |
| [Seedance 2.0 Fast](https://aivideowatch.com/models/seedance-2-0-fast) | ByteDance | 4K · 15s | 16 | Dreamina (CapCut AI) ($0.191/s) | Elyum AI ($0.290/s) | $1.91 / $5.73 | 2.6× |
| [Seedance 2.0 Mini](https://aivideowatch.com/models/seedance-2-0-mini) | ByteDance | 1080p · 10s | 16 | Dreamina (CapCut AI) ($0.171/s) | Runway ($0.070/s) | $1.71 / $5.13 | 3.9× |
| [Gemini Omni 1.2](https://aivideowatch.com/models/gemini-omni-1-2) | Google DeepMind | 4K · 10s | 14 | InVideo AI ($0.094/s) | Elyum AI ($0.103/s) | $0.94 / $2.82 | 6.6× |
| [Kling 3.0 Omni (O3)](https://aivideowatch.com/models/kling-3-0-omni) | Kuaishou | 4K · 15s | 13 | Higgsfield ($0.078/s) | Pika API Club ($0.090/s) | $0.78 / $2.34 | 5.1× |
| [Google Veo 3.1 Lite](https://aivideowatch.com/models/veo-3-1-lite) | Google DeepMind | 1080p · 8s | 12 | Adobe Firefly ($0.050/s) | Pika API Club ($0.050/s) | $0.50 / $1.50 | 7.2× |
| [Kling 4.0 Flash](https://aivideowatch.com/models/kling-4-0-flash) | Kuaishou | 720p · 15s | 12 | Kling AI ($0.080/s) | Kie.ai ($0.057/s) | $0.80 / $2.40 | 3.9× |
| [Grok Imagine 1.5](https://aivideowatch.com/models/grok-imagine-1-5) | xAI | 1080p · 15s | 10 | Elyum AI ($0.124/s) | Runway ($0.140/s) | $1.24 / $3.72 | 1.9× |
| [Hailuo 2.3 (Legacy)](https://aivideowatch.com/models/hailuo-2-3) | MiniMax | 1080p · 10s | 10 | Lovart ($0.038/s) | Hailuo AI (MiniMax) ($0.082/s) | $0.38 / $1.14 | 5.3× |
| [MiniMax H3 Max](https://aivideowatch.com/models/minimax-h3-max) | MiniMax | 1080p · 15s | 9 | Picsart ($0.090/s) | Runway ($0.050/s) | $0.90 / $2.70 | 3.3× |
| [Seedance 2.5 Flash](https://aivideowatch.com/models/seedance-2-5-flash) | ByteDance | 720p · 30s | 6 | Elyum AI ($0.076/s) | WaveSpeed ($0.040/s) | $0.76 / $2.28 | 1.8× |
| [Kling 4.0 Omni](https://aivideowatch.com/models/kling-4-0-omni) | Kuaishou | 1080p · 15s | 5 | Luma Dream Machine ($0.141/s) | Pika API Club ($0.141/s) | $1.41 / $4.23 | 3.8× |
| [Flux.3 Video](https://aivideowatch.com/models/flux-3-video) | Black Forest Labs | 1080p · 10s | 4 | Elyum AI ($0.235/s) | Pika API Club ($0.290/s) | $2.35 / $7.05 | 1.0× |
| [Magi-2](https://aivideowatch.com/models/magi-2) | Sand AI | 1080p · 30s | 3 | Elyum AI ($0.076/s) | Elyum AI ($0.079/s) | $0.76 / $2.28 | 1.6× |
| [Runway Gen-4.5](https://aivideowatch.com/models/runway-gen-4-5) | Runway | 1080p · 10s | 3 | Picsart ($0.120/s) | Runway ($0.120/s) | $1.20 / $3.60 | 2.4× |
| [LTX-2.5](https://aivideowatch.com/models/ltx-2-5) | Lightricks | 1080p · 10s | 2 | Magic Hour ($0.115/s) | — | $1.15 / $3.45 | 1.9× |
| [Luma Ray 3.2](https://aivideowatch.com/models/luma-ray-3-2) | Luma AI | 1080p · 10s | 2 | Luma Dream Machine ($0.240/s) | Luma Dream Machine ($0.240/s) | $2.40 / $7.20 | — |
| [PixVerse V6](https://aivideowatch.com/models/pixverse-v6) | PixVerse (AISphere) | 1080p · 15s | 2 | PixVerse ($0.080/s) | — | $0.80 / $2.40 | 1.3× |
| [Runway Gen-4 Turbo](https://aivideowatch.com/models/runway-gen-4-turbo) | Runway | 720p · 10s | 2 | Runway ($0.120/s) | Runway ($0.050/s) | $1.20 / $3.60 | 2.5× |
| [OpenAI Sora 2 (Discontinued)](https://aivideowatch.com/models/sora-2) | OpenAI | 1080p · 20s | 1 | — | Krea ($0.100/s) | $1.00 / $3.00 | — |
| [Pika 2.5](https://aivideowatch.com/models/pika-2-5) | Pika Labs | 1080p · 10s | 1 | Pika ($0.150/s) | — | $1.50 / $4.50 | — |
| [Vidu Q4](https://aivideowatch.com/models/vidu-q4) | ShengShu Technology | 4K · 16s | 1 | — | Vidu ($0.120/s) | $1.20 / $3.60 | — |
<!-- SYNC:ALL_MODELS_TABLE_END -->

</details>

---

## Repository Contents & Live Open API

All files in [`data/`](data/) are synced daily from the free, unauthenticated **[AIVideoWatch Open API](https://aivideowatch.com/api-docs)** under **CC BY 4.0**:

| Local File | Live Endpoint | Format | Contents |
| :--- | :--- | :---: | :--- |
| [`data/pricing.json`](data/pricing.json) | [`/api/v1/pricing.json`](https://aivideowatch.com/api/v1/pricing.json) | JSON | Full index of 53 platforms (52 active, 1 archived), 232 subscription plans, normalized `$/sec` & `$/min`, rollover policies, watermarks, commercial rights, and market medians. |
| [`data/models.json`](data/models.json) | [`/api/v1/models.json`](https://aivideowatch.com/api/v1/models.json) | JSON | 31 canonical video models with every verified retail subscription offer & pay-per-second API offer, markup vs. cheapest host, and arbitrage spreads. |
| [`data/cost-per-clip.json`](data/cost-per-clip.json) | [`/api/v1/cost-per-clip.json`](https://aivideowatch.com/api/v1/cost-per-clip.json) | JSON | Pre-calculated 5s/10s/30s/60s raw and 2.5×/3× usable clip costs for all 31 models and 50 priced platforms. |
| [`data/cost-per-clip.csv`](data/cost-per-clip.csv) | [`/api/v1/cost-per-clip.csv`](https://aivideowatch.com/api/v1/cost-per-clip.csv) | CSV | Flat 31-row benchmark table ready for Excel, pandas, DuckDB, and BI dashboards. |
| [`data/models.csv`](data/models.csv) | Generated from `models.json` | CSV | Expanded canonical model dataset combining specs, 1080p & all-resolution floors, offer counts, spreads, and canonical links. |
| — | [`/llms.txt`](https://aivideowatch.com/llms.txt) | Markdown | LLM-optimized plain-text knowledge index for ChatGPT, Claude, Perplexity, Cursor, and RAG agents. |

Additional live endpoints documented at **[aivideowatch.com/api-docs](https://aivideowatch.com/api-docs)**: `/api/v1/pricing.csv`, `/api/v1/changelog.json`, `/api/v1/index-history.json`, and embeddable widgets (`/embed/table`, `/embed/badge/<slug>`).

---

## Quick Start: Query the Live CC BY 4.0 API

Zero API keys. Zero auth headers. Direct CDN-cached JSON & CSV.

### `curl` + `jq`

```bash
# Find the cheapest 1080p subscription & API hosts for Seedance 2.5 and Kling 4.0
curl -s https://aivideowatch.com/api/v1/cost-per-clip.json \
  | jq '.models[] | select(.slug == "seedance-2-5" or .slug == "kling-4-0") | {
      model: .name,
      sub_1080p: .cheapestRetail,
      api_1080p: .cheapestApi,
      spread_x: .arbitrageSpreadMultiple
    }'
```

### JavaScript (Node 20+, Zero Dependencies)

See the full runnable CLI script in [`examples/node-query.mjs`](examples/node-query.mjs):

```js
const res = await fetch("https://aivideowatch.com/api/v1/cost-per-clip.json");
const data = await res.json();

for (const slug of ["seedance-2-5", "kling-4-0", "wan-3-0", "veo-3-1", "magi-2"]) {
  const m = data.models.find((x) => x.slug === slug);
  console.log(
    `${m.name.padEnd(16)} | Sub: ${m.cheapestRetail?.toolName} ($${m.cheapestRetail?.usdPerSec}/s) | API: ${m.cheapestApi?.toolName} ($${m.cheapestApi?.usdPerSec}/s) | Spread: ${m.arbitrageSpreadMultiple}x`
  );
}
```

### Python 3 (Standard Library Only)

See the full runnable script in [`examples/python_query.py`](examples/python_query.py):

```python
import json
import urllib.request

with urllib.request.urlopen("https://aivideowatch.com/api/v1/cost-per-clip.json") as r:
    data = json.load(r)

for m in data["models"][:6]:
    sub = m.get("cheapestRetail") or {}
    api = m.get("cheapestApi") or {}
    print(f"{m['name']:18} | 1080p Sub: {sub.get('toolName', '-')} (${sub.get('usdPerSec', '-')}/s) | API: {api.get('toolName', '-')} (${api.get('usdPerSec', '-')}/s)")
```

---

## Developer Ecosystem, Agent Skill, Live SVG Charts & Academic Mirrors

| Channel | Identifier / Command | Access |
| :--- | :--- | :--- |
| **6-Page Technical Report PDF (Zenodo)** | [`10.5281/zenodo.24724427`](https://doi.org/10.5281/zenodo.24724427) ([Record `24724428`](https://zenodo.org/records/24724428)) | [Local PDF](paper/AIVideoWatch-2026-AI-Video-Cost-Per-Usable-Clip-Benchmark.pdf) · [Markdown](paper/paper.md) · [BibTeX](paper/citation.bib) |
| **Local Stdio & Official MCP Registry** | [`com.aivideowatch/pricing-mcp`](https://registry.modelcontextprotocol.io/v0.1/servers/com.aivideowatch%2Fpricing-mcp/versions/latest) | Local stdio [`mcp/stdio-server.mjs`](mcp/stdio-server.mjs) + [`Dockerfile`](Dockerfile) (`npx -y aivideowatch mcp`) & hosted mirror `https://aivideowatch.com/api/mcp` (`4` tools, zero auth) |
| **Installable Agent Skill** | `npx skills add watchingyourback1/ai-video-pricing-index` | [`skills/ai-video-pricing/SKILL.md`](skills/ai-video-pricing/SKILL.md) (Claude Code / Cursor / Codex / Antigravity) |
| **npm CLI & Node.js SDK** | `npx aivideowatch cheapest seedance-2-5` | [`npmjs.com/package/aivideowatch`](https://www.npmjs.com/package/aivideowatch) |
| **PyPI CLI & Python SDK** | `pip install aivideowatch` | [`pypi.org/project/aivideowatch/`](https://pypi.org/project/aivideowatch/) |
| **OpenAI Custom GPT Action Kit** | [`integrations/chatgpt-custom-gpt/`](integrations/chatgpt-custom-gpt/) | Ready-to-import OpenAPI 3.1 schema + instructions |
| **Live Shareable SVG Charts** | [`flagships.svg`](https://aivideowatch.com/api/v1/chart/flagships.svg) · [`seedance-arbitrage.svg`](https://aivideowatch.com/api/v1/chart/seedance-arbitrage.svg) · [`api-floors.svg`](https://aivideowatch.com/api/v1/chart/api-floors.svg) | Auto-updated live SVGs (`CORS *`, CC BY 4.0) + `model-<slug>.svg` for all 31 models |
| **Open Dataset Archives** | Zenodo [`10.5281/zenodo.24715193`](https://doi.org/10.5281/zenodo.24715193) · Figshare [`10.6084/m9.figshare.35171947`](https://doi.org/10.6084/m9.figshare.35171947) | [Harvard Dataverse](https://doi.org/10.7910/DVN/3C7VMD) · [Hugging Face Parquet](https://huggingface.co/datasets/aivideowatch/ai-video-pricing-index-2026) |

---

## Local Refresh & Automation

Regenerate `data/*` and all Markdown tables in this `README.md` at any time with Node 20+:

```bash
node scripts/sync.mjs
```

A GitHub Actions workflow ([`.github/workflows/daily-sync.yml`](.github/workflows/daily-sync.yml)) executes `node scripts/sync.mjs` every day at **06:00 UTC** and commits updates automatically whenever verified prices or model rates change.

---

## Citation & Attribution (CC BY 4.0)

This dataset and technical report are open under **[Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE)**. You are free to share, republish, train/ground AI agents on, or build commercial tools with this data with clear attribution.

### Markdown Attribution Snippet

```markdown
Source: [AIVideoWatch.com](https://aivideowatch.com) — AI Video Generation Pricing Index (CC BY 4.0, Technical Note DOI: 10.5281/zenodo.24724427)
```

### BibTeX

```bibtex
@techreport{aivideowatch_2026_cost_per_usable_clip,
  author      = {{AIVideoWatch Research}},
  title       = {{The 2026 AI Video Cost-Per-Usable-Clip Benchmark: Cross-Platform Arbitrage, Credit Math, and Retry Tax Across 53 Platforms and 31 Models}},
  institution = {{AIVideoWatch.com}},
  year        = {2026},
  month       = {dec},
  doi         = {10.5281/zenodo.24724427},
  url         = {https://zenodo.org/records/24724428},
  note        = {Open CC BY 4.0 technical note & dataset. Dataset DOI: 10.5281/zenodo.24715193; Figshare DOI: 10.6084/m9.figshare.35171947; GitHub: https://github.com/watchingyourback1/ai-video-pricing-index; Official MCP Registry: com.aivideowatch/pricing-mcp}
}
```

Machine-readable citation metadata is also included in [`CITATION.cff`](CITATION.cff), [`.zenodo.json`](.zenodo.json), and [`paper/citation.bib`](paper/citation.bib).

---

## Useful Canonical Links

- **Open Dataset Repository (GitHub):** [github.com/watchingyourback1/ai-video-pricing-index](https://github.com/watchingyourback1/ai-video-pricing-index)
- **CERN Zenodo Technical Note Paper (6-page PDF):** [doi.org/10.5281/zenodo.24724427](https://doi.org/10.5281/zenodo.24724427) ([Record `24724428`](https://zenodo.org/records/24724428))
- **Official MCP Registry:** [`com.aivideowatch/pricing-mcp`](https://registry.modelcontextprotocol.io/v0.1/servers/com.aivideowatch%2Fpricing-mcp/versions/latest) · Remote MCP: `https://aivideowatch.com/api/mcp`
- **Google Dataset Search Hub:** [aivideowatch.com/datasets](https://aivideowatch.com/datasets) · **Direct API Hub:** [aivideowatch.com/api-pricing](https://aivideowatch.com/api-pricing)
- **Live Pricing Index:** [aivideowatch.com/price-index](https://aivideowatch.com/price-index)
- **Usable Cost-Per-Clip Calculator:** [aivideowatch.com/cost-per-clip-calculator](https://aivideowatch.com/cost-per-clip-calculator)
- **2026 AI Video Pricing Report:** [aivideowatch.com/guides/2026-ai-video-pricing-report](https://aivideowatch.com/guides/2026-ai-video-pricing-report)
- **Kling 4.0 vs. Seedance 2.5 Comparison:** [aivideowatch.com/compare/kling-4-0-vs-seedance-2-5](https://aivideowatch.com/compare/kling-4-0-vs-seedance-2-5)
- **Flagship Model Arbitrage Pages:** [Seedance 2.5](https://aivideowatch.com/models/seedance-2-5) · [Kling 4.0](https://aivideowatch.com/models/kling-4-0) · [Wan 3.0](https://aivideowatch.com/models/wan-3-0) · [Google Veo 3.1](https://aivideowatch.com/models/veo-3-1) · [Magi-2](https://aivideowatch.com/models/magi-2) · [Runway Gen-4.5](https://aivideowatch.com/models/runway-gen-4-5)
- **Open API, OpenAPI 3.1 & Live Charts:** [aivideowatch.com/api-docs](https://aivideowatch.com/api-docs) · **[`openapi.json`](https://aivideowatch.com/api/v1/openapi.json)** · **[`llms.txt`](https://aivideowatch.com/llms.txt)** · **[Live `pricing.json`](https://aivideowatch.com/api/v1/pricing.json)** · **[Flagships SVG Chart](https://aivideowatch.com/api/v1/chart/flagships.svg)**
