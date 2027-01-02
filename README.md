# AIVideoWatch MCP Server & AI Video Pricing Index (2026)

[![Code License: MIT](https://img.shields.io/badge/Code_License-MIT-blue.svg)](LICENSE-CODE)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data_License-CC_BY_4.0-lightgrey.svg)](LICENSE)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/watchingyourback1/ai-video-pricing-index/blob/main/notebooks/ai_video_pricing_arbitrage_2026.ipynb)
[![Spotify Video Podcast](https://img.shields.io/badge/Spotify_Podcast-AIVideoWatch_Pricing_Brief-1DB954.svg)](https://open.spotify.com/show/1RJdpdciXLEx9WvdwdoCPf)

[![YouTube Video Podcast](https://img.shields.io/badge/YouTube-AIVideoWatch_Pricing_Brief-FF0000.svg?logo=youtube&logoColor=white)](https://www.youtube.com/playlist?list=PLXomBrF_a_KU)
[![Daily Live Pricing Sync](https://github.com/watchingyourback1/ai-video-pricing-index/actions/workflows/daily-sync.yml/badge.svg)](https://github.com/watchingyourback1/ai-video-pricing-index/actions/workflows/daily-sync.yml)
[![Zenodo Technical Note DOI](https://img.shields.io/badge/Paper_DOI-10.5281%2Fzenodo.24724427-1d4ed8.svg)](https://doi.org/10.5281/zenodo.24724427)
[![Zenodo Dataset DOI](https://img.shields.io/badge/Dataset_DOI-10.5281%2Fzenodo.24715193-0284c7.svg)](https://doi.org/10.5281/zenodo.24715193)
[![Official MCP Registry](https://img.shields.io/badge/MCP_Registry-com.aivideowatch%2Fpricing--mcp-0d9488.svg)](https://registry.modelcontextprotocol.io/v0.1/servers/com.aivideowatch%2Fpricing-mcp/versions/latest)
[![npm](https://img.shields.io/badge/npm-aivideowatch-cb3837.svg)](https://www.npmjs.com/package/aivideowatch)
[![PyPI](https://img.shields.io/badge/PyPI-aivideowatch-3776ab.svg)](https://pypi.org/project/aivideowatch/)
[![Open API](https://img.shields.io/badge/Open_API-Free_JSON_%26_CSV-10b981.svg)](https://aivideowatch.com/api-docs)
[![llms.txt](https://img.shields.io/badge/AI_Ready-llms.txt-6366f1.svg)](https://aivideowatch.com/llms.txt)
[![Glama MCP Connector](https://glama.ai/mcp/connectors/com.aivideowatch/pricing-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.aivideowatch/pricing-mcp)
[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-AIVideoWatch-4285F4.svg)](https://chromewebstore.google.com/detail/aivideowatch-%E2%80%94-live-ai-vi/lpkaecdnhndnmeaffgaedgkcbdhinkbn)
[![Microsoft Edge Add-ons](https://img.shields.io/badge/Edge_Add--ons-AIVideoWatch-0078D7.svg)](https://microsoftedge.microsoft.com/addons/detail/pamljekfpijgcgbjlidkmoojcgfpclff)
[![Mozilla Firefox Add-ons](https://img.shields.io/badge/Firefox_Add--ons-AIVideoWatch-FF7139.svg)](https://addons.mozilla.org/en-US/firefox/addon/aivideowatch-ai-video-pricing/)

Compare US prices by model, platform and duration through the [live calculator](https://aivideowatch.com/cost-per-clip-calculator) or the [API](https://aivideowatch.com/api-docs). This repository also includes a local MCP server.

<!-- SYNC:STATS_START -->
Snapshot 2027-01-02 UTC. 102 platforms, 415 plans, 38 models and 3,203 canonical offers. Check the date and evidence on each rate.
<!-- SYNC:STATS_END -->

## 1080p clip prices for HappyWan, Seedance and other popular models

The lowest supported offer is shown for each duration. Subscription estimates assume full use of included credits. A dash means no eligible offer. Check the [HappyWan plans](https://aivideowatch.com/models/happywan), [Seedance 2.5 plans](https://aivideowatch.com/models/seedance-2-5) and [side-by-side comparison](https://aivideowatch.com/compare/happywan-vs-seedance-2-5) for tier details.

<!-- SYNC:FLAGSHIP_TABLE_START -->
| Model | Hosts | 10s subscription | 10s API | 10s best / 3 tries | 30s best / 3 tries |
| --- | ---: | --- | --- | ---: | ---: |
| [Seedance 2.5](https://aivideowatch.com/models/seedance-2-5) | 33 | Elyum AI ($4.00) | Elyum AI ($4.50) | $4.00 / $12.01 | $12.01 / $36.02 |
| [Kling 4.0](https://aivideowatch.com/models/kling-4-0) | 31 | Kling AI ($1.43) | Elyum AI ($1.63) | $1.43 / $4.30 | $4.30 / $12.91 |
| [HappyWan (Wan 4.0)](https://aivideowatch.com/models/happywan) | 30 | Elyum AI ($0.97) | Elyum AI ($0.99) | $0.97 / $2.90 | $2.90 / $8.69 |
| [Magi-2](https://aivideowatch.com/models/magi-2) | 21 | Elyum AI ($0.76) | Elyum AI ($0.69) | $0.69 / $2.07 | $2.07 / $6.21 |
| [Kling 4.5 Preview](https://aivideowatch.com/models/kling-4-5-preview) | 20 | Higgsfield ($1.10) | Elyum AI ($1.55) | $1.10 / $3.29 | $3.29 / $9.88 |
| [Wan 3.0](https://aivideowatch.com/models/wan-3-0) | 33 | Lovart ($1.18) | Pika API Club ($1.30) | $1.18 / $3.54 | $3.54 / $10.61 |
| [Runway Gen-4.5](https://aivideowatch.com/models/runway-gen-4-5) | 6 | — | Picsart ($1.20) | $1.20 / $3.60 | — |
<!-- SYNC:FLAGSHIP_TABLE_END -->

### New Release Spotlight: Meta Muse Video 2 ("Black Swan") + OpenRouter Unified API (Dec 17, 2026)

**Meta Muse Video 2 (`muse-video-2.0`)** launched with native stereo audio (720p, 4–30s) across **5 audited platforms** (**4 direct APIs** + **2 subscription studios**):
- **Direct API Pricing (`$0.08/s`):** **Meta Model API**, **fal.ai**, **OpenRouter**, and **Elyum AI Open API** all bill **`$0.08/s`** for 720p audio-on output (**`$0.80` / 10s raw**, **`$2.00` / 10s usable at 2.5× retries**).
- **Critical 2× V2V / Continue Billing Trap:** Video-to-Video edits and Video Continue also bill **`$0.08/s` for input reference video** — doubling 1:1 10s V2V edits to **`$1.60` raw** (**`$0.16/s` effective**, **`$4.00` usable at 2.5×**).
- **Launch Subscriptions:** **Higgsfield** 1 cr/s launch promo (through Dec 22, 2026) runs **`$0.0417/s`** on Ultra 6K (**`$0.42` / 10s**) and **`$0.0492/s`** on Plus (**`$0.49` / 10s**); **Elyum Studio** runs **12.18 cr/s** (**`$0.0840/s`** monthly Ultra 30K, **`$0.0743/s`** annual, with `$0` killed takes).
- **OpenRouter Integration:** Added **35 verified per-second USD video API SKUs across 15 models** ([OpenRouter Pricing Audit](https://aivideowatch.com/tools/openrouter)).
- **Full Audit & Rankings:** [Meta Muse Video 2 Live Rates](https://aivideowatch.com/models/muse-video-2) · [Cheapest Muse Video 2 API](https://aivideowatch.com/best/cheapest-muse-video-2-api) · [Muse Video 2 Pricing Guide & V2V Trap](https://aivideowatch.com/guides/muse-video-2-pricing-guide-2026) · [Meta Model API](https://aivideowatch.com/tools/meta-model-api)

## Interactive Google Colab Notebooks (Pre-Executed + Live API)

Every notebook below includes **pre-executed verified tables, publication-ready matplotlib charts, and live Python cells** that fetch real-time CC BY 4.0 pricing straight from `https://aivideowatch.com/api/v1/*` with zero API key:

| Notebook | Coverage & Calculators | Launch in Colab |
| :--- | :--- | :---: |
| [`cheapest_seedance_2_6_and_2_6_flash_api_pricing_2026.ipynb`](notebooks/cheapest_seedance_2_6_and_2_6_flash_api_pricing_2026.ipynb) | Seedance 2.6 (23 hosts: APIModels $0.229/$0.567/$0.921/s API, Elyum Ultra $0.193/$0.400/$0.745/s studio, OpenRouter, Kie.ai, PiAPI, Magnific, fal.ai $1.244/s) & 2.6 Flash (17 hosts: APIModels $0.092/$0.186/s API, Elyum Ultra $0.0345/$0.0759/s studio) ([Seedance 2.6](https://aivideowatch.com/models/seedance-2-6) · [2.6 Flash](https://aivideowatch.com/models/seedance-2-6-flash) · [Cheapest API](https://aivideowatch.com/best/cheapest-seedance-2-6-api)) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/watchingyourback1/ai-video-pricing-index/blob/main/notebooks/cheapest_seedance_2_6_and_2_6_flash_api_pricing_2026.ipynb) |
| [`ai_video_pricing_arbitrage_2026.ipynb`](notebooks/ai_video_pricing_arbitrage_2026.ipynb) | Full 102-platform / 37-model benchmark, 1× vs 2.5× vs 3× retry-tax chart, widest arbitrage spreads & API vs subscription floor | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/watchingyourback1/ai-video-pricing-index/blob/main/notebooks/ai_video_pricing_arbitrage_2026.ipynb) |
| [`meta_muse_video_2_pricing_calculator_2026.ipynb`](notebooks/meta_muse_video_2_pricing_calculator_2026.ipynb) | Meta Muse Video 2 ("Black Swan") T2V/I2V vs 2× V2V input+output billing trap calculator (Meta vs fal.ai vs OpenRouter vs Higgsfield) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/watchingyourback1/ai-video-pricing-index/blob/main/notebooks/meta_muse_video_2_pricing_calculator_2026.ipynb) |
| [`cheapest_happywan_wan_4_0_api_pricing_2026.ipynb`](notebooks/cheapest_happywan_wan_4_0_api_pricing_2026.ipynb) | 30-platform HappyWan (Wan 4.0) leaderboard (fal.ai 50% promo `$0.025/$0.050/$0.100/s` vs Elyum vs PoYo vs Alibaba) + 1-min workflow estimator | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/watchingyourback1/ai-video-pricing-index/blob/main/notebooks/cheapest_happywan_wan_4_0_api_pricing_2026.ipynb) |
| [`kling_4_5_preview_pricing_comparison_2026.ipynb`](notebooks/kling_4_5_preview_pricing_comparison_2026.ipynb) | 20-platform Kling 4.5 Preview 480p draft vs 1080p production comparison (Krea, Elyum, PoYo, fal.ai, Kling Official) + 480p draft savings calculator | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/watchingyourback1/ai-video-pricing-index/blob/main/notebooks/kling_4_5_preview_pricing_comparison_2026.ipynb) |

## Video-Podcast Pricing Briefs (YouTube, Spotify & RSS)

Short 2-minute verified pricing breakdowns with live retry math across platforms:
- **YouTube Podcast Playlist:** [AIVideoWatch Pricing Brief on YouTube](https://www.youtube.com/playlist?list=PLXomBrF_a_KU)
- **Spotify Video Podcast Show:** [AIVideoWatch Pricing Brief on Spotify](https://open.spotify.com/show/1RJdpdciXLEx9WvdwdoCPf)
- **Public Podcast RSS Feed:** `https://anchor.fm/s/11b91a5d4/podcast/rss`

- **Ep. 01 — Cheapest HappyWan (Wan 4.0) API (30 Platforms):** [Watch on YouTube](https://www.youtube.com/watch?v=849RN-BE4_M) · [Watch on Spotify](https://open.spotify.com/episode/6TiZjQ1j0ojcxtdnw9Ed6g)
- **Ep. 02 — Cheapest Kling 4.5 Preview API (20 Platforms):** [Watch on YouTube](https://www.youtube.com/watch?v=gXvZxSYJQFY) · [Watch on Spotify](https://open.spotify.com/episode/4T09QtRPYFRKQI9qZi8wMn)

- **December 2026 PDF Benchmark Deck (7 Slides, 21 Live Links):** [AI Video API Pricing Report — December 2026 (PDF)](https://github.com/watchingyourback1/ai-video-pricing-index/blob/main/AIVideoWatch-AI-Video-API-Pricing-Report-Dec-2026.pdf)

### Release Spotlight: Kling 4.5 Preview (20 Verified Platforms · 11.9× 1080p Spread)

**Kling 4.5 Preview** supports 3–45s single-pass clips with native stereo audio across **480p Draft** and **1080p Render** (no 720p tier). Across **20 audited platforms** (**16 direct APIs** + **10 subscription studios**, 90 offers verified Dec 15, 2026):
- **Cheapest Direct API (Dec 17):** **Elyum AI Open API** leads both resolutions at **$0.040/s** (480p Draft) and **$0.155/s** (1080p Render — **$1.55 / 10s**), narrowly ahead of **Krea API** (**$0.1576/s** 1080p) and **PoYo AI** (**$0.044/s** 480p / **$0.177/s** 1080p) vs. **$0.197/s** on fal.ai/Kling Official/Higgsfield API.
- **Cheapest Subscription (Dec 17):** **Higgsfield Ultra 9K** at **$0.1042/s** (1080p, **$1.04 / 10s**), **Kling AI Ultra+** at **$0.0382/s** (480p Draft) / **$0.1434/s** (1080p), **Picsart Ultra** at **$0.150/s**, and **Elyum Studio Ultra 30K** at **$0.1518/s** monthly (**$0.1342/s** annual at 22 cr/s, with `$0` killed takes).
- **Full Audit & Rankings:** [Kling 4.5 Preview Live Rates](https://aivideowatch.com/models/kling-4-5-preview) · [Cheapest Kling 4.5 Preview API (16 Hosts)](https://aivideowatch.com/best/cheapest-kling-4-5-preview-api) · [20-Platform Pricing Guide](https://aivideowatch.com/guides/kling-4-5-preview-pricing-guide-2026)

[![Live Kling 4.5 Preview prices](https://aivideowatch.com/api/v1/chart/model-kling-4-5-preview.svg)](https://aivideowatch.com/models/kling-4-5-preview)

[![Live HappyWan prices](https://aivideowatch.com/api/v1/chart/model-happywan.svg)](https://aivideowatch.com/models/happywan)

[![Live Seedance 2.5 prices](https://aivideowatch.com/api/v1/chart/model-seedance-2-5.svg)](https://aivideowatch.com/models/seedance-2-5)

## Pricing snapshots for 2026-12-12

The dated files preserve the release as published. Credit debits and 5s or 10s prices are blank when a single render is unavailable. Each row includes the model and platform links and its verification date. The live estimates can change after the snapshot.

| Model | Snapshot | Subscription offers | API offers |
| --- | --- | ---: | ---: |
| [HappyWan (Wan 4.0)](https://aivideowatch.com/models/happywan) | [CSV](data/happywan-pricing-2026-12-12.csv) | 70 | 73 |
| [Seedance 2.5](https://aivideowatch.com/models/seedance-2-5) | [CSV](data/seedance-2-5-pricing-2026-12-12.csv) | 277 | 70 |
| [Wan 3.0](https://aivideowatch.com/models/wan-3-0) | [CSV](data/wan-3-0-pricing-2026-12-12.csv) | 214 | 57 |
| [Kling 4.0](https://aivideowatch.com/models/kling-4-0) | [CSV](data/kling-4-0-pricing-2026-12-12.csv) | 162 | 55 |
| [Wan 3.0 Prime](https://aivideowatch.com/models/wan-3-0-prime) | [CSV](data/wan-3-0-prime-pricing-2026-12-12.csv) | 55 | 46 |
| [Google Veo 3.1](https://aivideowatch.com/models/veo-3-1) | [CSV](data/veo-3-1-pricing-2026-12-12.csv) | 74 | 59 |
| [Magi-2](https://aivideowatch.com/models/magi-2) | [CSV](data/magi-2-pricing-2026-12-12.csv) | 20 | 12 |
| [Runway Gen-4.5](https://aivideowatch.com/models/runway-gen-4-5) | [CSV](data/runway-gen-4-5-pricing-2026-12-12.csv) | 3 | 5 |
| [MiniMax H3 (Hailuo 3.0)](https://aivideowatch.com/models/minimax-h3) | [CSV](data/minimax-h3-pricing-2026-12-12.csv) | 94 | 49 |
| [Luma Ray 3.2](https://aivideowatch.com/models/luma-ray-3-2) | [CSV](data/luma-ray-3-2-pricing-2026-12-12.csv) | 12 | 19 |
| [PixVerse V6](https://aivideowatch.com/models/pixverse-v6) | [CSV](data/pixverse-v6-pricing-2026-12-12.csv) | 1 | 57 |
| [Vidu Q4](https://aivideowatch.com/models/vidu-q4) | [CSV](data/vidu-q4-pricing-2026-12-12.csv) | 0 | 25 |
| [OpenAI Sora 2 (Discontinued)](https://aivideowatch.com/models/sora-2) | [CSV](data/sora-2-pricing-2026-12-12.csv) | 6 | 1 |
| [Grok Imagine 1.5](https://aivideowatch.com/models/grok-imagine-1-5) | [CSV](data/grok-imagine-1-5-pricing-2026-12-12.csv) | 27 | 40 |
| [LTX-2.5](https://aivideowatch.com/models/ltx-2-5) | [CSV](data/ltx-2-5-pricing-2026-12-12.csv) | 0 | 34 |
| [Seedance 2.5 Flash](https://aivideowatch.com/models/seedance-2-5-flash) | [CSV](data/seedance-2-5-flash-pricing-2026-12-12.csv) | 61 | 25 |
| [Kling 4.0 Flash](https://aivideowatch.com/models/kling-4-0-flash) | [CSV](data/kling-4-0-flash-pricing-2026-12-12.csv) | 12 | 17 |
| [Google Veo 3.1 Fast](https://aivideowatch.com/models/veo-3-1-fast) | [CSV](data/veo-3-1-fast-pricing-2026-12-12.csv) | 71 | 64 |
| [Gemini Omni 1.1](https://aivideowatch.com/models/gemini-omni-1-1) | [CSV](data/gemini-omni-1-1-pricing-2026-12-12.csv) | 119 | 26 |
| [HappyWan Prime](https://aivideowatch.com/models/happywan-prime) | [CSV](data/happywan-prime-pricing-2026-12-12.csv) | 0 | 9 |
| [Nano Banana 3](https://aivideowatch.com/models/nano-banana-3) | [CSV](data/nano-banana-3-pricing-2026-12-12.csv) | 13 | 72 |

## Local Stdio MCP Server (`mcp/stdio-server.mjs` + `Dockerfile`)

This repository contains the complete local stdio **MCP server implementation** ([`mcp/stdio-server.mjs`](mcp/stdio-server.mjs)), package manifest ([`package.json`](package.json)), and container build ([`Dockerfile`](Dockerfile), `node:22-alpine`) so you can run the MCP server directly from source or inside Docker with zero external dependencies and zero API keys.

- **Air-Gapped & Offline-Capable:** Calls live verified rates when internet access is available and automatically falls back to the bundled CC BY 4.0 pricing snapshots (`data/cost-per-clip.json` and `data/pricing.json`) inside sandboxed or offline containers.
- **Zero Auth / Read-Only:** All four MCP tools are strictly read-only (`readOnlyHint: true`, `destructiveHint: false`).

### Implemented MCP Tools (`mcp/stdio-server.mjs`)

| Tool Name | Arguments | Description |
| :--- | :--- | :--- |
| `cheapest_video_model` | `model` *(required)*, `resolution` *(optional)* | Finds the cheapest verified subscription and direct pay-per-second API hosts, arbitrage spread, and top offers for any canonical model (`seedance-2-5`, `happywan`, `wan-3-0`, `wan-3-0-prime`, `kling-4-0`, `veo-3-1`, `magi-2`, `runway-gen-4-5`, etc.). |
| `calculate_cost_per_clip` | `model` *(required)*, `duration_sec` *(default 10)*, `tries` *(default 3)* | Computes raw single-try (`1×`) and retry-adjusted usable clip budgets (`2.5×` realistic T2V, `3×` conservative, or custom tries). |
| `compare_video_models` | `model_a` *(required)*, `model_b` *(required)*, `duration_sec` *(default 10)* | Side-by-side pricing, clip cost, max duration, resolution, and host-coverage comparison of two canonical AI video models. |
| `list_top_video_platforms` | `limit` *(default 10)*, `sort_by` (`value_score` \| `entry_price`) | Lists audited AI video platforms ranked by Value Score or lowest paid monthly entry tier across all published platforms. |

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

## Comparing 10-second 1080p subscriptions across platforms

Each platform contributes its cheapest eligible plan. Prices exclude promotional discounts.

<!-- SYNC:ARBITRAGE_TABLE_START -->
| Model | Lowest subscription | Highest platform minimum | Ratio |
| --- | ---: | ---: | ---: |
| [Kling 4.5 Preview](https://aivideowatch.com/models/kling-4-5-preview) | $1.10 on Higgsfield | $8.51 on Pollo AI | 7.76× |
| [HappyWan (Wan 4.0)](https://aivideowatch.com/models/happywan) | $0.97 on Elyum AI | $6.19 on Pollo AI | 6.41× |
| [Seedance 2.5](https://aivideowatch.com/models/seedance-2-5) | $4.00 on Elyum AI | $19.35 on Pollo AI | 4.84× |
| [Kling 4.0](https://aivideowatch.com/models/kling-4-0) | $1.43 on Kling AI | $6.60 on EaseMate | 4.60× |
| [Gemini Omni 1.2](https://aivideowatch.com/models/gemini-omni-1-2) | $0.94 on InVideo AI | $3.82 on TopView | 4.08× |
| [Gemini Omni 1.1](https://aivideowatch.com/models/gemini-omni-1-1) | $1.40 on InVideo AI | $5.58 on TopView | 3.97× |
| [Seedance 2.6 Flash](https://aivideowatch.com/models/seedance-2-6-flash) | $0.76 on Elyum AI | $3.00 on TopView | 3.95× |
| [Flux.3 Video](https://aivideowatch.com/models/flux-3-video) | $2.35 on Elyum AI | $8.70 on Renderforest | 3.71× |
| [Seedance 2.0](https://aivideowatch.com/models/seedance-2-0) | $2.97 on Elyum AI | $10.79 on EaseMate | 3.64× |
| [Seedance 2.0 Fast](https://aivideowatch.com/models/seedance-2-0-fast) | $2.00 on Elyum AI | $6.62 on TopView | 3.31× |
<!-- SYNC:ARBITRAGE_TABLE_END -->

## Subscription costs by resolution

<!-- SYNC:MARKET_MEDIANS_START -->
| Subscription median | 5s | 10s | 10s, three attempts | 30s, three attempts |
| --- | ---: | ---: | ---: | ---: |
| 720p | $0.42 | $0.82 | $2.47 | $11.00 |
| 1080p | $0.95 | $1.90 | $5.69 | $20.34 |
| 4K | $1.99 | $3.97 | $11.91 | $63.00 |
<!-- SYNC:MARKET_MEDIANS_END -->

## All video models at 1080p

<!-- SYNC:ALL_MODELS_TABLE_START -->
| Model | Hosts | 10s subscription | 10s API | 10s best / 3 tries | 30s best / 3 tries |
| --- | ---: | --- | --- | ---: | ---: |
| [Seedance 2.5](https://aivideowatch.com/models/seedance-2-5) | 33 | Elyum AI ($4.00) | Elyum AI ($4.50) | $4.00 / $12.01 | $12.01 / $36.02 |
| [Kling 4.0](https://aivideowatch.com/models/kling-4-0) | 31 | Kling AI ($1.43) | Elyum AI ($1.63) | $1.43 / $4.30 | $4.30 / $12.91 |
| [HappyWan (Wan 4.0)](https://aivideowatch.com/models/happywan) | 30 | Elyum AI ($0.97) | Elyum AI ($0.99) | $0.97 / $2.90 | $2.90 / $8.69 |
| [Seedance 2.6](https://aivideowatch.com/models/seedance-2-6) | 23 | Elyum AI ($4.00) | Elyum AI ($4.77) | $4.00 / $12.01 | $12.01 / $36.02 |
| [Magi-2](https://aivideowatch.com/models/magi-2) | 21 | Elyum AI ($0.76) | Elyum AI ($0.69) | $0.69 / $2.07 | $2.07 / $6.21 |
| [Kling 4.5 Preview](https://aivideowatch.com/models/kling-4-5-preview) | 20 | Higgsfield ($1.10) | Elyum AI ($1.55) | $1.10 / $3.29 | $3.29 / $9.88 |
| [Gemini Omni 1.1](https://aivideowatch.com/models/gemini-omni-1-1) | 17 | InVideo AI ($1.40) | OpenRouter ($1.04) | $1.04 / $3.13 | — |
| [Seedance 2.6 Flash](https://aivideowatch.com/models/seedance-2-6-flash) | 17 | Elyum AI ($0.76) | BytePlus ModelArk (Seedance API) ($1.63) | $0.76 / $2.28 | $2.28 / $6.83 |
| [Muse Video 2](https://aivideowatch.com/models/muse-video-2) | 6 | — | — | — | — |
| [Wan 3.0](https://aivideowatch.com/models/wan-3-0) | 33 | Lovart ($1.18) | Pika API Club ($1.30) | $1.18 / $3.54 | $3.54 / $10.61 |
| [MiniMax H3 (Hailuo 3.0)](https://aivideowatch.com/models/minimax-h3) | 31 | — | PiAPI ($0.70) | $0.70 / $2.10 | — |
| [Gemini Omni 1.2](https://aivideowatch.com/models/gemini-omni-1-2) | 27 | InVideo AI ($0.94) | Atlas Cloud ($0.87) | $0.87 / $2.62 | — |
| [Google Veo 3.1 Fast](https://aivideowatch.com/models/veo-3-1-fast) | 26 | — | — | — | — |
| [Kling 3.0](https://aivideowatch.com/models/kling-3-0) | 25 | Kling AI ($0.76) | Pika API Club ($0.90) | $0.76 / $2.29 | — |
| [Google Veo 3.1](https://aivideowatch.com/models/veo-3-1) | 24 | — | — | — | — |
| [Kling 3.0 Omni (O3)](https://aivideowatch.com/models/kling-3-0-omni) | 23 | Dzine ($1.24) | Higgsfield ($0.86) | $0.86 / $2.58 | — |
| [Seedance 2.0](https://aivideowatch.com/models/seedance-2-0) | 23 | Elyum AI ($2.97) | Elyum AI ($2.96) | $2.96 / $8.89 | — |
| [Wan 3.0 Prime](https://aivideowatch.com/models/wan-3-0-prime) | 23 | Elyum AI ($1.79) | Elyum AI ($2.08) | $1.79 / $5.38 | $5.38 / $16.15 |
| [Grok Imagine 1.5](https://aivideowatch.com/models/grok-imagine-1-5) | 21 | Elyum AI ($1.24) | EvoLink ($1.75) | $1.24 / $3.73 | — |
| [MiniMax H3 Max](https://aivideowatch.com/models/minimax-h3-max) | 21 | Picsart ($0.90) | Picsart ($0.96) | $0.90 / $2.70 | — |
| [Kling 4.0 Flash](https://aivideowatch.com/models/kling-4-0-flash) | 20 | — | — | — | — |
| [Seedance 2.0 Mini](https://aivideowatch.com/models/seedance-2-0-mini) | 19 | — | WaveSpeed ($2.40) | $2.40 / $7.20 | — |
| [Seedance 2.5 Flash](https://aivideowatch.com/models/seedance-2-5-flash) | 19 | — | — | — | — |
| [Hailuo 2.3 (Legacy)](https://aivideowatch.com/models/hailuo-2-3) | 18 | — | OpenRouter ($0.82) | $0.82 / $2.45 | — |
| [Flux.3 Video](https://aivideowatch.com/models/flux-3-video) | 17 | Elyum AI ($2.35) | Runware ($2.40) | $2.35 / $7.04 | — |
| [Seedance 2.0 Fast](https://aivideowatch.com/models/seedance-2-0-fast) | 17 | Elyum AI ($2.00) | Elyum AI ($2.90) | $2.00 / $6.00 | — |
| [Google Veo 3.1 Lite](https://aivideowatch.com/models/veo-3-1-lite) | 14 | — | — | — | — |
| [LTX-2.5](https://aivideowatch.com/models/ltx-2-5) | 12 | — | Kie.ai ($0.78) | $0.78 / $2.34 | — |
| [PixVerse V6](https://aivideowatch.com/models/pixverse-v6) | 12 | Renderforest ($1.65) | Kie.ai ($0.72) | $0.72 / $2.16 | — |
| [Luma Ray 3.2](https://aivideowatch.com/models/luma-ray-3-2) | 7 | — | Picsart ($3.60) | $3.60 / $10.80 | — |
| [Runway Gen-4 Turbo](https://aivideowatch.com/models/runway-gen-4-turbo) | 7 | — | — | — | — |
| [HappyWan Prime](https://aivideowatch.com/models/happywan-prime) | 6 | OpenArt ($7.65) | Elyum AI ($2.42) | $2.42 / $7.25 | $7.25 / $21.74 |
| [Runway Gen-4.5](https://aivideowatch.com/models/runway-gen-4-5) | 6 | — | Picsart ($1.20) | $1.20 / $3.60 | — |
| [Vidu Q4](https://aivideowatch.com/models/vidu-q4) | 6 | — | Vidu ($0.80) | $0.80 / $2.40 | — |
| [Kling 4.0 Omni](https://aivideowatch.com/models/kling-4-0-omni) | 5 | OpenArt ($2.60) | Picsart ($0.84) | $0.84 / $2.52 | — |
| [OpenAI Sora 2 (Discontinued)](https://aivideowatch.com/models/sora-2) | 3 | — | — | — | — |
| [Pika 2.5](https://aivideowatch.com/models/pika-2-5) | 1 | — | Pika API Club ($0.60) | $0.60 / $1.80 | — |
<!-- SYNC:ALL_MODELS_TABLE_END -->

Image generation is charged per image. See the [Nano Banana 3 comparison](https://aivideowatch.com/models/nano-banana-3).

## Repository Contents & Live Open API

The five current JSON and CSV files are refreshed from the [AIVideoWatch Open API](https://aivideowatch.com/api-docs) under CC BY 4.0. Dated CSVs retain their original values.

| Local File | Live Endpoint | Format | Contents |
| :--- | :--- | :---: | :--- |
| [`data/pricing.json`](data/pricing.json) | [`/api/v1/pricing.json`](https://aivideowatch.com/api/v1/pricing.json) | JSON | Platform terms, credit allowances, individual plan prices and renewal details. |
| [`data/models.json`](data/models.json) | [`/api/v1/models.json`](https://aivideowatch.com/api/v1/models.json) | JSON | Canonical models with every verified retail subscription offer & pay-per-second API offer, markup vs. cheapest host, and arbitrage spreads. |
| [`data/cost-per-clip.json`](data/cost-per-clip.json) | [`/api/v1/cost-per-clip.json`](https://aivideowatch.com/api/v1/cost-per-clip.json) | JSON | Supported render prices and retry budgets, with the model and provider used for each example. |
| [`data/cost-per-clip.csv`](data/cost-per-clip.csv) | [`/api/v1/cost-per-clip.csv`](https://aivideowatch.com/api/v1/cost-per-clip.csv) | CSV | Flat canonical model benchmark table ready for Excel, pandas, DuckDB, and BI dashboards. |
| [`data/models.csv`](data/models.csv) | Generated from `models.json` | CSV | Expanded canonical model dataset combining specs, 1080p & all-resolution floors, offer counts, spreads, and canonical links. |
| — | [`/llms.txt`](https://aivideowatch.com/llms.txt) | Markdown | LLM-optimized plain-text knowledge index for ChatGPT, Claude, Perplexity, Cursor, and RAG agents. |

Additional live endpoints documented at **[aivideowatch.com/api-docs](https://aivideowatch.com/api-docs)**: `/api/v1/pricing.csv`, `/api/v1/changelog.json`, `/api/v1/index-history.json`, and embeddable widgets (`/embed/table`, `/embed/badge/<slug>`).

---

## Quick Start: Query the Live CC BY 4.0 API

Zero API keys. Zero auth headers. Direct CDN-cached JSON & CSV.

### `curl` + `jq`

```bash
# Find the cheapest 1080p subscription & API hosts for Seedance 2.5 and Wan 3.0 / HappyWan
curl -s https://aivideowatch.com/api/v1/cost-per-clip.json \
  | jq '.models[] | select(.slug == "seedance-2-5" or .slug == "wan-3-0" or .slug == "happywan") | {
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

for (const slug of ["seedance-2-5", "wan-3-0", "wan-3-0-prime", "happywan"]) {
  const m = data.models.find((x) => x.slug === slug);
  if (!m) continue;
  console.log(
    `${m.name.padEnd(18)} | Sub: ${m.cheapestRetail?.toolName ?? "Pending"} ($${m.cheapestRetail?.usdPerSec ?? "-"}/s) | API: ${m.cheapestApi?.toolName ?? "Pending"} ($${m.cheapestApi?.usdPerSec ?? "-"}/s) | Spread: ${m.arbitrageSpreadMultiple ?? "-"}x`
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
| **AI Video Pricing Audit** | [`ai-video-deceptive-pricing-audit-2026`](https://aivideowatch.com/guides/ai-video-deceptive-pricing-audit-2026) | Full audit of `Input + Output` R2V billing, studio burn gaps, and aggregator markups |
| **Local Stdio & Official MCP Registry** | [`com.aivideowatch/pricing-mcp`](https://registry.modelcontextprotocol.io/v0.1/servers/com.aivideowatch%2Fpricing-mcp/versions/latest) | Local stdio [`mcp/stdio-server.mjs`](mcp/stdio-server.mjs) + [`Dockerfile`](Dockerfile) (`npx -y aivideowatch mcp`) & hosted mirror `https://aivideowatch.com/api/mcp` (`4` tools, zero auth) |
| **Installable Agent Skill** | `npx skills add watchingyourback1/ai-video-pricing-index` | [`skills/ai-video-pricing/SKILL.md`](skills/ai-video-pricing/SKILL.md) (Claude Code / Cursor / Codex / Antigravity) |
| **npm CLI & Node.js SDK** | `npx aivideowatch cheapest seedance-2-5` | [`npmjs.com/package/aivideowatch`](https://www.npmjs.com/package/aivideowatch) |
| **PyPI CLI & Python SDK** | `pip install aivideowatch` | [`pypi.org/project/aivideowatch/`](https://pypi.org/project/aivideowatch/) |
| **OpenAI Custom GPT Action Kit** | [`integrations/chatgpt-custom-gpt/`](integrations/chatgpt-custom-gpt/) | Ready-to-import OpenAPI 3.1 schema + instructions |
| **Live Shareable SVG Charts** | [`flagships.svg`](https://aivideowatch.com/api/v1/chart/flagships.svg) · [`seedance-arbitrage.svg`](https://aivideowatch.com/api/v1/chart/seedance-arbitrage.svg) · [`api-floors.svg`](https://aivideowatch.com/api/v1/chart/api-floors.svg) | Auto-updated live SVGs (`CORS *`, CC BY 4.0) + `model-<slug>.svg` for all canonical models |
| **Open Dataset Archives** | Zenodo [`10.5281/zenodo.24715193`](https://doi.org/10.5281/zenodo.24715193) · Figshare [`10.6084/m9.figshare.35171947`](https://doi.org/10.6084/m9.figshare.35171947) | [Hugging Face dataset](https://huggingface.co/datasets/aivideowatch/ai-video-pricing-index-2026) |

---

## Local Refresh & Automation

Regenerate `data/*` and all Markdown tables in this `README.md` at any time with Node 20+:

```bash
node scripts/sync.mjs
```

A GitHub Actions workflow ([`.github/workflows/daily-sync.yml`](.github/workflows/daily-sync.yml)) executes `node scripts/sync.mjs` every day at **06:00 UTC** and commits updates automatically whenever verified prices or model rates change.

---

## Citation and attribution

Use [AIVideoWatch Research](https://aivideowatch.com/datasets) as the source under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Include the snapshot date and [dataset DOI](https://doi.org/10.5281/zenodo.24715193).

### BibTeX

```bibtex
@dataset{aivideowatch_pricing_index,
  author = {{AIVideoWatch Research}},
  title = {{AI Video Generation Pricing Index and Cost Per Clip Benchmark}},
  year = {2026},
  doi = {10.5281/zenodo.24715193},
  url = {https://aivideowatch.com/datasets}
}
```

The [historical technical report](https://doi.org/10.5281/zenodo.24724427) documents its original sample. See [CITATION.cff](CITATION.cff) and [.zenodo.json](.zenodo.json) for the dataset citation.

## Dual Licensing (Code vs. Data)

- **Source Code ([MIT License](LICENSE-CODE)):** All software in `mcp/`, `scripts/`, `integrations/`, `examples/`, `skills/`, `Dockerfile`, and `package.json` is OSI-approved **MIT Licensed**.
- **Datasets & Technical Paper ([CC BY 4.0](LICENSE)):** All pricing tables in `data/`, `docs/`, and `paper/` are released under **Creative Commons Attribution 4.0 International (CC BY 4.0)**.

## Useful Canonical Links

- **Open Dataset Repository (GitHub):** [github.com/watchingyourback1/ai-video-pricing-index](https://github.com/watchingyourback1/ai-video-pricing-index)
- **AI Video Pricing Audit (Dec 2026):** [aivideowatch.com/guides/ai-video-deceptive-pricing-audit-2026](https://aivideowatch.com/guides/ai-video-deceptive-pricing-audit-2026)
- **Kling 4.5 Preview Pricing Index (20 Platforms):** [aivideowatch.com/models/kling-4-5-preview](https://aivideowatch.com/models/kling-4-5-preview) · **[Cheapest Kling 4.5 Preview API (16 Hosts)](https://aivideowatch.com/best/cheapest-kling-4-5-preview-api)** · **[Kling 4.5 Preview Pricing Guide (2026)](https://aivideowatch.com/guides/kling-4-5-preview-pricing-guide-2026)**
- **HappyWan (Wan 4.0) Live Pricing Index:** [aivideowatch.com/models/happywan](https://aivideowatch.com/models/happywan) · **[HappyWan vs. Seedance 2.5](https://aivideowatch.com/compare/happywan-vs-seedance-2-5)** · **[HappyWan Launch Pricing Guide](https://aivideowatch.com/guides/happywan-wan-4-0-pricing-vs-seedance-2-5)**
- **Seedance 2.5 pricing and plan comparison:** [aivideowatch.com/models/seedance-2-5](https://aivideowatch.com/models/seedance-2-5)
- **CERN Zenodo Technical Note Paper (6-page PDF):** [doi.org/10.5281/zenodo.24724427](https://doi.org/10.5281/zenodo.24724427) ([Record `24724428`](https://zenodo.org/records/24724428))
- **Official MCP Registry:** [`com.aivideowatch/pricing-mcp`](https://registry.modelcontextprotocol.io/v0.1/servers/com.aivideowatch%2Fpricing-mcp/versions/latest) · Remote MCP: `https://aivideowatch.com/api/mcp`
- **Google Dataset Search Hub:** [aivideowatch.com/datasets](https://aivideowatch.com/datasets) · **Direct API Hub:** [aivideowatch.com/api-pricing](https://aivideowatch.com/api-pricing)
- **Live Pricing Index:** [aivideowatch.com/price-index](https://aivideowatch.com/price-index)
- **Usable Cost-Per-Clip Calculator:** [aivideowatch.com/cost-per-clip-calculator](https://aivideowatch.com/cost-per-clip-calculator)
- **2026 AI Video Pricing Report:** [aivideowatch.com/guides/2026-ai-video-pricing-report](https://aivideowatch.com/guides/2026-ai-video-pricing-report)
- **Flagship Model Arbitrage Pages:** [Seedance 2.5](https://aivideowatch.com/models/seedance-2-5) · [HappyWan (Wan 4.0)](https://aivideowatch.com/models/happywan) · [Wan 3.0](https://aivideowatch.com/models/wan-3-0) · [Wan 3.0 Prime](https://aivideowatch.com/models/wan-3-0-prime) · [Kling 4.0](https://aivideowatch.com/models/kling-4-0) · [Google Veo 3.1](https://aivideowatch.com/models/veo-3-1) · [Magi-2](https://aivideowatch.com/models/magi-2) · [Runway Gen-4.5](https://aivideowatch.com/models/runway-gen-4-5)
- **Open API, OpenAPI 3.1 & Live Charts:** [aivideowatch.com/api-docs](https://aivideowatch.com/api-docs) · **[`openapi.json`](https://aivideowatch.com/api/v1/openapi.json)** · **[`llms.txt`](https://aivideowatch.com/llms.txt)** · **[Live `pricing.json`](https://aivideowatch.com/api/v1/pricing.json)** · **[Seedance Arbitrage SVG Chart](https://aivideowatch.com/api/v1/chart/seedance-arbitrage.svg)**
