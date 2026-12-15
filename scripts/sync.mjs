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

function findPrimaryClip(m,s) { return m?.clipExamples?.find(e => e.durationSec === s && e.resolution === "1080p") ?? null; }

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
      c?.calculatorUrl ?? "",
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

function bundledRate(m,sec,resolution){
 const display=[];
 if(!m||m.mediaType!=="video"||!Number.isInteger(sec)||sec<1||(m.maxDurationSec&&sec>m.maxDurationSec))return display;
 for(const api of [false,true])for(const r of api?m.apiOffers:m.retailOffers){
  if(resolution&&r.resolution?.toLowerCase()!==String(resolution).toLowerCase())continue;
  const info=r.priceEvidence||{};
  let usd;
  if(api)usd=(info.durationRates?.[sec]??r.costPerSecondUsd)*sec;
  else{
   const debit=info.quotes?info.quotes[sec]:info.clips?({5:info.clips.five,10:info.clips.ten})[sec]:r.creditsPerSecond*sec;
   if((info.quotes||info.clips)&&!debit)continue;
   if(r.monthlyCredits!=null&&debit>r.monthlyCredits+1e-8)continue;
   usd=info.quotes||info.clips?debit*r.monthlyPriceUsd/r.monthlyCredits:r.pricePerSecondUsd*sec;
  }
  if(usd>0&&Number.isFinite(usd))display.push({api,rate:r,usd});
 }
 return display.sort((a,b)=>a.usd-b.usd);
}

function reportTables(pricing,models,clip){
 const esc=s=>String(s??"—").replaceAll("|","\\|");
 const money=n=>Number.isFinite(n)?"$"+n.toFixed(2):"—";
 const per=n=>Number.isFinite(n)?"$"+n.toFixed(4)+"/s":"—";
 const link=m=>"["+esc(m.name)+"](https://aivideowatch.com/models/"+m.slug+")";
 const index=new Map(clip.models.map(c=>[c.slug,c]));
 const render=(c,seconds)=>c?.clipExamples.find(e=>e.durationSec===seconds&&e.resolution==="1080p");
 const fee=r=>r?esc(r.toolName)+" ("+money(r.clip10sRawUsd)+")":"—";
 const n=models.models.reduce((a,m)=>a+m.retailOffers.length+m.apiOffers.length,0);
 const totals="Snapshot "+(pricing.meta.generatedAt||pricing.meta.lastVerifiedAt).slice(0,10)+" UTC. "+pricing.tools.length+" platforms, "+pricing.meta.planCount+" plans, "+models.models.length+" models and "+n.toLocaleString("en-US")+" canonical offers. Check the date and evidence on each rate.";
 const header=["| Model | Hosts | 10s subscription | 10s API | 10s best / 3 tries | 30s best / 3 tries |","| --- | ---: | --- | --- | ---: | ---: |"];
 const pair=e=>e?money(e.singleTryUsd)+" / "+money(e.usable3TriesUsd):"—";
 const line=m=>{
  const c=index.get(m.slug);
  return "| "+[link(m),m.platformCount,fee(c?.cheapestRetail),fee(c?.cheapestApi),pair(render(c,10)),pair(render(c,30))].join(" | ")+" |";
 };
 const videos=models.models.filter(m=>m.mediaType==="video");
 const all=[...header,...videos.map(line)].join("\n");
 const featured=[...header,...videos.filter(m=>["happywan","kling-4-5-preview","seedance-2-5","wan-3-0","kling-4-0","magi-2","runway-gen-4-5"].includes(m.slug)).map(line)].join("\n");
 const spreads=[];
 for(const model of videos){
  const rows=bundledRate(model,10,"1080p").filter(x=>!x.api);
  const hosts=new Map();
  for(const x of rows)if(!hosts.has(x.rate.toolSlug))hosts.set(x.rate.toolSlug,x);
  const prices=[...hosts.values()];
  if(prices.length<2)continue;
  const lo=prices[0],hi=prices.at(-1);
  const label=x=>money(x.usd)+" on "+esc(x.rate.toolName);
  spreads.push({factor:hi.usd/lo.usd,row:[link(model),label(lo),label(hi),(hi.usd/lo.usd).toFixed(2)+"×"]});
 }
 const spread=["| Model | Lowest subscription | Highest platform minimum | Ratio |","| --- | ---: | ---: | ---: |",...spreads.sort((a,b)=>b.factor-a.factor).slice(0,10).map(s=>"| "+s.row.join(" | ")+" |")].join("\n");
 const med=clip.meta.marketMedians;
 const market=["| Subscription median | 5s | 10s | 10s, three attempts | 30s, three attempts |","| --- | ---: | ---: | ---: | ---: |"];
 for(const [label,field] of [["720p","res720p"],["1080p","res1080p"],["4K","res4k"]]){
  const band=med[field];
  if(band)market.push("| "+[label,money(band.clip5sRaw),money(band.clip10sRaw),money(band.clip10sUsable3Tries),money(band.clip30sUsable3Tries)].join(" | ")+" |");
 }
 return {STATS:totals,FLAGSHIP_TABLE:featured,ARBITRAGE_TABLE:spread,MARKET_MEDIANS:market.join("\n"),ALL_MODELS_TABLE:all};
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
    const blocks = reportTables(pricingRes.data, modelsRes.data, cpcRes.data);
    for (const [key,content] of Object.entries(blocks)) readme = replaceBlock(readme,key,content);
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
