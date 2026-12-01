#!/usr/bin/env node
/**
 * Zero-dependency Node 20+ example: Query AIVideoWatch Live CC BY 4.0 API.
 *
 * Usage:
 *   node examples/node-query.mjs                   # Summary for flagship models (live API)
 *   node examples/node-query.mjs seedance-2-5      # Detailed host breakdown for one model
 *   node examples/node-query.mjs --local           # Read from local data/ snapshot instead of HTTP
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "..", "data");

const args = process.argv.slice(2);
const useLocal = args.includes("--local");
const targetSlug = args.find((a) => !a.startsWith("--"));

const FLAGSHIPS = [
  "seedance-2-5",
  "kling-4-0",
  "wan-3-0",
  "veo-3-1",
  "magi-2",
  "runway-gen-4-5",
];

async function loadJson(filename, url) {
  if (useLocal) {
    return JSON.parse(fs.readFileSync(path.join(DATA_DIR, filename), "utf8"));
  }
  const res = await fetch(url, {
    headers: { Accept: "application/json", "User-Agent": "aivideowatch-open-data-example/1.0" },
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return res.json();
}

const fmtUsd = (n, d = 2) => (n == null ? "n/a" : `$${Number(n).toFixed(d)}`);

async function main() {
  const [cpc, models] = await Promise.all([
    loadJson("cost-per-clip.json", "https://aivideowatch.com/api/v1/cost-per-clip.json"),
    loadJson("models.json", "https://aivideowatch.com/api/v1/models.json"),
  ]);

  console.log(
    `AIVideoWatch Open Dataset | Verified: ${cpc.meta.verifiedAt} | Models: ${cpc.meta.counts.models} | Platforms: ${cpc.meta.counts.totalPublishedPlatforms} (${useLocal ? "local" : "live API"})\n`,
  );

  if (targetSlug) {
    const model = models.models.find((m) => m.slug === targetSlug);
    const cpcModel = cpc.models.find((m) => m.slug === targetSlug);
    if (!model) {
      console.error(`Unknown model slug "${targetSlug}". Available slugs:`);
      console.error(models.models.map((m) => m.slug).join(", "));
      process.exit(1);
    }

    const retail1080 = (model.retailOffers || [])
      .filter((o) => o.resolution === "1080p")
      .sort((a, b) => a.pricePerSecondUsd - b.pricePerSecondUsd);
    const api1080 = (model.apiOffers || [])
      .filter((o) => o.resolution === "1080p")
      .sort((a, b) => a.costPerSecondUsd - b.costPerSecondUsd);

    console.log(`${model.name} (${model.creatorCompany}) — ${model.canonicalUrl}`);
    console.log(
      `Specs: max ${model.maxResolution}, ${model.maxDurationSec}s, native audio: ${model.nativeAudio}, hosts: ${model.platformCount}, 1080p spread: ${model.arbitrageSpreadMultiple ?? "n/a"}x\n`,
    );

    console.log(`Top 5 Cheapest 1080p Subscription Hosts (${retail1080.length} total):`);
    for (const o of retail1080.slice(0, 5)) {
      const clip10Usable = o.pricePerSecondUsd * 10 * 3;
      console.log(
        `  - ${o.toolName.padEnd(24)} ${fmtUsd(o.pricePerSecondUsd, 4)}/s | 10s raw: ${fmtUsd(o.pricePer10sUsd)} | 10s usable (3x): ${fmtUsd(clip10Usable)} | tier: ${o.headlineTier}`,
      );
    }

    console.log(`\nTop 5 Cheapest 1080p Direct API Hosts (${api1080.length} total):`);
    for (const o of api1080.slice(0, 5)) {
      const clip10Usable = o.costPerSecondUsd * 10 * 3;
      console.log(
        `  - ${o.toolName.padEnd(24)} ${fmtUsd(o.costPerSecondUsd, 4)}/s | 10s raw: ${fmtUsd(o.costPer10sUsd)} | 10s usable (3x): ${fmtUsd(clip10Usable)}`,
      );
    }

    if (cpcModel?.calculatorUrl) {
      console.log(`\nInteractive calculator: ${cpcModel.calculatorUrl}`);
    }
    return;
  }

  console.log("Flagship 1080p Cost-Per-Clip Summary (Source: https://aivideowatch.com):");
  console.log("-".repeat(108));
  console.log(
    `${"Model".padEnd(18)} | ${"Cheapest 1080p Sub".padEnd(24)} | ${"Cheapest 1080p API".padEnd(26)} | ${"10s 3x".padEnd(8)} | ${"30s 3x".padEnd(8)} | Spread`,
  );
  console.log("-".repeat(108));

  for (const slug of FLAGSHIPS) {
    const m = cpc.models.find((x) => x.slug === slug);
    if (!m) continue;
    const sub = m.cheapestRetail
      ? `${m.cheapestRetail.toolName} (${fmtUsd(m.cheapestRetail.usdPerSec, 3)}/s)`
      : "n/a";
    const api = m.cheapestApi
      ? `${m.cheapestApi.toolName} (${fmtUsd(m.cheapestApi.usdPerSec, 3)}/s)`
      : "n/a";
    const c10 = (m.clipExamples || []).find((x) => x.durationSec === 10 && x.resolution === "1080p");
    const c30 = (m.clipExamples || []).find((x) => x.durationSec === 30 && x.resolution === "1080p");

    console.log(
      `${m.name.padEnd(18)} | ${sub.padEnd(24)} | ${api.padEnd(26)} | ${fmtUsd(c10?.usable3TriesUsd).padEnd(8)} | ${fmtUsd(c30?.usable3TriesUsd).padEnd(8)} | ${m.arbitrageSpreadMultiple}x`,
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
