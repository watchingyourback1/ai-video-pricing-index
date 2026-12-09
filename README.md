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
[![Glama MCP Connector](https://glama.ai/mcp/connectors/com.aivideowatch/pricing-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.aivideowatch/pricing-mcp)
[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-AIVideoWatch-4285F4.svg)](https://chromewebstore.google.com/detail/aivideowatch-%E2%80%94-live-ai-vi/lpkaecdnhndnmeaffgaedgkcbdhinkbn)
[![Microsoft Edge Add-ons](https://img.shields.io/badge/Edge_Add--ons-AIVideoWatch-0078D7.svg)](https://microsoftedge.microsoft.com/addons/detail/pamljekfpijgcgbjlidkmoojcgfpclff)

> **First-Party Disclosure:** This package, MCP server, and skill repository are published by the team that runs [aivideowatch.com](https://aivideowatch.com), so the cited pricing index is the author's own.

A standalone, zero-dependency **Model Context Protocol (MCP) stdio server** ([`mcp/stdio-server.mjs`](mcp/stdio-server.mjs)) and **Docker container** ([`Dockerfile`](Dockerfile)) paired with the daily-synced CC BY 4.0 **AI Video Pricing & Cost-Per-Clip Index** maintained by **[AIVideoWatch.com](https://aivideowatch.com)**.

Every rate is normalized from platform credit packs, subscription tiers, and pay-per-second APIs into comparable **`$/second`**, **`$/10s clip`**, **`$/30s clip`**, and **real-world usable clip costs** (accounting for the industry-standard **2.5× to 3× retry tax** required to land one production-ready take).

<!-- SYNC:STATS_START -->
> **Last Verified:** `2026-12-09` · **Platforms:** `95` (`94` active, `1` discontinued archived) · **Canonical Models:** `33` · **Subscription Tiers:** `386` · **Verified Calculator Rates:** `2,088` (`1,741` canonical model offers)
>
> **Market Medians (1080p):** `$11.36/min` subscription · `$8.13/min` direct API · **Peak Same-Model Arbitrage Spread:** `19.0× (Google Veo 3.1 720p)` · **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
<!-- SYNC:STATS_END -->

## Google Nano Banana 3 (`gemini-nano-banana-3`) — Dec 9, 2026 Verified Pricing (14 Live APIs + 2 Retail Studios / 15 Verified Platforms)

![Nano Banana 3 Verified Pricing Chart](https://aivideowatch.com/api/v1/chart/model-nano-banana-3.svg)

Verified Dec 9, 2026 1K–8K pricing for Google's **Nano Banana 3** (`gemini-nano-banana-3`) across **14 live synchronous APIs + 2 retail studios (15 verified platforms)** — plus Google Gemini Async Batch API (`$0.0168` 1K, `-50.0%`). Synchronous 1K pricing spans **2.25×** (**PoYo AI** & **Kie.ai** tied at `$0.0200` → **WaveSpeed** at `$0.0450`, `+33.9%`), while 8K pricing spans **4.45×** (**PoYo AI** & **Kie.ai** at `$0.0900` → **fal.ai** at `$0.4002`): see the **[Nano Banana 3 Live Model Page](https://aivideowatch.com/models/nano-banana-3)**, **[Cheapest Nano Banana 3 API Rankings](https://aivideowatch.com/best/cheapest-nano-banana-3-api)**, and **[Nano Banana 3 Pricing Guide (2026)](https://aivideowatch.com/guides/nano-banana-3-pricing-guide-2026)** (CSV: [`data/nano-banana-3-pricing-2026-12-08.csv`](data/nano-banana-3-pricing-2026-12-08.csv)).

- **Tied #1 Synchronous APIs:** **PoYo AI** & **Kie.ai** at **`$0.0200`** 1K (`-40.5%`, `4/6/9/18 cr @ $0.005/cr`, `$0.0900` 8K / `-73.5%`; PoYo drops to `$0.0182` 1K on `$1,250 +10%` top-up)
- **Cheapest Retail Studio:** **Higgsfield Studio (Plus, $49/mo)** launch promo at **`$0.0245`** 1K (`-27.1%`, `0.5/0.75/2.0/6.25 cr`, reg `1.25/1.75/3.5/11 cr`)
- **Sub-Official & Parity APIs:** **EvoLink** (`$0.0306` 1K / **`$0.3062`** 8K, `-8.9%`), **Elyum AI Open API** (`$0.0332` 1K, `-1.2%`), and 5 official-parity APIs at `$0.0336` 1K (`$30/1M` image output tokens): **Google Gemini API (Standard)**, **Replicate**, **Runware**, **Pika API Club**, **AI/ML API**
- **Retail Ultra & Markup APIs:** **Elyum AI Studio (Ultra, $207/mo)** at `$0.0345` 1K (`+2.7%`, Keep-or-Kill `$0` kills), **Segmind** at **`$0.0356`** (`+5.8%`), **Eachlabs** at **`$0.0380`** (`+13.1%`), **fal.ai** at `$0.0395` (`+17.6%`, highest 8K at **`$0.4002`**), **RunComfy** at **`$0.0400` / `$0.1350`** 4K (`+19.0%`, highest 4K), and **WaveSpeed** at **`$0.0450`** 1K (`+33.9%` / `2.25×` 1K spread, 10% launch off `$0.050/$0.070/$0.140/$0.400` list)

| Provider | Channel | 1K | 2K | 4K | 8K | vs. Official 1K | Notes |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Google Gemini Batch API** | Async Batch API (-50%) | **$0.0168** | **$0.0252** | $0.0567 | $0.1701 | -50.0% | 24h async SLA (`$15/1M` image output tokens) |
| **[PoYo AI](https://aivideowatch.com/best/cheapest-nano-banana-3-api)** | Sync Credit API | **$0.0200** | **$0.0300** | **$0.0450** | **$0.0900** | **-40.5%** | 4/6/9/18 cr @ `$0.005/cr` (`$0.0182` 1K on `$1250` +10% top-up) |
| **[Kie.ai](https://aivideowatch.com/best/cheapest-nano-banana-3-api)** | Sync Credit API | **$0.0200** | **$0.0300** | **$0.0450** | **$0.0900** | **-40.5%** | 4/6/9/18 cr @ `$0.005/cr` (`-40.5%` to `-73.5%`) |
| **Higgsfield Studio (Plus)** | Retail Subscription (`$49/mo`) | $0.0245 | $0.0368 | $0.0980 | $0.3063 | -27.1% | Launch promo `0.5/0.75/2.0/6.25` cr (reg `1.25/1.75/3.5/11` cr) |
| **EvoLink** | Sync Unified API | $0.0306 | $0.0470 | $0.1030 | $0.3062 | -8.9% | `-9%` to `-10%` across 1K–8K |
| **Elyum AI Open API** | Sync API | $0.0332 | $0.0498 | $0.1122 | $0.3367 | -1.2% | Delivered image file only |
| **Google Gemini API (Standard)** | Official Sync API | $0.0336 | $0.0504 | $0.1134 | $0.3402 | 0.0% | Official `$30/1M` image output tokens (`1120/1680/3780/11340` tok) |
| **Replicate** | Sync API | $0.0336 | $0.0504 | $0.1134 | $0.3402 | 0.0% | Official Google parity |
| **Runware** | Sync API | $0.0336 | $0.0504 | $0.1134 | $0.3402 | 0.0% | Official Google parity |
| **Pika API Club** | Sync API | $0.0336 | $0.0504 | $0.1134 | $0.3402 | 0.0% | `$30/1M` image output tokens (official parity) |
| **AI/ML API** | Sync API | $0.0336 | $0.0504 | $0.1134 | $0.3402 | 0.0% | `$30/1M` image output tokens (official parity) |
| **Elyum AI Studio (Ultra)** | Retail Subscription (`$207/mo`) | $0.0345 | $0.0552 | $0.1173 | $0.3519 | +2.7% | `5/8/17/51` cr (`$0.0305-$0.3111` annual) + Keep-or-Kill `$0` kills |
| **Segmind** | Sync Token API | $0.0356 | $0.0533 | $0.1200 | $0.3600 | +5.8% | `$31.746/1M` image output tokens |
| **Eachlabs** | Sync API | $0.0380 | $0.0560 | $0.1180 | $0.3460 | +13.1% | `$0.038-$0.346` across 1K–8K |
| **fal.ai** | Sync Token API | $0.0395 | $0.0593 | $0.1334 | $0.4002 | +17.6% | `$35.294/1M` image tokens (highest 8K) |
| **RunComfy** | Sync Serverless API | $0.0400 | $0.0600 | $0.1350 | $0.4000 | +19.0% | Highest 4K (edit adds `+$0.002`/ref image) |
| **WaveSpeed** | Sync API (10% off list) | $0.0450 | $0.0630 | $0.1260 | $0.3600 | +33.9% | 10% launch off `$0.050/$0.070/$0.140/$0.400` list (highest 1K/2K) |

## HappyWan (Wan 4.0) Live Pricing Index — 24 Verified Hosts (Dec 7, 2026)

![HappyWan (Wan 4.0) Pricing Arbitrage Chart](https://aivideowatch.com/api/v1/chart/model-happywan.svg)

Alibaba's **HappyWan (Wan 4.0)** (up to 1080p, 45s single-pass, native audio) is verified live across **24 verified hosts** (18 pay-per-second APIs + 10 retail subscriptions, 5.93x retail spread):

- **#1 Overall (720p/1080p) & #1 Subscription:** **Elyum AI Ultra** (`6/11/22 cr/s`) — `$0.0414 / $0.0759 / $0.1518/s` monthly (`$0.0366 / $0.0671 / $0.1342/s` annual, −24.1% vs official API)
- **#1 Direct Pay-Per-Second API:** **Elyum Open API** — `$0.0412 / $0.0825 / $0.1650/s` (−17.5% vs Alibaba official `$0.05/$0.10/$0.20/s`, delivered files only)
- **Tied #2 Direct APIs (−10%):** **Atlas Cloud** (`$0.045 / $0.090 / $0.180/s`) and **RunComfy** (`$0.045 / $0.090 / $0.180/s`)
- **#4 Direct API (−5%):** **EvoLink** (`$0.0475 / $0.095 / $0.190/s`)
- **11 Official-Parity APIs (`$0.05 / $0.10 / $0.20/s`):** Alibaba Cloud (Wan), fal.ai, WaveSpeed, Kie.ai, AI/ML API, Pika API Club, Higgsfield Open API, Runware, Eachlabs, PoYo AI, Picsart (480p floor `$0.05/s`)
- **2 Markup APIs:** **RunningHub** (`$0.06 / $0.13 / $0.25/s`), **APIModels** (`$0.0625 / $0.125 / $0.250/s`)
- **Other Retail Subscriptions:** **Magnific / Freepik AI Premium** (`70/140/280 cr/s` = `$0.063 / $0.126 / $0.252/s` monthly; `$0.0508 / $0.1015 / $0.2030/s` annual — #2 sub), **Higgsfield Plus** (`1.5/2.75/5.25 cr/s` = `$0.0735 / $0.1348 / $0.2573/s`, entry-tier locked), **TopView Basic** (`0.3/0.5/1.0 cr/s` = `$0.108 / $0.180 / $0.360/s`, 2.37× retail spread)

| Platform | Channel / Tier | 480p ($/s) | 720p ($/s) | 1080p ($/s) | Notes |
| :--- | :--- | :---: | :---: | :---: | :--- |
| [Elyum AI](https://aivideowatch.com/tools/elyum) | Subscription (Ultra) | $0.0414 | $0.0759 | $0.1518 | #1 overall 720p/1080p & #1 sub (6/11/22 cr/s; $0.0366/$0.0671/$0.1342/s annual, −24.1% vs official API) |
| [Elyum AI](https://aivideowatch.com/tools/elyum) | Direct API (Elyum Open API) | $0.0412 | $0.0825 | $0.1650 | #1 direct pay-per-second API (−17.5% vs Alibaba official; delivered files only) |
| [Atlas Cloud](https://aivideowatch.com/tools/atlascloud) | Direct API | $0.0450 | $0.0900 | $0.1800 | Tied #2 direct API (−10% vs official API) |
| [RunComfy](https://aivideowatch.com/tools/runcomfy) | Direct API | $0.0450 | $0.0900 | $0.1800 | Tied #2 direct API (−10% vs official API) |
| [EvoLink](https://aivideowatch.com/tools/evolink) | Direct API | $0.0475 | $0.0950 | $0.1900 | #4 direct API (−5% vs official API) |
| [Alibaba Cloud (Wan)](https://aivideowatch.com/tools/wan) | Direct API (Official) | $0.0500 | $0.1000 | $0.2000 | Official-parity first-party API |
| [fal.ai](https://aivideowatch.com/tools/fal) | Direct API | $0.0500 | $0.1000 | $0.2000 | Official-parity API |
| [WaveSpeed](https://aivideowatch.com/tools/wavespeed) | Direct API | $0.0500 | $0.1000 | $0.2000 | Official-parity API |
| [Kie.ai](https://aivideowatch.com/tools/kie) | Direct API | $0.0500 | $0.1000 | $0.2000 | Official-parity API |
| [AI/ML API](https://aivideowatch.com/tools/aimlapi) | Direct API | $0.0500 | $0.1000 | $0.2000 | Official-parity API |
| [Pika API Club](https://aivideowatch.com/tools/pika-api) | Direct API | $0.0500 | $0.1000 | $0.2000 | Official-parity API |
| [Higgsfield](https://aivideowatch.com/tools/higgsfield) | Direct API (Open API) | $0.0500 | $0.1000 | $0.2000 | Official-parity API |
| [Runware](https://aivideowatch.com/tools/runware) | Direct API | $0.0500 | $0.1000 | $0.2000 | Official-parity API |
| [Eachlabs](https://aivideowatch.com/tools/eachlabs) | Direct API | $0.0500 | $0.1000 | $0.2000 | Official-parity API |
| [PoYo AI](https://aivideowatch.com/tools/poyo) | Direct API | $0.0500 | $0.1000 | $0.2000 | Official-parity API |
| [Picsart](https://aivideowatch.com/tools/picsart) | Direct API | $0.0500 | — | — | Official-parity 480p floor (`$0.05/s`) |
| [RunningHub](https://aivideowatch.com/tools/runninghub) | Direct API | $0.0600 | $0.1300 | $0.2500 | Markup API |
| [APIModels](https://aivideowatch.com/tools/apimodels) | Direct API | $0.0625 | $0.1250 | $0.2500 | Markup API |
| [Magnific / Freepik AI](https://aivideowatch.com/tools/magnific) | Subscription (Premium) | $0.0630 | $0.1260 | $0.2520 | #2 sub (70/140/280 cr/s; $0.0508/$0.1015/$0.2030/s annual) |
| [Higgsfield](https://aivideowatch.com/tools/higgsfield) | Subscription (Plus) | $0.0735 | $0.1348 | $0.2573 | Entry-tier locked (1.5/2.75/5.25 cr/s) |
| [TopView](https://aivideowatch.com/tools/topview) | Subscription (Basic) | $0.1080 | $0.1800 | $0.3600 | 2.37× retail spread (0.3/0.5/1.0 cr/s) |

**Canonical HappyWan (Wan 4.0) Links & Open Data:**
- **Live Model Pricing Matrix:** https://aivideowatch.com/models/happywan
- **Cheapest HappyWan API Guide:** https://aivideowatch.com/best/cheapest-happywan-api
- **Pricing vs. Seedance 2.5 Guide:** https://aivideowatch.com/guides/happywan-wan-4-0-pricing-vs-seedance-2-5
- **Head-to-Head Comparison:** https://aivideowatch.com/compare/happywan-vs-seedance-2-5
- **Machine-Readable Summary:** https://aivideowatch.com/llms.txt
- **CSV Snapshot:** [`data/happywan-pricing-2026-12-07.csv`](data/happywan-pricing-2026-12-07.csv)

---

> **NEW — 90-Platform Deceptive Pricing Audit (Dec 2026):** Before budgeting around headline `$/sec` teasers, read our **[90-Platform AI Video Deceptive Pricing Audit](https://aivideowatch.com/guides/ai-video-deceptive-pricing-audit-2026)**. Verified traps documented in this dataset include:
> - **`Input + Output seconds` billing vs. standard Text-to-Video:** On **EvoLink**, the summary teaser rate (`$0.084/s` for Seedance 2.5 480p) applies to Reference-to-Video billed on **`Input + Output` seconds** (a 5s input + 5s output clip bills 10s = `$0.168/output sec`), while standard **Text-to-Video (output seconds only)** is **`$0.138/s`** (480p), **`$0.296/s`** (720p), **`$0.739/s`** (1080p), and **`$1.182/s`** (4K).
> - **Studio credit burn inflation vs. pricing-page teasers:** On **JoggAI**, Starter marketing math (`$29/mo`, 12,000 credits) implies `~$0.29/s` for Seedance 2.5, whereas verified in-studio 1080p generation burns **319 credits/sec** — **`$0.690/s`** even on the cheapest-per-credit **Creator 5** plan (`$238/mo`, 110k cr) and **`~$0.77/s`** on Starter.
> - **Same-model aggregator markups up to 8.0× on Seedance 2.5 (1080p):** Identical ByteDance Seedance 2.5 1080p weights range from **`$0.400/s`** (Elyum AI Ultra) to **`$3.218/s`** (EaseMate Lite).

---

## Seedance 2.5 Live Pricing Audit (44 Verified Platforms)

ByteDance's **Seedance 2.5** (up to 4K, 30s single-pass, native audio) is currently the most widely hosted flagship model in our index across **44 audited platforms** (`31` retail subscriptions + `16` direct pay-per-second APIs, including hybrid hosts). All rates below are verified live as of **`2026-12-05`** ([full 44-host live matrix](https://aivideowatch.com/models/seedance-2-5)):

### Top Verified Direct APIs (Output Seconds Only)

| API Host | 480p ($/s) | 720p ($/s) | 1080p ($/s) | 4K ($/s) | Billing Basis / Notes |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Elyum AI (Open API)** | **$0.1016** | **$0.2285** | **$0.5623** | **$0.9040** | Zero-markup delivered output sec; audio on |
| **Replicate** | $0.1028 | $0.2312 | — | — | USD per output second |
| **BytePlus ModelArk (Official)** | $0.1030 | $0.2310 | $0.5690 | — | Direct ByteDance token billing (`16:9` T2V, audio on) |
| **AI/ML API** | $0.1139 | $0.2450 | $0.6027 | $1.1000 | Per-second API; audio on |
| **Together AI** | $0.1150* | — | — | — | *Resolution unspecified; audio on |
| **Higgsfield API** | $0.1177 | $0.2647 | $0.6518 | — | Per-second API |
| **ModelsLab** | $0.1236* | — | — | — | *Resolution unspecified; audio on |
| **EvoLink** | $0.1380 | $0.2960 | $0.7390 | $1.1820 | Standard T2V output sec (excludes `$0.084/s` R2V Input+Output rate) |
| **Atlas Cloud** | $0.1397 | $0.3005 | $0.7436 | $1.2253 | Per-second API; audio on |
| **PiAPI** | $0.1500 | $0.3500 | $0.8000 | — | Per-second API; audio on |
| **Runpod** | $0.1800 | $0.3600 | $0.9000 | $1.8000 | Per-second API; audio on |
| **Runway API** | $0.2000 | $0.3000 | $0.6800 | — | API credits per second |
| **fal.ai** | $0.2205 | $0.4730 | $1.1640 | $1.8400 | USD per second; audio on |
| **Segmind** | $0.2321 | $0.4979 | $1.2253 | $2.0304 | Per-second API; audio on |

### Top Verified Retail Subscriptions (Cheapest Floor vs. High-Markup Outliers)

| Platform (Audited Monthly Tier) | 480p ($/s) | 720p ($/s) | 1080p ($/s) | 4K ($/s) | 1080p 60s Usable (2.5× Tries) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Elyum AI** (Ultra, 30,000 cr) | **$0.0966** | **$0.2139** | **$0.4002** | **$0.9039** | **$60.03** |
| **Picsart** (Ultra, 1,500 cr) | $0.1253 | $0.2193 | $0.5640 | — | $84.60 |
| **Luma Dream Machine** (Plus) | $0.1080 | $0.2340 | $0.5730 | — | $85.95 |
| **JoggAI** (Creator 5 — studio-verified) | — | — | $0.6900 | — | $103.50 |
| **Magnific / Freepik AI** (Premium) | — | $0.3960 | $0.7110 | — | $106.65 |
| **InVideo AI** (Plus) | $0.1440 | $0.3360 | $0.7500 | $1.0980 | $112.50 |
| **Higgsfield** (Plus) | $0.1470 | $0.3430 | $0.7840 | $1.3720 | $117.60 |
| **Lovart** (Starter) | $0.1520 | $0.3325 | $0.8075 | $1.3300 | $121.13 |
| **Dreamina / CapCut AI** (Basic) | $0.1619 | $0.3524 | $0.8667 | $1.3810 | $130.01 |
| **Krea** (Pro) | $0.1330 | $0.2996 | $0.8845 | $1.4213 | $132.68 |
| **Pollo AI** (Lite) | $0.2250 | $1.1250 | $2.8125 | $4.6500 | $421.88 |
| **MakeUGC** (Starter) | — | $1.2640 | $3.0020 | — | $450.30 |
| **EaseMate** (Lite — 8.0× spread) | $0.5940 | $1.1880 | **$3.2175** | **$6.4350** | **$482.63** |

*(Tip: For prompt iteration, **Seedance 2.5 Flash** starts at **`$0.0665/s`** 480p API on Elyum AI / **`$0.0700/s`** on BytePlus ModelArk and **`$0.1496/s–$0.1500/s`** at 720p API.)*

---

## HappyWan (Wan 4.0 / "Black Falcon") Live Launch Tracker & Wan 3.0 Baselines

Alibaba Tongyi's upcoming **HappyWan (Wan 4.0 / codename "Black Falcon")** targets **45-second single-pass generation with native audio** — challenging Seedance 2.5's 30-second ceiling.

- **Live Launch Pricing Tracker:** **[aivideowatch.com/models/happywan](https://aivideowatch.com/models/happywan)** *(switches from Pre-Rollout to verified `$/s` as hosts publish)*
- **Head-to-Head Comparison:** **[aivideowatch.com/compare/happywan-vs-seedance-2-5](https://aivideowatch.com/compare/happywan-vs-seedance-2-5)**
- **Pre-Launch Pricing Analysis Guide:** **[aivideowatch.com/guides/happywan-wan-4-0-pricing-vs-seedance-2-5](https://aivideowatch.com/guides/happywan-wan-4-0-pricing-vs-seedance-2-5)**

> **Pre-Rollout Transparency Notice:** Official HappyWan (Wan 4.0) API and retail rates are **not yet live**. Any pre-launch pricing expectations referenced in our guides (`~$0.20–$0.35/s` at 1080p) are explicitly marked as **early estimates pending live verification**, grounded in our verified **Wan 3.0** and **Wan 3.0 Prime** production baselines below:

| Model (Creator · Specs) | Verified Hosts | 480p API Floor | 720p API Floor | 1080p Sub Floor | 1080p API Floor | First-Party 1080p API | Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| [**HappyWan (Wan 4.0 / "Black Falcon")**](https://aivideowatch.com/models/happywan) *(Alibaba Tongyi · 45s + audio expected)* | *Tracking* | *Pending launch* | *Pending launch* | *Pending launch* | *Pending launch* | *Early estimate pending live verification* | **Pre-Rollout Live Tracker** |
| [**Wan 3.0**](https://aivideowatch.com/models/wan-3-0) *(Alibaba Tongyi · 1080p · 30s + audio)* | 36 (`24` sub / `18` API) | **$0.0325/s** (Pika API Club) | **$0.0650/s** (Pika API Club) | **$0.1242/s** (Elyum AI) | **$0.1300/s** (Pika API Club) | **$0.2000/s** (Alibaba Wan) | Verified `2026-12-05` |
| [**Wan 3.0 Prime**](https://aivideowatch.com/models/wan-3-0-prime) *(Alibaba Tongyi · 1080p · 30s + audio)* | 24 (`15` sub / `14` API) | **$0.0510/s** (Pika API / Higgsfield) | **$0.1050/s** (Pika API / Higgsfield) | **$0.2660/s** (Lovart) | **$0.2100/s** (Pika API / Higgsfield) | **$0.2800/s** (Alibaba Prime) | Verified `2026-12-05` |
| [**Seedance 2.5**](https://aivideowatch.com/models/seedance-2-5) *(ByteDance · 4K · 30s + audio)* | 44 (`31` sub / `16` API) | **$0.1016/s** (Elyum AI) | **$0.2285/s** (Elyum AI) | **$0.4002/s** (Elyum AI) | **$0.5623/s** (Elyum AI) | **$0.5690/s** (BytePlus ModelArk) | Verified `2026-12-05` |

---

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
| `list_top_video_platforms` | `limit` *(default 10)*, `sort_by` (`value_score` \| `entry_price`) | Lists audited AI video platforms ranked by Value Score or lowest paid monthly entry tier across all 90 platforms. |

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

Compare the flagship 2026 models — **[Seedance 2.5](https://aivideowatch.com/models/seedance-2-5)** (ByteDance, 30s), **[Wan 3.0](https://aivideowatch.com/models/wan-3-0)** (Alibaba Tongyi, 30s), **[HappyWan / Wan 4.0](https://aivideowatch.com/models/happywan)** (Alibaba Tongyi, pre-rollout tracker), **[Kling 4.0](https://aivideowatch.com/models/kling-4-0)** (Kuaishou, 30s), **[Google Veo 3.1](https://aivideowatch.com/models/veo-3-1)** (Google DeepMind), **[Magi-2](https://aivideowatch.com/models/magi-2)** (Sand AI, 30s), and **[Runway Gen-4.5](https://aivideowatch.com/models/runway-gen-4-5)** — across subscription hosts and direct pay-per-second APIs.

<!-- SYNC:FLAGSHIP_TABLE_START -->
| Model (Specs) | Hosts | Cheapest 1080p Sub | Cheapest 1080p API | 10s Raw / Usable (3×) | 30s Raw / Usable (3×) | 1080p Spread | Live Benchmark |
| :--- | :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| [**Seedance 2.5**](https://aivideowatch.com/models/seedance-2-5) (4K, 30s, audio) | 44 | **Elyum AI** ($0.400/s) | **Elyum AI** ($0.562/s) | $4.00 / **$12.00** | $12.01 / **$36.03** | **8.0×** | [Calculator](https://aivideowatch.com/cost-per-clip-calculator?model=seedance-2-5) |
| [**Kling 4.0**](https://aivideowatch.com/models/kling-4-0) (4K, 30s, audio) | 35 | **Elyum AI** ($0.173/s) | **Higgsfield** ($0.188/s) | $1.73 / **$5.19** | $5.18 / **$15.54** | **3.8×** | [Calculator](https://aivideowatch.com/cost-per-clip-calculator?model=kling-4-0) |
| [**Wan 3.0**](https://aivideowatch.com/models/wan-3-0) (1080p, 30s, audio) | 36 | **Elyum AI** ($0.124/s) | **Pika API Club** ($0.130/s) | $1.24 / **$3.72** | $3.73 / **$11.19** | **4.8×** | [Calculator](https://aivideowatch.com/cost-per-clip-calculator?model=wan-3-0) |
| [**Google Veo 3.1**](https://aivideowatch.com/models/veo-3-1) (4K, 8s, audio) | 38 | **OpenArt** ($0.105/s) | **Pika API Club** ($0.200/s) | $1.05 / **$3.15** | $3.15 / **$9.45** | **18.8×** | [Calculator](https://aivideowatch.com/cost-per-clip-calculator?model=veo-3-1) |
| [**Magi-2**](https://aivideowatch.com/models/magi-2) (1080p, 30s, audio) | 10 | **Elyum AI** ($0.076/s) | **Elyum AI** ($0.079/s) | $0.76 / **$2.28** | $2.28 / **$6.84** | **3.3×** | [Calculator](https://aivideowatch.com/cost-per-clip-calculator?model=magi-2) |
| [**Runway Gen-4.5**](https://aivideowatch.com/models/runway-gen-4-5) (1080p, 10s) | 4 | **Picsart** ($0.120/s) | **Runway** ($0.120/s) | $1.20 / **$3.60** | $3.60 / **$10.80** | **2.4×** | [Calculator](https://aivideowatch.com/cost-per-clip-calculator?model=runway-gen-4-5) |
<!-- SYNC:FLAGSHIP_TABLE_END -->

> **Key Takeaways:**
> - **Seedance 2.5 vs. HappyWan (Wan 4.0):** Follow live launch-day arbitrage on **[HappyWan vs. Seedance 2.5](https://aivideowatch.com/compare/happywan-vs-seedance-2-5)** and our **[HappyWan (Wan 4.0) Pricing vs. Seedance 2.5 Guide](https://aivideowatch.com/guides/happywan-wan-4-0-pricing-vs-seedance-2-5)**.
> - **Subscriptions vs. Direct APIs are not uniformly cheaper:** **Seedance 2.5 (1080p)** is cheaper on bulk subscription (**Elyum AI** at `$0.400/s`) than direct API (**Elyum AI** at `$0.562/s`, **BytePlus ModelArk** at `$0.569/s`), whereas **Wan 3.0 Prime (1080p)** is cheaper via direct API (**Pika API Club** / **Higgsfield** at `$0.210/s`) than the cheapest subscription (**Lovart** at `$0.266/s`).
> - **Interactive Tools:** Model custom retry budgets on the **[Usable Cost-Per-Clip Calculator](https://aivideowatch.com/cost-per-clip-calculator)** and track daily shifts on the **[AIVideoWatch Price Index](https://aivideowatch.com/price-index)**.

---

## Cross-Platform Model Arbitrage: Up to 19.0× Spreads on Identical Models

Multi-model video aggregators and creative suites run the **exact same underlying model weights** at drastically different credit burn rates. Across our audited **90-platform** dataset, the highest-priced host charges up to **19.0×** more on **Google Veo 3.1 (720p)**, **18.8×** more on **Google Veo 3.1 (1080p)**, **17.7×** more on **MiniMax H3 (768p)**, and **8.0×** more on **Seedance 2.5 (1080p)** than the cheapest verified host.

<!-- SYNC:ARBITRAGE_TABLE_START -->
| Model | Resolution | Cheapest Retail Host | Priciest Retail Host | Spread | Audited Offers | Model Page |
| :--- | :---: | :--- | :--- | :---: | :---: | :--- |
| **Google Veo 3.1** | `720p` | **OpenArt** ($0.070/s) | PixVerse ($1.333/s) | **19.0×** | 22 | [Inspect](https://aivideowatch.com/models/veo-3-1) |
| **Google Veo 3.1** | `1080p` | **OpenArt** ($0.105/s) | MakeUGC ($1.975/s) | **18.8×** | 21 | [Inspect](https://aivideowatch.com/models/veo-3-1) |
| **MiniMax H3 (Hailuo 3.0)** | `768p` | **Leonardo AI** ($0.021/s) | Pollo AI ($0.375/s) | **17.7×** | 13 | [Inspect](https://aivideowatch.com/models/minimax-h3) |
| **Google Veo 3.1** | `4K` | **Hailuo AI (MiniMax)** ($0.337/s) | PixVerse ($4.000/s) | **11.9×** | 11 | [Inspect](https://aivideowatch.com/models/veo-3-1) |
| **Gemini Omni 1.1** | `360p` | **Google Flow (Veo 3.1)** ($0.018/s) | TopView ($0.202/s) | **11.5×** | 15 | [Inspect](https://aivideowatch.com/models/gemini-omni-1-1) |
| **Seedance 2.0** | `1080p` | **FreeMaker** ($0.193/s) | Dreamina (CapCut AI) ($2.219/s) | **11.5×** | 26 | [Inspect](https://aivideowatch.com/models/seedance-2-0) |
| **MiniMax H3 (Hailuo 3.0)** | `480p` | **Leonardo AI** ($0.017/s) | Pollo AI ($0.188/s) | **11.1×** | 6 | [Inspect](https://aivideowatch.com/models/minimax-h3) |
| **Google Veo 3.1 Fast** | `1080p` | **Lovart** ($0.095/s) | MakeUGC ($0.988/s) | **10.4×** | 17 | [Inspect](https://aivideowatch.com/models/veo-3-1-fast) |
| **Gemini Omni 1.1** | `720p` | **Google Flow (Veo 3.1)** ($0.037/s) | TopView ($0.378/s) | **10.1×** | 16 | [Inspect](https://aivideowatch.com/models/gemini-omni-1-1) |
| **Google Veo 3.1 Lite** | `1080p` | **Adobe Firefly** ($0.050/s) | MakeUGC ($0.494/s) | **9.9×** | 10 | [Inspect](https://aivideowatch.com/models/veo-3-1-lite) |
<!-- SYNC:ARBITRAGE_TABLE_END -->

---

## Market Medians & Real-World Usable Cost Per Clip (Retry Tax)

Sticker prices quote a **1× single generation**. In production workflows (prompt iteration, physics glitches, lip-sync/audio retakes), teams average **2.5× to 3.0× generations per usable clip**:

$$\text{Usable Cost (3 tries)} = \text{USD/sec} \times \text{Duration (sec)} \times 3.0$$

<!-- SYNC:MARKET_MEDIANS_START -->
| Tier / Resolution Basis | 5s Raw (1×) | 10s Raw (1×) | 10s Usable (2.5×) | 10s Usable (3× Tries) | 30s Usable (3× Tries) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **720p Subscription Median** | $0.60 | $1.20 | $3.00 | **$3.60** | **$10.80** |
| **1080p Subscription Median** | $0.96 | $1.93 | $4.82 | **$5.78** | **$17.35** |
| **4K Subscription Median** | $2.21 | $4.41 | $11.03 | **$13.23** | **$39.69** |
| **Direct API Floor** (Anam, 50 API hosts) | $0.01 | $0.02 | $0.05 | **$0.05** | **$0.16** |
<!-- SYNC:MARKET_MEDIANS_END -->

Explore custom clip lengths, retry multipliers, and resolution overrides on the live **[Cost-Per-Clip Calculator](https://aivideowatch.com/cost-per-clip-calculator)** or read the full methodology at **[aivideowatch.com/methodology](https://aivideowatch.com/methodology)**.

---

## Complete 32-Model 1080p Benchmark Index

<details>
<summary><strong>Expand all 32 audited canonical AI video models (31 live-priced + HappyWan pre-rollout tracker)</strong></summary>

<!-- SYNC:ALL_MODELS_TABLE_START -->
| Model | Creator | Max Spec | Hosts | Cheapest 1080p Sub | Cheapest 1080p API | 10s Raw / 3× Usable | 1080p Spread |
| :--- | :--- | :---: | :---: | :--- | :--- | :---: | :---: |
| [Seedance 2.5](https://aivideowatch.com/models/seedance-2-5) | ByteDance | 4K · 30s | 44 | Elyum AI ($0.400/s) | Elyum AI ($0.562/s) | $4.00 / $12.00 | 8.0× |
| [Google Veo 3.1](https://aivideowatch.com/models/veo-3-1) | Google DeepMind | 4K · 8s | 38 | OpenArt ($0.105/s) | Pika API Club ($0.200/s) | $1.05 / $3.15 | 18.8× |
| [Kling 3.0](https://aivideowatch.com/models/kling-3-0) | Kuaishou | 4K · 15s | 37 | Magnific (Freepik AI) ($0.081/s) | Pika API Club ($0.090/s) | $0.81 / $2.43 | 4.4× |
| [Seedance 2.0](https://aivideowatch.com/models/seedance-2-0) | ByteDance | 4K · 15s | 36 | FreeMaker ($0.193/s) | CometAPI ($0.337/s) | $1.93 / $5.79 | 11.5× |
| [Wan 3.0](https://aivideowatch.com/models/wan-3-0) | Alibaba (Tongyi) | 1080p · 30s | 36 | Elyum AI ($0.124/s) | Pika API Club ($0.130/s) | $1.24 / $3.72 | 4.8× |
| [Kling 4.0](https://aivideowatch.com/models/kling-4-0) | Kuaishou | 4K · 30s | 35 | Elyum AI ($0.173/s) | Higgsfield ($0.188/s) | $1.73 / $5.19 | 3.8× |
| [MiniMax H3 (Hailuo 3.0)](https://aivideowatch.com/models/minimax-h3) | MiniMax | 4K · 15s | 34 | Magic Hour ($0.115/s) | PiAPI ($0.070/s) | $1.15 / $3.45 | 17.7× |
| [Google Veo 3.1 Fast](https://aivideowatch.com/models/veo-3-1-fast) | Google DeepMind | 4K · 8s | 32 | Lovart ($0.095/s) | Pika API Club ($0.100/s) | $0.95 / $2.85 | 10.4× |
| [Kling 3.0 Omni (O3)](https://aivideowatch.com/models/kling-3-0-omni) | Kuaishou | 4K · 15s | 26 | Higgsfield ($0.078/s) | Pika API Club ($0.090/s) | $0.78 / $2.34 | 5.1× |
| [Seedance 2.0 Mini](https://aivideowatch.com/models/seedance-2-0-mini) | ByteDance | 1080p · 10s | 26 | Dreamina (CapCut AI) ($0.171/s) | EvoLink ($0.019/s) | $1.71 / $5.13 | 5.5× |
| [Gemini Omni 1.1](https://aivideowatch.com/models/gemini-omni-1-1) | Google DeepMind | 4K · 10s | 24 | InVideo AI ($0.140/s) | Atlas Cloud ($0.144/s) | $1.40 / $4.20 | 4.0× |
| [HappyWan (Wan 4.0)](https://aivideowatch.com/models/happywan) | Alibaba | 1080p · 45s | 24 | Elyum AI ($0.152/s) | Elyum AI ($0.165/s) | $1.52 / $4.56 | 5.9× |
| [Seedance 2.0 Fast](https://aivideowatch.com/models/seedance-2-0-fast) | ByteDance | 4K · 15s | 24 | Dreamina (CapCut AI) ($0.191/s) | Elyum AI ($0.290/s) | $1.91 / $5.73 | 3.5× |
| [Wan 3.0 Prime](https://aivideowatch.com/models/wan-3-0-prime) | Alibaba (Tongyi) | 1080p · 30s | 24 | Lovart ($0.266/s) | Pika API Club ($0.210/s) | $2.66 / $7.98 | 2.8× |
| [Gemini Omni 1.2](https://aivideowatch.com/models/gemini-omni-1-2) | Google DeepMind | 4K · 10s | 23 | InVideo AI ($0.094/s) | Atlas Cloud ($0.087/s) | $0.94 / $2.82 | 4.1× |
| [Hailuo 2.3 (Legacy)](https://aivideowatch.com/models/hailuo-2-3) | MiniMax | 1080p · 10s | 20 | Lovart ($0.038/s) | PiAPI ($0.043/s) | $0.38 / $1.14 | 5.3× |
| [Kling 4.0 Flash](https://aivideowatch.com/models/kling-4-0-flash) | Kuaishou | 720p · 15s | 20 | Higgsfield ($0.074/s) | Kie.ai ($0.085/s) | $0.74 / $2.22 | 4.3× |
| [Google Veo 3.1 Lite](https://aivideowatch.com/models/veo-3-1-lite) | Google DeepMind | 1080p · 8s | 19 | Adobe Firefly ($0.050/s) | Pika API Club ($0.050/s) | $0.50 / $1.50 | 9.9× |
| [MiniMax H3 Max](https://aivideowatch.com/models/minimax-h3-max) | MiniMax | 1080p · 15s | 19 | Picsart ($0.090/s) | fal.ai ($0.160/s) | $0.90 / $2.70 | 3.3× |
| [Grok Imagine 1.5](https://aivideowatch.com/models/grok-imagine-1-5) | xAI | 1080p · 15s | 18 | Elyum AI ($0.124/s) | EvoLink ($0.175/s) | $1.24 / $3.72 | 3.2× |
| [Seedance 2.5 Flash](https://aivideowatch.com/models/seedance-2-5-flash) | ByteDance | 720p · 30s | 18 | Luma Dream Machine ($0.072/s) | Elyum AI ($0.067/s) | $0.72 / $2.16 | 2.7× |
| [Flux.3 Video](https://aivideowatch.com/models/flux-3-video) | Black Forest Labs | 1080p · 10s | 15 | Elyum AI ($0.235/s) | Pika API Club ($0.290/s) | $2.35 / $7.05 | 4.5× |
| [LTX-2.5](https://aivideowatch.com/models/ltx-2-5) | Lightricks | 1080p · 10s | 11 | Magic Hour ($0.115/s) | Kie.ai ($0.078/s) | $1.15 / $3.45 | 1.9× |
| [PixVerse V6](https://aivideowatch.com/models/pixverse-v6) | PixVerse (AISphere) | 1080p · 15s | 11 | PixVerse ($0.080/s) | fal.ai ($0.090/s) | $0.80 / $2.40 | 1.3× |
| [Magi-2](https://aivideowatch.com/models/magi-2) | Sand AI | 1080p · 30s | 10 | Elyum AI ($0.076/s) | Elyum AI ($0.079/s) | $0.76 / $2.28 | 3.3× |
| [Nano Banana 3](https://aivideowatch.com/models/nano-banana-3) | Google DeepMind | 8k · nulls | 8 | — | — | — | 2.0× |
| [Runway Gen-4 Turbo](https://aivideowatch.com/models/runway-gen-4-turbo) | Runway | 720p · 10s | 8 | Runway ($0.120/s) | CometAPI ($0.040/s) | $1.20 / $3.60 | 2.5× |
| [Luma Ray 3.2](https://aivideowatch.com/models/luma-ray-3-2) | Luma AI | 1080p · 10s | 5 | Luma Dream Machine ($0.258/s) | Luma Dream Machine ($0.240/s) | $2.58 / $7.74 | — |
| [Kling 4.0 Omni](https://aivideowatch.com/models/kling-4-0-omni) | Kuaishou | 1080p · 15s | 4 | Luma Dream Machine ($0.237/s) | Pika API Club ($0.235/s) | $2.37 / $7.11 | 2.3× |
| [OpenAI Sora 2 (Discontinued)](https://aivideowatch.com/models/sora-2) | OpenAI | 1080p · 20s | 4 | PixVerse ($0.100/s) | Krea ($0.100/s) | $1.00 / $3.00 | 1.7× |
| [Runway Gen-4.5](https://aivideowatch.com/models/runway-gen-4-5) | Runway | 1080p · 10s | 4 | Picsart ($0.120/s) | Runway ($0.120/s) | $1.20 / $3.60 | 2.4× |
| [Vidu Q4](https://aivideowatch.com/models/vidu-q4) | ShengShu Technology | 4K · 16s | 4 | — | Atlas Cloud ($0.086/s) | $0.86 / $2.58 | 1.4× |
| [Pika 2.5](https://aivideowatch.com/models/pika-2-5) | Pika Labs | 1080p · 10s | 2 | Pika ($0.150/s) | Pika API Club ($0.060/s) | $1.50 / $4.50 | 2.5× |
<!-- SYNC:ALL_MODELS_TABLE_END -->

*\*Seedance 2.5 Flash maxes out at 720p (`$0.0665/s` 480p API / `$0.0759/s` 480p sub; `$0.1496/s` 720p API / `$0.1518/s` 720p sub on Elyum AI).*

</details>

---

## Repository Contents & Live Open API

All files in [`data/`](data/) are synced daily from the free, unauthenticated **[AIVideoWatch Open API](https://aivideowatch.com/api-docs)** under **CC BY 4.0**:

| Local File | Live Endpoint | Format | Contents |
| :--- | :--- | :---: | :--- |
| [`data/pricing.json`](data/pricing.json) | [`/api/v1/pricing.json`](https://aivideowatch.com/api/v1/pricing.json) | JSON | Full index of **90 platforms** (`89` active, `1` archived), **380 subscription tiers**, normalized `$/sec` & `$/min`, rollover policies, watermarks, commercial rights, billing-trap notes, and market medians. |
| [`data/models.json`](data/models.json) | [`/api/v1/models.json`](https://aivideowatch.com/api/v1/models.json) | JSON | **32 canonical video models** (`31` live-priced + pre-rollout HappyWan / Wan 4.0 tracker) with every verified retail subscription offer & pay-per-second API offer, markup vs. cheapest host, and arbitrage spreads. |
| [`data/cost-per-clip.json`](data/cost-per-clip.json) | [`/api/v1/cost-per-clip.json`](https://aivideowatch.com/api/v1/cost-per-clip.json) | JSON | Pre-calculated 5s/10s/30s/60s raw and 2.5×/3× usable clip costs across all canonical models and verified platforms (`1,957` verified calculator rates). |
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
| **90-Platform Deceptive Pricing Audit** | [`ai-video-deceptive-pricing-audit-2026`](https://aivideowatch.com/guides/ai-video-deceptive-pricing-audit-2026) | Full audit of `Input + Output` R2V billing, studio burn gaps, and aggregator markups |
| **Local Stdio & Official MCP Registry** | [`com.aivideowatch/pricing-mcp`](https://registry.modelcontextprotocol.io/v0.1/servers/com.aivideowatch%2Fpricing-mcp/versions/latest) | Local stdio [`mcp/stdio-server.mjs`](mcp/stdio-server.mjs) + [`Dockerfile`](Dockerfile) (`npx -y aivideowatch mcp`) & hosted mirror `https://aivideowatch.com/api/mcp` (`4` tools, zero auth) |
| **Installable Agent Skill** | `npx skills add watchingyourback1/ai-video-pricing-index` | [`skills/ai-video-pricing/SKILL.md`](skills/ai-video-pricing/SKILL.md) (Claude Code / Cursor / Codex / Antigravity) |
| **npm CLI & Node.js SDK** | `npx aivideowatch cheapest seedance-2-5` | [`npmjs.com/package/aivideowatch`](https://www.npmjs.com/package/aivideowatch) |
| **PyPI CLI & Python SDK** | `pip install aivideowatch` | [`pypi.org/project/aivideowatch/`](https://pypi.org/project/aivideowatch/) |
| **OpenAI Custom GPT Action Kit** | [`integrations/chatgpt-custom-gpt/`](integrations/chatgpt-custom-gpt/) | Ready-to-import OpenAPI 3.1 schema + instructions |
| **Live Shareable SVG Charts** | [`flagships.svg`](https://aivideowatch.com/api/v1/chart/flagships.svg) · [`seedance-arbitrage.svg`](https://aivideowatch.com/api/v1/chart/seedance-arbitrage.svg) · [`api-floors.svg`](https://aivideowatch.com/api/v1/chart/api-floors.svg) | Auto-updated live SVGs (`CORS *`, CC BY 4.0) + `model-<slug>.svg` for all 32 models |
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
Source: [AIVideoWatch.com](https://aivideowatch.com) — AI Video Generation Pricing Index (90 Platforms, 32 Canonical Models · CC BY 4.0, Technical Note DOI: 10.5281/zenodo.24724427)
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
  note        = {Open CC BY 4.0 technical note & continuously expanded live dataset (90 platforms, 32 canonical models as of Dec 2026). Dataset DOI: 10.5281/zenodo.24715193; Figshare DOI: 10.6084/m9.figshare.35171947; GitHub: https://github.com/watchingyourback1/ai-video-pricing-index; Official MCP Registry: com.aivideowatch/pricing-mcp}
}
```

Machine-readable citation metadata is also included in [`CITATION.cff`](CITATION.cff), [`.zenodo.json`](.zenodo.json), and [`paper/citation.bib`](paper/citation.bib).

---

## Useful Canonical Links

- **Open Dataset Repository (GitHub):** [github.com/watchingyourback1/ai-video-pricing-index](https://github.com/watchingyourback1/ai-video-pricing-index)
- **90-Platform Deceptive Pricing Audit (Dec 2026):** [aivideowatch.com/guides/ai-video-deceptive-pricing-audit-2026](https://aivideowatch.com/guides/ai-video-deceptive-pricing-audit-2026)
- **HappyWan (Wan 4.0 / "Black Falcon") Live Launch Tracker:** [aivideowatch.com/models/happywan](https://aivideowatch.com/models/happywan) · **[HappyWan vs. Seedance 2.5](https://aivideowatch.com/compare/happywan-vs-seedance-2-5)** · **[HappyWan Launch Pricing Guide](https://aivideowatch.com/guides/happywan-wan-4-0-pricing-vs-seedance-2-5)**
- **Seedance 2.5 44-Platform Arbitrage Page:** [aivideowatch.com/models/seedance-2-5](https://aivideowatch.com/models/seedance-2-5)
- **CERN Zenodo Technical Note Paper (6-page PDF):** [doi.org/10.5281/zenodo.24724427](https://doi.org/10.5281/zenodo.24724427) ([Record `24724428`](https://zenodo.org/records/24724428))
- **Official MCP Registry:** [`com.aivideowatch/pricing-mcp`](https://registry.modelcontextprotocol.io/v0.1/servers/com.aivideowatch%2Fpricing-mcp/versions/latest) · Remote MCP: `https://aivideowatch.com/api/mcp`
- **Google Dataset Search Hub:** [aivideowatch.com/datasets](https://aivideowatch.com/datasets) · **Direct API Hub:** [aivideowatch.com/api-pricing](https://aivideowatch.com/api-pricing)
- **Live Pricing Index:** [aivideowatch.com/price-index](https://aivideowatch.com/price-index)
- **Usable Cost-Per-Clip Calculator:** [aivideowatch.com/cost-per-clip-calculator](https://aivideowatch.com/cost-per-clip-calculator)
- **2026 AI Video Pricing Report:** [aivideowatch.com/guides/2026-ai-video-pricing-report](https://aivideowatch.com/guides/2026-ai-video-pricing-report)
- **Flagship Model Arbitrage Pages:** [Seedance 2.5](https://aivideowatch.com/models/seedance-2-5) · [HappyWan (Wan 4.0)](https://aivideowatch.com/models/happywan) · [Wan 3.0](https://aivideowatch.com/models/wan-3-0) · [Wan 3.0 Prime](https://aivideowatch.com/models/wan-3-0-prime) · [Kling 4.0](https://aivideowatch.com/models/kling-4-0) · [Google Veo 3.1](https://aivideowatch.com/models/veo-3-1) · [Magi-2](https://aivideowatch.com/models/magi-2) · [Runway Gen-4.5](https://aivideowatch.com/models/runway-gen-4-5)
- **Open API, OpenAPI 3.1 & Live Charts:** [aivideowatch.com/api-docs](https://aivideowatch.com/api-docs) · **[`openapi.json`](https://aivideowatch.com/api/v1/openapi.json)** · **[`llms.txt`](https://aivideowatch.com/llms.txt)** · **[Live `pricing.json`](https://aivideowatch.com/api/v1/pricing.json)** · **[Seedance Arbitrage SVG Chart](https://aivideowatch.com/api/v1/chart/seedance-arbitrage.svg)**
