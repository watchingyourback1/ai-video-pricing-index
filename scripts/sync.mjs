#!/usr/bin/env node
/**
 * AIVideoWatch Open Data — Live Sync & README Benchmark Generator
 * Zero-dependency Node 20+ script.
 *
 * Fetches live CC BY 4.0 datasets from https://aivideowatch.com/api/v1/*,
 * updates data/* (ignoring volatile generatedAt-only diffs unless --force is passed),
 * generates data/models.csv, and refreshes live Markdown benchmark tables in README.md.
 *
 * Usage:
 *   node scripts/sync.mjs
 *   node scripts/sync.mjs --force
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "data");
const README_PATH = path.join(ROOT, "README.md");
const CITATION_PATH = path.join(ROOT, "CITATION.cff");

const FORCE = process.argv.includes("--force");
const USER_AGENT = "aivideowatch-open-data-sync/1.0 (+https://aivideowatch.com/api-docs)";
const TIMEOUT_MS = 25_000;

const ENDPOINTS = {
  pricing: {
    url: "https://aivideowatch.com/api/v1/pricing.json",
    file: path.join(DATA_DIR, "pricing.json"),
    kind: "json",
  },
  models: {
    url: "https://aivideowatch.com/api/v1/models.json",
    file: path.join(DATA_DIR, "models.json"),
    kind: "json",
  },
  costPerClip: {
    url: "https://aivideowatch.com/api/v1/cost-per-clip.json",
    file: path.join(DATA_DIR, "cost-per-clip.json"),
    kind: "json",
  },
  costPerClipCsv: {
    url: "https://aivideowatch.com/api/v1/cost-per-clip.csv",
    file: path.join(DATA_DIR, "cost-per-clip.csv"),
    kind: "csv",
  },
};

const FLAGSHIP_SLUGS = [
  "seedance-2-5",
  "kling-4-0",
  "wan-3-0",
  "veo-3-1",
  "magi-2",
  "runway-gen-4-5",
];

function stripVolatileFields(obj) {
  if (!obj || typeof obj !== "object") return obj;
  const clone = structuredClone(obj);
  if (clone.meta && typeof clone.meta === "object") {
    delete clone.meta.generatedAt;
  }
  return clone;
}

function writeIfChanged(filePath, content) {
  const existing = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : null;
  if (existing === content) return false;
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
  return true;
}

function writeJsonIfSemanticChange(filePath, incomingObj) {
  if (!FORCE && fs.existsSync(filePath)) {
    try {
      const existingObj = JSON.parse(fs.readFileSync(filePath, "utf8"));
      const oldNorm = JSON.stringify(stripVolatileFields(existingObj));
      const newNorm = JSON.stringify(stripVolatileFields(incomingObj));
      if (oldNorm === newNorm) {
        return { changed: false, data: existingObj };
      }
    } catch {
      // Existing file unreadable/corrupt; overwrite with fresh payload.
    }
  }
  const formatted = JSON.stringify(incomingObj, null, 2) + "\n";
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, formatted, "utf8");
  return { changed: true, data: incomingObj };
}

async function fetchEndpoint({ url, kind }) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": USER_AGENT,
      Accept: kind === "json" ? "application/json" : "text/csv,text/plain",
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  const text = await res.text();
  if (!text.trim()) {
    throw new Error(`Empty response from ${url}`);
  }
  if (kind === "json") {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object") {
      throw new Error(`Invalid JSON payload from ${url}`);
    }
    return parsed;
  }
  return text.replace(/\r\n/g, "\n").trimEnd() + "\n";
}

function csvEscape(value) {
  if (value === null || value === undefined) return "";
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function roundHalfUp(value, decimals) {
  const factor = 10 ** decimals;
  return (Math.round((Number(value) + 1e-12) * factor) / factor).toFixed(decimals);
}

function fmtUsd(value, decimals = 2) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "—";
  return `$${roundHalfUp(value, decimals)}`;
}

function fmtPerSec(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "—";
  return `$${roundHalfUp(value, 3)}/s`;
}

function fmtSpread(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "—";
  return `${roundHalfUp(value, 1)}×`;
}

function findPrimaryClip(cpcModel, durationSec) {
  const clips = cpcModel?.clipExamples || [];
  return (
    clips.find((x) => x.durationSec === durationSec && x.resolution === "1080p") ||
    clips.find((x) => x.durationSec === durationSec && !String(x.resolution || "").endsWith("-api")) ||
    null
  );
}

function formatRes(res) {
  if (!res) return "—";
  return res.toLowerCase() === "4k" ? "4K" : res;
}

function buildModelsCsv(modelsData, cpcData) {
  const cpcBySlug = new Map((cpcData.models || []).map((m) => [m.slug, m]));
  const verifiedAt = modelsData.meta?.lastVerifiedAt || cpcData.meta?.verifiedAt || "";

  const headers = [
    "slug",
    "name",
    "creator_company",
    "family",
    "is_key_model",
    "status",
    "max_resolution",
    "resolutions",
    "max_duration_sec",
    "native_audio",
    "release_year",
    "platform_count",
    "retail_platform_count",
    "api_platform_count",
    "retail_offer_count",
    "api_offer_count",
    "cheapest_1080p_retail_host",
    "cheapest_1080p_retail_usd_per_sec",
    "cheapest_1080p_api_host",
    "cheapest_1080p_api_usd_per_sec",
    "cheapest_any_retail_host",
    "cheapest_any_retail_usd_per_sec",
    "median_retail_usd_per_sec",
    "max_retail_usd_per_sec",
    "cheapest_any_api_host",
    "cheapest_any_api_usd_per_sec",
    "arbitrage_spread_multiple",
    "clip_10s_1080p_raw_usd",
    "clip_10s_1080p_usable_3x_usd",
    "clip_30s_1080p_raw_usd",
    "clip_30s_1080p_usable_3x_usd",
    "verified_at",
    "canonical_url",
    "calculator_url",
  ];

  const rows = [headers.join(",")];

  for (const m of modelsData.models || []) {
    const c = cpcBySlug.get(m.slug);
    const clip10 = findPrimaryClip(c, 10);
    const clip30 = findPrimaryClip(c, 30);

    const row = [
      m.slug,
      m.name,
      m.creatorCompany,
      m.family,
      m.isKeyModel,
      m.status,
      m.maxResolution,
      (m.resolutions || []).join("|"),
      m.maxDurationSec,
      m.nativeAudio,
      m.releaseYear,
      m.platformCount,
      m.retailPlatformCount,
      m.apiPlatformCount,
      (m.retailOffers || []).length,
      (m.apiOffers || []).length,
      c?.cheapestRetail?.toolName ?? "",
      c?.cheapestRetail?.usdPerSec ?? "",
      c?.cheapestApi?.toolName ?? "",
      c?.cheapestApi?.usdPerSec ?? "",
      m.cheapestRetailToolName ?? "",
      m.cheapestRetailPpsUsd ?? "",
      m.medianRetailPpsUsd ?? "",
      m.maxRetailPpsUsd ?? "",
      m.cheapestApiToolName ?? "",
      m.cheapestApiPpsUsd ?? "",
      m.arbitrageSpreadMultiple ?? "",
      clip10?.singleTryUsd ?? "",
      clip10?.usable3TriesUsd ?? "",
      clip30?.singleTryUsd ?? "",
      clip30?.usable3TriesUsd ?? "",
      verifiedAt,
      m.canonicalUrl,
      c?.calculatorUrl ?? `https://aivideowatch.com/cost-per-clip-calculator?model=${m.slug}`,
    ];
    rows.push(row.map(csvEscape).join(","));
  }

  return rows.join("\n") + "\n";
}

function computeTopArbitrageSpreads(modelsData, limit = 10) {
  const spreads = [];
  for (const m of modelsData.models || []) {
    const byRes = new Map();
    for (const o of m.retailOffers || []) {
      if (!o.resolution || o.resolution === "unspecified") continue;
      if (typeof o.pricePerSecondUsd !== "number" || o.pricePerSecondUsd <= 0) continue;
      if (!byRes.has(o.resolution)) byRes.set(o.resolution, []);
      byRes.get(o.resolution).push(o);
    }
    for (const [resolution, offers] of byRes.entries()) {
      if (offers.length < 2) continue;
      offers.sort((a, b) => a.pricePerSecondUsd - b.pricePerSecondUsd);
      const min = offers[0];
      const max = offers[offers.length - 1];
      const multiple = max.pricePerSecondUsd / min.pricePerSecondUsd;
      if (multiple <= 1.05) continue;
      spreads.push({
        slug: m.slug,
        name: m.name,
        canonicalUrl: m.canonicalUrl,
        resolution,
        minHost: min.toolName,
        minPps: min.pricePerSecondUsd,
        maxHost: max.toolName,
        maxPps: max.pricePerSecondUsd,
        multiple,
        offerCount: offers.length,
      });
    }
  }
  spreads.sort((a, b) => b.multiple - a.multiple);
  return spreads.slice(0, limit);
}

function buildStatsBlock(pricingData, modelsData, cpcData) {
  const verifiedAt = pricingData.meta?.lastVerifiedAt || cpcData.meta?.verifiedAt || "2026-11-30";
  const toolCount = pricingData.meta?.toolCount ?? (pricingData.tools || []).length;
  const activeCount = pricingData.meta?.activeToolCount ?? toolCount;
  const archivedCount = toolCount - activeCount;
  const modelCount = pricingData.meta?.modelCount ?? (modelsData.models || []).length;
  const planCount = pricingData.meta?.planCount ?? 0;
  const verifiedRates = cpcData.meta?.counts?.verifiedRates ?? 0;
  const canonicalOffers = (modelsData.models || []).reduce(
    (acc, m) => acc + (m.retailOffers?.length || 0) + (m.apiOffers?.length || 0),
    0,
  );
  const med1080Min = pricingData.marketSummary?.median1080pPerMinUsd;
  const medApi1080Min = pricingData.marketSummary?.medianApi1080pPerMinUsd;
  const topSpreads = computeTopArbitrageSpreads(modelsData, 1);
  const topSpread = topSpreads[0];

  return [
    `> **Last Verified:** \`${verifiedAt}\` · **Platforms:** \`${toolCount}\` (\`${activeCount}\` active, \`${archivedCount}\` discontinued archived) · **Canonical Models:** \`${modelCount}\` · **Subscription Tiers:** \`${planCount}\` · **Verified Calculator Rates:** \`${verifiedRates.toLocaleString("en-US")}\` (\`${canonicalOffers.toLocaleString("en-US")}\` canonical model offers)`,
    `>`,
    `> **Market Medians (1080p):** \`${fmtUsd(med1080Min)}/min\` subscription · \`${fmtUsd(medApi1080Min)}/min\` direct API · **Peak Same-Model Arbitrage Spread:** \`${topSpread ? `${fmtSpread(topSpread.multiple)} (${topSpread.name} ${formatRes(topSpread.resolution)})` : "—"}\` · **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)`,
  ].join("\n");
}

function buildFlagshipTable(modelsData, cpcData) {
  const modelBySlug = new Map((modelsData.models || []).map((m) => [m.slug, m]));
  const cpcBySlug = new Map((cpcData.models || []).map((m) => [m.slug, m]));

  const lines = [
    "| Model (Specs) | Hosts | Cheapest 1080p Sub | Cheapest 1080p API | 10s Raw / Usable (3×) | 30s Raw / Usable (3×) | 1080p Spread | Live Benchmark |",
    "| :--- | :---: | :--- | :--- | :---: | :---: | :---: | :--- |",
  ];

  for (const slug of FLAGSHIP_SLUGS) {
    const m = modelBySlug.get(slug);
    const c = cpcBySlug.get(slug);
    if (!m || !c) continue;

    const specs = `${formatRes(m.maxResolution)}, ${m.maxDurationSec}s${m.nativeAudio ? ", audio" : ""}`;
    const subCell = c.cheapestRetail
      ? `**${c.cheapestRetail.toolName}** (${fmtPerSec(c.cheapestRetail.usdPerSec)})`
      : "—";
    const apiCell = c.cheapestApi
      ? `**${c.cheapestApi.toolName}** (${fmtPerSec(c.cheapestApi.usdPerSec)})`
      : "—";

    const clip10 = findPrimaryClip(c, 10);
    const clip30 = findPrimaryClip(c, 30);

    const clip10Cell = clip10
      ? `${fmtUsd(clip10.singleTryUsd)} / **${fmtUsd(clip10.usable3TriesUsd)}**`
      : "—";
    const clip30Cell = clip30
      ? `${fmtUsd(clip30.singleTryUsd)} / **${fmtUsd(clip30.usable3TriesUsd)}**`
      : "—";

    lines.push(
      `| [**${m.name}**](${m.canonicalUrl}) (${specs}) | ${m.platformCount} | ${subCell} | ${apiCell} | ${clip10Cell} | ${clip30Cell} | **${fmtSpread(m.arbitrageSpreadMultiple)}** | [Calculator](${c.calculatorUrl}) |`,
    );
  }

  return lines.join("\n");
}

function buildArbitrageTable(modelsData) {
  const top = computeTopArbitrageSpreads(modelsData, 10);
  const lines = [
    "| Model | Resolution | Cheapest Retail Host | Priciest Retail Host | Spread | Audited Offers | Model Page |",
    "| :--- | :---: | :--- | :--- | :---: | :---: | :--- |",
  ];

  for (const row of top) {
    lines.push(
      `| **${row.name}** | \`${formatRes(row.resolution)}\` | **${row.minHost}** (${fmtPerSec(row.minPps)}) | ${row.maxHost} (${fmtPerSec(row.maxPps)}) | **${fmtSpread(row.multiple)}** | ${row.offerCount} | [Inspect](${row.canonicalUrl}) |`,
    );
  }

  return lines.join("\n");
}

function buildMarketMediansTable(cpcData) {
  const mm = cpcData.meta?.marketMedians || {};
  const rows = [
    ["720p Subscription Median", mm.res720p],
    ["1080p Subscription Median", mm.res1080p],
    ["4K Subscription Median", mm.res4k],
  ];

  const lines = [
    "| Tier / Resolution Basis | 5s Raw (1×) | 10s Raw (1×) | 10s Usable (2.5×) | 10s Usable (3× Tries) | 30s Usable (3× Tries) |",
    "| :--- | :---: | :---: | :---: | :---: | :---: |",
  ];

  for (const [label, data] of rows) {
    if (!data) continue;
    lines.push(
      `| **${label}** | ${fmtUsd(data.clip5sRaw)} | ${fmtUsd(data.clip10sRaw)} | ${fmtUsd(data.clip10sUsable2_5x)} | **${fmtUsd(data.clip10sUsable3Tries)}** | **${fmtUsd(data.clip30sUsable3Tries)}** |`,
    );
  }

  if (mm.apiFloor) {
    const af = mm.apiFloor;
    const est30s3x = af.minUsdPerSec ? af.minUsdPerSec * 30 * 3 : null;
    lines.push(
      `| **Direct API Floor** (${af.cheapestHostName}, ${af.apiPlatformCount} API hosts) | ${fmtUsd(af.clip5sRaw)} | ${fmtUsd(af.clip10sRaw)} | ${fmtUsd(af.clip10sUsable2_5x)} | **${fmtUsd(af.clip10sUsable3Tries)}** | **${fmtUsd(est30s3x)}** |`,
    );
  }

  return lines.join("\n");
}

function buildAllModelsTable(modelsData, cpcData) {
  const cpcBySlug = new Map((cpcData.models || []).map((m) => [m.slug, m]));
  const sorted = [...(modelsData.models || [])].sort(
    (a, b) => (b.platformCount || 0) - (a.platformCount || 0) || a.name.localeCompare(b.name),
  );

  const lines = [
    "| Model | Creator | Max Spec | Hosts | Cheapest 1080p Sub | Cheapest 1080p API | 10s Raw / 3× Usable | 1080p Spread |",
    "| :--- | :--- | :---: | :---: | :--- | :--- | :---: | :---: |",
  ];

  for (const m of sorted) {
    const c = cpcBySlug.get(m.slug);
    const clip10 = findPrimaryClip(c, 10);
    const sub = c?.cheapestRetail ? `${c.cheapestRetail.toolName} (${fmtPerSec(c.cheapestRetail.usdPerSec)})` : "—";
    const api = c?.cheapestApi ? `${c.cheapestApi.toolName} (${fmtPerSec(c.cheapestApi.usdPerSec)})` : "—";
    const clip = clip10 ? `${fmtUsd(clip10.singleTryUsd)} / ${fmtUsd(clip10.usable3TriesUsd)}` : "—";

    lines.push(
      `| [${m.name}](${m.canonicalUrl}) | ${m.creatorCompany} | ${formatRes(m.maxResolution)} · ${m.maxDurationSec}s | ${m.platformCount} | ${sub} | ${api} | ${clip} | ${fmtSpread(m.arbitrageSpreadMultiple)} |`,
    );
  }

  return lines.join("\n");
}

function replaceBlock(markdown, blockName, newContent) {
  const startTag = `<!-- SYNC:${blockName}_START -->`;
  const endTag = `<!-- SYNC:${blockName}_END -->`;
  const startIdx = markdown.indexOf(startTag);
  const endIdx = markdown.indexOf(endTag);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Missing sync marker pair for ${blockName} in README.md`);
  }
  const before = markdown.slice(0, startIdx + startTag.length);
  const after = markdown.slice(endIdx);
  return `${before}\n${newContent}\n${after}`;
}

function syncCitationCff(verifiedAt) {
  if (!verifiedAt || !fs.existsSync(CITATION_PATH)) return false;
  const original = fs.readFileSync(CITATION_PATH, "utf8");
  const versionStr = verifiedAt.replace(/-/g, ".");
  let updated = original.replace(/^version:\s*"[^"]*"/m, `version: "${versionStr}"`);
  updated = updated.replace(/^date-released:\s*"[^"]*"/m, `date-released: "${verifiedAt}"`);
  return writeIfChanged(CITATION_PATH, updated);
}

async function main() {
  console.log("Fetching live AIVideoWatch CC BY 4.0 datasets...");
  const [pricingRaw, modelsRaw, cpcRaw, cpcCsvRaw] = await Promise.all([
    fetchEndpoint(ENDPOINTS.pricing),
    fetchEndpoint(ENDPOINTS.models),
    fetchEndpoint(ENDPOINTS.costPerClip),
    fetchEndpoint(ENDPOINTS.costPerClipCsv),
  ]);

  const changedFiles = [];

  const pricingRes = writeJsonIfSemanticChange(ENDPOINTS.pricing.file, pricingRaw);
  if (pricingRes.changed) changedFiles.push("data/pricing.json");

  const modelsRes = writeJsonIfSemanticChange(ENDPOINTS.models.file, modelsRaw);
  if (modelsRes.changed) changedFiles.push("data/models.json");

  const cpcRes = writeJsonIfSemanticChange(ENDPOINTS.costPerClip.file, cpcRaw);
  if (cpcRes.changed) changedFiles.push("data/cost-per-clip.json");

  if (writeIfChanged(ENDPOINTS.costPerClipCsv.file, cpcCsvRaw)) {
    changedFiles.push("data/cost-per-clip.csv");
  }

  const modelsCsv = buildModelsCsv(modelsRes.data, cpcRes.data);
  if (writeIfChanged(path.join(DATA_DIR, "models.csv"), modelsCsv)) {
    changedFiles.push("data/models.csv");
  }

  if (fs.existsSync(README_PATH)) {
    let readme = fs.readFileSync(README_PATH, "utf8");
    readme = replaceBlock(readme, "STATS", buildStatsBlock(pricingRes.data, modelsRes.data, cpcRes.data));
    readme = replaceBlock(readme, "FLAGSHIP_TABLE", buildFlagshipTable(modelsRes.data, cpcRes.data));
    readme = replaceBlock(readme, "ARBITRAGE_TABLE", buildArbitrageTable(modelsRes.data));
    readme = replaceBlock(readme, "MARKET_MEDIANS", buildMarketMediansTable(cpcRes.data));
    readme = replaceBlock(readme, "ALL_MODELS_TABLE", buildAllModelsTable(modelsRes.data, cpcRes.data));
    if (writeIfChanged(README_PATH, readme)) {
      changedFiles.push("README.md");
    }
  }

  const verifiedAt = pricingRes.data.meta?.lastVerifiedAt || cpcRes.data.meta?.verifiedAt;
  if (syncCitationCff(verifiedAt)) {
    changedFiles.push("CITATION.cff");
  }

  const summary = {
    verifiedAt,
    platforms: pricingRes.data.meta?.toolCount,
    activePlatforms: pricingRes.data.meta?.activeToolCount,
    models: modelsRes.data.meta?.modelCount,
    plans: pricingRes.data.meta?.planCount,
    verifiedRates: cpcRes.data.meta?.counts?.verifiedRates,
    changedFiles,
  };

  console.log("Sync complete:", JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error("Sync failed:", err);
  process.exit(1);
});
