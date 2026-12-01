# The 2026 AI Video Cost-Per-Usable-Clip Benchmark: Cross-Platform Arbitrage, Credit Math, and Retry Tax Across 53 Platforms and 31 Models

- **Author:** AIVideoWatch Research ([https://aivideowatch.com](https://aivideowatch.com))
- **Dataset Verification Date:** `2026-11-30`
- **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **PDF Technical Report:** [`AIVideoWatch-2026-AI-Video-Cost-Per-Usable-Clip-Benchmark.pdf`](AIVideoWatch-2026-AI-Video-Cost-Per-Usable-Clip-Benchmark.pdf)
- **Persistent Identifiers:** Technical Note DOI [`10.5281/zenodo.24724427`](https://doi.org/10.5281/zenodo.24724427) ([Zenodo Record `24724428`](https://zenodo.org/records/24724428)) · Dataset DOI [`10.5281/zenodo.24715193`](https://doi.org/10.5281/zenodo.24715193) · Figshare DOI [`10.6084/m9.figshare.35171947`](https://doi.org/10.6084/m9.figshare.35171947) · Harvard Dataverse [`10.7910/DVN/3C7VMD`](https://doi.org/10.7910/DVN/3C7VMD)

---

## Abstract

Commercial budgeting for generative AI video in 2026 is systematically distorted by incompatible proprietary credit currencies, unmodeled generation retry rates, monthly credit expiration, and severe cross-platform markup dispersion. We present an evidence-verified, open-access pricing benchmark covering **53 AI video platforms** (`52` active and 1 discontinued archived: OpenAI Sora), **31 canonical video models**, **232 subscription tiers**, and **1,283 audited retail and pay-per-second API rates** (`1,188` verified active calculator rates; `1,029` canonical model offers, verified `2026-11-30`).

Normalizing every offer into comparable USD/second and retry-adjusted *usable cost per clip* (`1×` raw, `2.5×` typical production, `3.0×` conservative budgets), we report four core findings:
1. Usable 30-second 1080p clip budgets span a **5.3× range** across native 30s flagship models — from **$6.84** on Sand AI **Magi-2** and **$11.19** on Alibaba **Wan 3.0** to **$15.54** on Kuaishou **Kling 4.0** subscription (**$11.36** direct API) and **$36.03** on ByteDance **Seedance 2.5**.
2. Identical underlying model weights exhibit up to **19.0×** price dispersion across retail hosts (**17.7×** on MiniMax H3 `768p`, **12.7×** on Google Veo 3.1 `1080p`, **8.04×** across `32` verified Seedance 2.5 hosts).
3. Direct pay-per-second APIs undercut subscriptions on **Kling 4.0 (1080p)** by **27%** (`$0.126/s` vs. `$0.173/s`), whereas subscriptions undercut direct APIs on **Seedance 2.5 (1080p)** by **29%** (`$0.400/s` vs. `$0.562/s`) and **Google Veo 3.1 (1080p)** by **48%** (`$0.105/s` vs. `$0.200/s`).
4. Across all **17 multi-model aggregator suites**, median same-model, same-resolution markups span from **1.05×–1.13×** on **Elyum AI** (Value Score `91.3`, `18` #1 floor wins) to **3.62×–6.21×** on high-markup wrappers.

---

## 1. Methodology & Normalization Formulas

- **Effective Subscription Rate (`$/sec`):** `c_sub(p, m, res) = (P_mo / K_mo) * k_sec(m, res)` where `P_mo` is verified monthly USD price, `K_mo` is included monthly credits, and `k_sec` is audited credits burned per second at resolution `res`. Promotional flash sales and one-time bonus grants are excluded.
- **Retry-Adjusted Usable Cost Per Clip:** `U(d, r) = c * d * r` for duration `d` in seconds and total takes `r in {1.0, 2.5, 3.0}`.
- **Same-Model Arbitrage Spread:** `S(m, res) = max_i c_i(m, res) / min_i c_i(m, res)`, computed strictly within identical model `m` and identical resolution `res` across >= 2 retail hosts.
- **Aggregator Relative Markup Ratio:** `M_p(m, res) = c_p(m, res) / min_j c_j(m, res)`, summarized via median across all audited `(model, resolution)` offers for each aggregator suite.

---

## 2. Flagship 1080p Cost-Per-Usable-Clip Benchmark

| Canonical Model (Max Spec) | Hosts | Cheapest 1080p Sub | Cheapest 1080p API | 10s (1× / 2.5× / 3×) | 30s (1× / 3×) | 1080p Spread |
| :--- | :---: | :--- | :--- | :---: | :---: | :---: |
| **Seedance 2.5** (ByteDance, 4K, 30s) | 32 | **Elyum AI** ($0.400/s) | **Elyum AI** ($0.562/s) | $4.00 / $10.00 / **$12.00** | $12.01 / **$36.03** | **8.0×** |
| **Kling 4.0** (Kuaishou, 4K, 30s) | 27 | **Elyum AI** ($0.173/s) | **Elyum AI** ($0.126/s) | $1.73 / $4.33 / **$5.19** | $5.18 / **$15.54** | **3.8×** |
| **Wan 3.0** (Alibaba (Tongyi), 1080p, 30s) | 27 | **Elyum AI** ($0.124/s) | **Pika API Club** ($0.130/s) | $1.24 / $3.10 / **$3.72** | $3.73 / **$11.19** | **4.8×** |
| **Google Veo 3.1** (Google DeepMind, 4K, 8s) | 28 | **OpenArt** ($0.105/s) | **Pika API Club** ($0.200/s) | $1.05 / $2.63 / **$3.15** | $3.15 / **$9.45** | **12.7×** |
| **Magi-2** (Sand AI, 1080p, 30s) | 3 | **Elyum AI** ($0.076/s) | **Elyum AI** ($0.079/s) | $0.76 / $1.90 / **$2.28** | $2.28 / **$6.84** | **1.6×** |
| **Runway Gen-4.5** (Runway, 1080p, 10s) | 3 | **Picsart** ($0.120/s) | **Runway** ($0.120/s) | $1.20 / $3.00 / **$3.60** | $3.60 / **$10.80** | **2.4×** |
| **Gemini Omni 1.1** (Google DeepMind, 4K, 10s) | 19 | **InVideo AI** ($0.140/s) | **Runway** ($0.150/s) | $1.40 / $3.50 / **$4.20** | $4.21 / **$12.63** | **6.4×** |
| **MiniMax H3 (Hailuo 3.0)** (MiniMax, 4K, 15s) | 20 | **Magic Hour** ($0.115/s) | **WaveSpeed** ($0.020/s starting*) | $1.15 / $2.88 / **$3.45** | $3.46 / **$10.38** | **4.4×** |

*\*MiniMax H3 currently has no dedicated 1080p direct API tier listed in `models.json`; WaveSpeed (`$0.020/s`) reflects its starting-tier API rate (non-1080p).*

---

## 3. Cross-Platform Model Arbitrage (Up to 19.0× Spreads)

| Canonical Model | Res. | Cheapest Verified Retail Host | Priciest Verified Retail Host | Spread | Audited Offers |
| :--- | :---: | :--- | :--- | :---: | :---: |
| **Google Veo 3.1** | `720p` | **OpenArt** ($0.070/s) | PixVerse ($1.333/s) | **19.0×** | 21 |
| **MiniMax H3 (Hailuo 3.0)** | `768p` | **Leonardo AI** ($0.021/s) | Pollo AI ($0.375/s) | **17.7×** | 11 |
| **Gemini Omni 1.1** | `720p` | **Google Flow (Veo 3.1)** ($0.037/s) | TopView ($0.605/s) | **16.2×** | 15 |
| **Google Veo 3.1** | `1080p` | **OpenArt** ($0.105/s) | PixVerse ($1.333/s) | **12.7×** | 19 |
| **Gemini Omni 1.1** | `360p` | **Google Flow (Veo 3.1)** ($0.018/s) | TopView ($0.202/s) | **11.5×** | 15 |
| **Seedance 2.0** | `1080p` | **FreeMaker** ($0.193/s) | Dreamina (CapCut AI) ($2.219/s) | **11.5×** | 24 |
| **MiniMax H3 (Hailuo 3.0)** | `480p` | **Leonardo AI** ($0.017/s) | Pollo AI ($0.188/s) | **11.1×** | 6 |
| **Google Veo 3.1** | `4K` | **Lovart** ($0.380/s) | PixVerse ($4.000/s) | **10.5×** | 10 |

On **Seedance 2.5 (1080p, 30s)** across `32` verified hosts (`26` retail 1080p offers), a 3-try usable 30-second clip costs **$36.03** on #1 cheapest host **Elyum AI** (`$0.400/s`) versus **$289.58** on **EaseMate Lite** (`$3.218/s`) — an **8.04×** spread (`$253.55` surcharge per usable clip) for identical ByteDance weights.

---

## 4. Subscription vs. Direct API Breakeven & Policy Audits

Because **30 of 52 active platforms (57.7%)** enforce zero monthly credit rollover, burning only 50% of a monthly allowance doubles realized `$/sec`. Additionally, **40 of 42** free tiers exclude commercial rights, and **10** platforms gate headline models behind higher tiers.

| Flagship Model (1080p) | Sub @ 100% Burn | Sub @ 75% Burn | Sub @ 50% Burn | Cheapest 1080p API | Breakeven Rule |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Seedance 2.5** | $0.400/s (Elyum AI) | $0.534/s | $0.800/s | **$0.562/s** (Elyum AI) | Sub wins above 71% burn |
| **Kling 4.0** | $0.173/s (Elyum AI) | $0.230/s | $0.345/s | **$0.126/s** (Elyum AI) | API cheaper at any usage |
| **Wan 3.0** | $0.124/s (Elyum AI) | $0.166/s | $0.248/s | **$0.130/s** (Pika API Club) | Sub wins above 96% burn |
| **Google Veo 3.1** | $0.105/s (OpenArt) | $0.140/s | $0.210/s | **$0.200/s** (Pika API Club) | Sub wins above 52% burn |
| **Magi-2** | $0.076/s (Elyum AI) | $0.101/s | $0.152/s | **$0.079/s** (Elyum AI) | Sub wins above 96% burn |
| **Runway Gen-4.5** | $0.120/s (Picsart) | $0.160/s | $0.240/s | **$0.120/s** (Runway) | Parity at 100% burn |

---

## 5. 17-Suite Multi-Model Aggregator Markup Audit

| Aggregator Suite | Value Score | Entry $/mo | Models | Offers | #1 Floor Wins | Median All-Res | Median 1080p | Max Mult. | Rollover |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **FreeMaker** | 68.2 | $19.90 | 2 | 3 | **2** | **1.00×** | 1.00× | 1.6× | `none` |
| **Elyum AI** | 91.3 | $9.00 | 24 | 47 | **18** | **1.13×** | 1.05× | 3.7× | `payg_wallet` |
| **SeaArt** | 75.4 | $5.99 | 11 | 8 | **0** | **1.22×** | — | 5.7× | `none` |
| **Lovart** | 75.4 | $19.00 | 18 | 38 | **9** | **1.25×** | 1.45× | 4.1× | `none` |
| **Picsart** | 80.9 | $15.00 | 25 | 39 | **9** | **1.30×** | 1.41× | 5.1× | `none` |
| **Higgsfield** | 80.5 | $9.00 | 24 | 38 | **4** | **1.68×** | 1.70× | 7.0× | `topup_only` |
| **Magnific (Freepik AI)** | 76.4 | $18.00 | 7 | 8 | **1** | **1.77×** | 1.62× | 6.5× | `annual_pool` |
| **OpenArt** | 71.4 | $14.00 | 18 | 40 | **2** | **2.02×** | 1.91× | 9.9× | `topup_only` |
| **Krea** | 76.4 | $9.00 | 23 | 32 | **0** | **2.10×** | 2.21× | 8.9× | `topup_only` |
| **Magic Hour** | 68.3 | $24.00 | 14 | 27 | **6** | **2.19×** | 1.83× | 4.4× | `topup_only` |
| **Artlist** | 60.3 | $19.99 | 14 | 28 | **0** | **2.73×** | 2.88× | 4.9× | `none` |
| **EaseMate** | 58.3 | $9.90 | 6 | 15 | **0** | **3.09×** | 3.09× | 8.0× | `topup_only` |
| **TopView** | 57.6 | $18.00 | 19 | 42 | **0** | **3.50×** | 3.77× | 16.2× | `none` |
| **Pollo AI** | 68.0 | $15.00 | 22 | 33 | **0** | **3.62×** | 3.26× | 17.7× | `none` |
| **Dzine** | 56.6 | $8.99 | 12 | 22 | **0** | **3.79×** | 4.42× | 7.2× | `topup_only` |
| **DeeVid AI** | 49.8 | $14.00 | 4 | 2 | **0** | **4.28×** | — | 4.5× | `none` |
| **NightCafe** | 47.3 | $12.49 | 2 | 3 | **0** | **6.21×** | 7.12× | 7.1× | `unlimited_rollover_pro` |

---

## 6. Reproducibility & Open Access Mirrors (CC BY 4.0)

- **CERN Zenodo Technical Note Paper (6-page PDF):** [https://doi.org/10.5281/zenodo.24724427](https://doi.org/10.5281/zenodo.24724427) ([Record `24724428`](https://zenodo.org/records/24724428))
- **CERN Zenodo Dataset Concept DOI:** [https://doi.org/10.5281/zenodo.24715193](https://doi.org/10.5281/zenodo.24715193) (Record `24715194`)
- **Figshare Dataset DOI:** [https://doi.org/10.6084/m9.figshare.35171947](https://doi.org/10.6084/m9.figshare.35171947)
- **Harvard University Dataverse:** [https://doi.org/10.7910/DVN/3C7VMD](https://doi.org/10.7910/DVN/3C7VMD)
- **Hugging Face Parquet Dataset & Space:** [huggingface.co/datasets/aivideowatch/ai-video-pricing-index-2026](https://huggingface.co/datasets/aivideowatch/ai-video-pricing-index-2026) · [Interactive Space](https://huggingface.co/spaces/aivideowatch/ai-video-cost-per-clip-calculator)
- **Daily-Synced GitHub Repo:** [github.com/watchingyourback1/ai-video-pricing-index](https://github.com/watchingyourback1/ai-video-pricing-index)
- **Installable Agent Skill:** `npx skills add watchingyourback1/ai-video-pricing-index` ([`skills/ai-video-pricing/SKILL.md`](../skills/ai-video-pricing/SKILL.md))
- **npm CLI & SDK:** `npx aivideowatch cheapest seedance-2-5` ([npmjs.com/package/aivideowatch](https://www.npmjs.com/package/aivideowatch))
- **PyPI CLI & SDK:** `pip install aivideowatch` ([pypi.org/project/aivideowatch](https://pypi.org/project/aivideowatch/))
- **Remote Streamable HTTP MCP Server:** `https://aivideowatch.com/api/mcp` (Official MCP Registry: [`com.aivideowatch/pricing-mcp`](https://registry.modelcontextprotocol.io/v0.1/servers/com.aivideowatch%2Fpricing-mcp/versions/latest))
- **Live Shareable SVG Charts:** [`flagships.svg`](https://aivideowatch.com/api/v1/chart/flagships.svg) · [`seedance-arbitrage.svg`](https://aivideowatch.com/api/v1/chart/seedance-arbitrage.svg) · [`api-floors.svg`](https://aivideowatch.com/api/v1/chart/api-floors.svg)
- **Live OpenAPI 3.1, REST JSON/CSV & `llms.txt`:** [aivideowatch.com/datasets](https://aivideowatch.com/datasets) · [`/api/v1/openapi.json`](https://aivideowatch.com/api/v1/openapi.json) · [`/llms.txt`](https://aivideowatch.com/llms.txt)

Rebuild this PDF and Markdown report from live endpoints at any time:

```bash
python paper/build_pdf.py
```
