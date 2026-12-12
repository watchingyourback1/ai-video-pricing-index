# AIVideoWatch pricing data and MCP documentation

Start with the [cost per clip calculator](https://aivideowatch.com/cost-per-clip-calculator). Pick a model, resolution and duration to compare US prices for a single generation. The [API pricing table](https://aivideowatch.com/api-pricing) focuses on pay-as-you-go providers.

Use **Overall** on the comparison page to see individual subscriptions and APIs together. See [HappyWan](https://aivideowatch.com/models/happywan), [Seedance 2.5](https://aivideowatch.com/models/seedance-2-5) or [HappyWan vs. Seedance 2.5](https://aivideowatch.com/compare/happywan-vs-seedance-2-5).

## How to read a quote

- **Subscription prices** estimate the share of a plan's cost used by one render, assuming you spend all the included credits. Check the plan name, billing term and renewal price before buying. Using fewer credits raises your effective cost.
- **API prices** apply to the selected provider and output settings. A five-second quote can have a different rate per second from a ten-second quote.
- **Supported durations** matter. A missing clip price means no eligible quote is available for those settings. A normalized per-minute figure does not guarantee a sixty-second render.
- **Retry estimates** are budget scenarios. The cost of a usable result depends on how many attempts you make. See the [retry methodology](https://aivideowatch.com/guides/ai-video-retry-tax-real-cost-per-minute).

## Public data feeds

The [AIVideoWatch datasets](https://aivideowatch.com/datasets) are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit [AIVideoWatch Research](https://aivideowatch.com) and include the date and settings when citing prices.

| What you need | Public feed |
| --- | --- |
| Provider plans, included credits and billing terms | [Pricing JSON](https://aivideowatch.com/api/v1/pricing.json) |
| Model offers, source links and verification dates | [Models JSON](https://aivideowatch.com/api/v1/models.json) |
| Supported render prices and retry estimates | [Cost per clip JSON](https://aivideowatch.com/api/v1/cost-per-clip.json) or [CSV](https://aivideowatch.com/api/v1/cost-per-clip.csv) |
| Request and response formats | [API reference](https://aivideowatch.com/api-docs) and [OpenAPI specification](https://aivideowatch.com/api/v1/openapi.json) |
| Guide for AI assistants | [llms.txt](https://aivideowatch.com/llms.txt) |

Check each offer's `priceEvidence` and `lastVerifiedAt` fields in the models feed. The feed's `generatedAt` timestamp tells you when the export was created. Individual observations may be older.

## Connect an MCP client

The public server supports read-only pricing queries without an API key. For clients that accept a remote MCP URL, use Streamable HTTP with this configuration.

```json
{
  "mcpServers": {
    "aivideowatch": {
      "url": "https://aivideowatch.com/api/mcp"
    }
  }
}
```

For clients that require a local stdio process, use the [Node.js package](https://www.npmjs.com/package/aivideowatch).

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

| Tool | Use it to |
| --- | --- |
| `cheapest_video_model` | Find low-cost subscription and API offers for one model |
| `calculate_cost_per_clip` | Estimate a generation at the requested duration and resolution |
| `compare_video_models` | Compare two models with the same output settings |
| `list_top_video_platforms` | Explore platforms and entry plans |

See the [official MCP Registry entry](https://registry.modelcontextprotocol.io/v0.1/servers/com.aivideowatch%2Fpricing-mcp/versions/latest), [Glama connector](https://glama.ai/mcp/connectors/com.aivideowatch/pricing-mcp) and [Python package](https://pypi.org/project/aivideowatch/).

## Research and archived data

For current prices use the live feeds above. For reproducible research, cite a dated version and its DOI.

- [Latest Zenodo dataset](https://doi.org/10.5281/zenodo.24715193)
- [December 12, 2026 dataset, version 1.2.0](https://doi.org/10.5281/zenodo.25114523)
- [Zenodo technical note](https://doi.org/10.5281/zenodo.24724427)
- [Figshare dataset archive](https://doi.org/10.6084/m9.figshare.35171947)
- [AI video pricing report](https://aivideowatch.com/guides/2026-ai-video-pricing-report)
- [AI video API comparison](https://aivideowatch.com/best/cheapest-ai-video-api)
- [Budgeting for one minute of video](https://aivideowatch.com/guides/how-much-does-a-1-minute-ai-video-cost)
- [Kling 4.0 vs. Seedance 2.5](https://aivideowatch.com/compare/kling-4-0-vs-seedance-2-5)
- [Aggregator markup audit](https://aivideowatch.com/guides/multi-model-aggregator-markup-audit)
