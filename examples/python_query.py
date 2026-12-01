#!/usr/bin/env python3
"""
Zero-dependency Python 3 example: Query AIVideoWatch Live CC BY 4.0 API.

Usage:
    python examples/python_query.py                 # Live API summary + arbitrage leaders
    python examples/python_query.py --local         # Read from local data/ snapshot
    python examples/python_query.py kling-4-0       # Inspect a single model slug
"""

from __future__ import annotations

import json
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"

API_CPC = "https://aivideowatch.com/api/v1/cost-per-clip.json"
API_MODELS = "https://aivideowatch.com/api/v1/models.json"
USER_AGENT = "aivideowatch-open-data-python-example/1.0 (+https://aivideowatch.com)"

FLAGSHIPS = [
    "seedance-2-5",
    "kling-4-0",
    "wan-3-0",
    "veo-3-1",
    "magi-2",
    "runway-gen-4-5",
]


def load_json(filename: str, url: str, use_local: bool) -> dict:
    if use_local:
        return json.loads((DATA_DIR / filename).read_text(encoding="utf-8"))
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def fmt_usd(val: float | None, decimals: int = 2) -> str:
    return "n/a" if val is None else f"${val:.{decimals}f}"


def main() -> None:
    args = sys.argv[1:]
    use_local = "--local" in args
    slugs = [a for a in args if not a.startswith("--")]
    target_slug = slugs[0] if slugs else None

    cpc = load_json("cost-per-clip.json", API_CPC, use_local)
    models = load_json("models.json", API_MODELS, use_local)

    meta = cpc["meta"]
    source_label = "local snapshot" if use_local else "live API"
    print(
        f"AIVideoWatch Open Dataset | Verified: {meta['verifiedAt']} | "
        f"Models: {meta['counts']['models']} | Platforms: {meta['counts']['totalPublishedPlatforms']} ({source_label})\n"
    )

    if target_slug:
        model = next((m for m in models["models"] if m["slug"] == target_slug), None)
        if not model:
            available = ", ".join(m["slug"] for m in models["models"])
            raise SystemExit(f"Unknown slug '{target_slug}'. Available: {available}")

        print(f"{model['name']} ({model['creatorCompany']}) — {model['canonicalUrl']}")
        print(
            f"Max spec: {model['maxResolution']}, {model['maxDurationSec']}s, "
            f"native audio: {model['nativeAudio']}, hosts: {model['platformCount']}, "
            f"1080p spread: {model.get('arbitrageSpreadMultiple')}x\n"
        )

        retail_1080 = sorted(
            [o for o in model.get("retailOffers", []) if o.get("resolution") == "1080p"],
            key=lambda o: o["pricePerSecondUsd"],
        )
        print(f"Cheapest 1080p Subscription Hosts ({len(retail_1080)} audited):")
        for offer in retail_1080[:5]:
            usable_10s = offer["pricePerSecondUsd"] * 10 * 3
            print(
                f"  - {offer['toolName']:24} {fmt_usd(offer['pricePerSecondUsd'], 4)}/s | "
                f"10s raw: {fmt_usd(offer['pricePer10sUsd'])} | 10s usable (3x): {fmt_usd(usable_10s)}"
            )

        api_1080 = sorted(
            [o for o in model.get("apiOffers", []) if o.get("resolution") == "1080p"],
            key=lambda o: o["costPerSecondUsd"],
        )
        print(f"\nCheapest 1080p Direct API Hosts ({len(api_1080)} audited):")
        for offer in api_1080[:5]:
            usable_10s = offer["costPerSecondUsd"] * 10 * 3
            print(
                f"  - {offer['toolName']:24} {fmt_usd(offer['costPerSecondUsd'], 4)}/s | "
                f"10s raw: {fmt_usd(offer['costPer10sUsd'])} | 10s usable (3x): {fmt_usd(usable_10s)}"
            )
        return

    print("Flagship 1080p Benchmarks (Source: https://aivideowatch.com):")
    print("-" * 104)
    print(f"{'Model':18} | {'Cheapest 1080p Sub':24} | {'Cheapest 1080p API':26} | {'10s 3x':8} | {'Spread':7}")
    print("-" * 104)

    cpc_by_slug = {m["slug"]: m for m in cpc["models"]}
    for slug in FLAGSHIPS:
        m = cpc_by_slug.get(slug)
        if not m:
            continue
        sub = m.get("cheapestRetail")
        api = m.get("cheapestApi")
        sub_str = f"{sub['toolName']} ({fmt_usd(sub['usdPerSec'], 3)}/s)" if sub else "n/a"
        api_str = f"{api['toolName']} ({fmt_usd(api['usdPerSec'], 3)}/s)" if api else "n/a"
        clip10 = next(
            (c for c in m.get("clipExamples", []) if c["durationSec"] == 10 and c["resolution"] == "1080p"),
            None,
        )
        spread = f"{m['arbitrageSpreadMultiple']:.1f}x" if m.get("arbitrageSpreadMultiple") else "n/a"
        print(f"{m['name']:18} | {sub_str:24} | {api_str:26} | {fmt_usd(clip10['usable3TriesUsd'] if clip10 else None):8} | {spread:7}")


if __name__ == "__main__":
    main()
