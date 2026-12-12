#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "..", "data");
const REMOTE_MCP_URL = "https://aivideowatch.com/api/mcp";

const SERVER_INFO = {
  name: "aivideowatch-pricing-mcp",
  title: "AIVideoWatch AI Video Pricing & Cost-Per-Clip MCP",
  description:
    "Compare AI video prices by model, platform, plan, duration and resolution. Estimate clip costs with retries.",
  version: "1.0.1",
};

const MCP_TOOLS = [
  {
    name: "cheapest_video_model",
    description:
      "Find the cheapest verified subscription and direct pay-per-second API hosts, arbitrage spread, and top offers for any canonical AI video model (e.g. Seedance 2.5, Kling 4.0, Wan 3.0, Google Veo 3.1, Magi-2, Runway Gen-4.5).",
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        model: {
          type: "string",
          description:
            "Model name or slug, e.g. 'seedance-2-5', 'kling-4-0', 'wan-3-0', 'veo-3-1', 'magi-2', 'runway-gen-4-5'.",
        },
        resolution: {
          type: "string",
          description: "Optional resolution filter such as '1080p', '720p', '480p', or '4k'.",
        },
      },
      required: ["model"],
    },
  },
  {
    name: "calculate_cost_per_clip",
    description:
      "Calculate raw single-try (1x) and retry-adjusted usable cost per clip (2.5x typical production, 3x conservative, or custom tries) for any AI video model using verified AIVideoWatch rates.",
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        model: {
          type: "string",
          description: "Model name or slug, e.g. 'seedance-2-5', 'kling-4-0', 'wan-3-0', 'magi-2'.",
        },
        duration_sec: {
          type: "number",
          description: "Clip duration in seconds (default 10; supports 5, 10, 30, 60, etc.).",
          default: 10,
        },
        tries: {
          type: "number",
          description:
            "Total generation attempts per usable keeper clip (default 3.0; 1.0 = raw single try, 2.5 = realistic T2V).",
          default: 3,
        },
      },
      required: ["model"],
    },
  },
  {
    name: "compare_video_models",
    description:
      "Head-to-head pricing, clip cost, max duration, resolution, and host-coverage comparison of two canonical AI video models (e.g. Kling 4.0 vs Seedance 2.5).",
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        model_a: {
          type: "string",
          description: "First model name or slug (e.g. 'kling-4-0').",
        },
        model_b: {
          type: "string",
          description: "Second model name or slug (e.g. 'seedance-2-5').",
        },
        duration_sec: {
          type: "number",
          description: "Clip duration in seconds for cost comparison (default 10).",
          default: 10,
        },
      },
      required: ["model_a", "model_b"],
    },
  },
  {
    name: "list_top_video_platforms",
    description:
      "List audited AI video platforms ranked by Value Score (same-model relative price efficiency) or lowest paid entry tier, including commercial rights and credit rollover policies.",
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        limit: {
          type: "number",
          description: "Number of active platforms to return. Defaults to 10.",
          default: 10,
        },
        sort_by: {
          type: "string",
          enum: ["value_score", "entry_price"],
          description: "Ranking order: 'value_score' (default) or 'entry_price'.",
          default: "value_score",
        },
      },
    },
  },
];

let cachedDataset = null;
function loadBundledDataset() {
  if (cachedDataset) return cachedDataset;
  const cpc = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "cost-per-clip.json"), "utf8"));
  const pricing = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "pricing.json"), "utf8"));
  cachedDataset = { cpc, pricing };
  return cachedDataset;
}

function findModelLocal(models, query) {
  const q = String(query || "").trim().toLowerCase();
  const norm = q.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return (
    models.find((m) => m.slug === q || m.slug === norm) ||
    models.find((m) => m.name.toLowerCase() === q) ||
    models.find((m) => m.slug.includes(norm) || m.name.toLowerCase().includes(q)) ||
    null
  );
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

function executeLocalFallback(name, args = {}) {
  const { cpc, pricing } = loadBundledDataset();
  const models = cpc.models || [];
  const full = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "models.json"), "utf8")).models;
  const resolution = args.resolution || null;
  function snapshot(model,seconds=10,size=resolution){
    if(!model)return null;
    const rates=bundledRate(full.find(m=>m.slug===model.slug),seconds,size);
    const pack=x=>x?{toolSlug:x.rate.toolSlug,toolName:x.rate.toolName,tier:x.rate.headlineTier,resolution:x.rate.resolution,usdPerSec:x.usd/seconds,clip10sRawUsd:seconds===10?+x.usd.toFixed(2):null,clip10sUsable3TriesUsd:seconds===10?+(x.usd*3).toFixed(2):null}:null;
    return {...model,durationSec:seconds,rawClipUsd:rates.length?+rates[0].usd.toFixed(2):null,cheapestRetail:pack(rates.find(x=>!x.api)),cheapestApi:pack(rates.find(x=>x.api))};
  }
  if (name === "cheapest_video_model") {
    const m = snapshot(findModelLocal(models,args.model));
    if (!m) return { error: `Model '${args.model}' not found.` };
    return {
      source: "AIVideoWatch.com (CC BY 4.0)",
      canonicalUrl: `https://aivideowatch.com/models/${m.slug}`,
      model: m.name,
      slug: m.slug,
      cheapestRetail: m.cheapestRetail,
      cheapestApi: m.cheapestApi,
      arbitrageSpreadMultiple: m.arbitrageSpreadMultiple,
    };
  }
  if (name === "calculate_cost_per_clip") {
    const m = findModelLocal(models, args.model);
    if (!m) return { error: `Model '${args.model}' not found.` };
    const sec = Number(args.duration_sec ?? 10);
    const tries = Number(args.tries ?? 3);
    if (!(tries >= 1 && tries <= 20)) return {error:"Use 1 to 20 attempts."};
    const winner = bundledRate(full.find(v=>v.slug===m.slug),sec,resolution)[0];
    if (!winner) return {error:"No eligible price for that duration and resolution."};
    const pps = winner.usd/sec;
    return {
      source: "AIVideoWatch.com (CC BY 4.0)",
      model: m.name,
      durationSec: sec,
      resolution: winner.rate.resolution, host: winner.rate.toolName,
      tries,
      rawSingleTryUsd: +(pps * sec).toFixed(3),
      usable2_5xUsd: +(pps * sec * 2.5).toFixed(3),
      usableCustomUsd: +(pps * sec * tries).toFixed(3),
      calculatorUrl: "https://aivideowatch.com/cost-per-clip-calculator",
    };
  }
  if (name === "compare_video_models") {
    const a = snapshot(findModelLocal(models,args.model_a),Number(args.duration_sec??10),resolution||"1080p");
    const b = snapshot(findModelLocal(models,args.model_b),Number(args.duration_sec??10),resolution||"1080p");
    return {
      source: "AIVideoWatch.com (CC BY 4.0)",
      modelA: a || { error: `Model '${args.model_a}' not found.` },
      modelB: b || { error: `Model '${args.model_b}' not found.` },
    };
  }
  if (name === "list_top_video_platforms") {
    const limit = Math.max(1, Math.min(pricing.tools.length, Number(args.limit) || 10));
    const tools = (pricing.tools || []).filter(t=>t.status==="active");
    if (args.sort_by === "entry_price") {
      tools.sort((x, y) => (x.entryPaidMonthlyUsd ?? 9999) - (y.entryPaidMonthlyUsd ?? 9999));
    } else {
      tools.sort((x, y) => (y.valueScore ?? 0) - (x.valueScore ?? 0));
    }
    return {
      source: "AIVideoWatch.com (CC BY 4.0)",
      platforms: tools.slice(0, limit).map((t) => ({
        name: t.name,
        slug: t.slug,
        valueScore: t.valueScore,
        entryPaidMonthlyUsd: t.entryPaidMonthlyUsd,
        url: `https://aivideowatch.com/tools/${t.slug}`,
      })),
    };
  }
  return { error: `Unknown tool '${name}'` };
}

async function handleRpc(msg) {
  const { id, method, params } = msg;
  if (method === "notifications/initialized" || method?.startsWith("notifications/")) {
    return null;
  }
  if (method === "initialize") {
    const requested = params?.protocolVersion || "2024-11-05";
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: requested,
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
      },
    };
  }
  if (method === "ping") {
    return { jsonrpc: "2.0", id, result: {} };
  }
  if (method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: MCP_TOOLS } };
  }
  if (method === "resources/list") {
    return { jsonrpc: "2.0", id, result: { resources: [] } };
  }
  if (method === "resources/templates/list") {
    return { jsonrpc: "2.0", id, result: { resourceTemplates: [] } };
  }
  if (method === "prompts/list") {
    return { jsonrpc: "2.0", id, result: { prompts: [] } };
  }
  if (method === "tools/call") {
    try {
      const res = await fetch(REMOTE_MCP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(msg),
        signal: AbortSignal.timeout(3500),
      });
      if (res.ok) {
        const json = await res.json();
        if (json?.result) return json;
      }
    } catch {
      // Offline / sandboxed environment fallback -> serve from bundled CC BY 4.0 snapshot
    }
    const payload = executeLocalFallback(params?.name, params?.arguments || {});
    return {
      jsonrpc: "2.0",
      id,
      result: {
        content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
        isError: Boolean(payload?.error),
      },
    };
  }
  return {
    jsonrpc: "2.0",
    id: id ?? null,
    error: { code: -32601, message: `Method not found: ${method}` },
  };
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
for await (const rawLine of rl) {
  const line = rawLine.trim();
  if (!line) continue;
  let parsed;
  try {
    parsed = JSON.parse(line);
  } catch {
    continue;
  }
  const reply = await handleRpc(parsed);
  if (reply) {
    process.stdout.write(JSON.stringify(reply) + "\n");
  }
}
