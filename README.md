# n8n-nodes-apivault-youtube-channel-analyzer

An [n8n](https://n8n.io) community node for **YouTube Channel Analyzer — Earnings & Growth**, powered by the [`apivault_labs/youtube-channel-stats` Apify Actor](https://apify.com/apivault_labs/youtube-channel-stats).

Analyze YouTube channels in bulk by handle, URL, ID, or video. Get subscribers, views, estimated earnings, growth, audience signals, recent videos, competitors, and forecasts. No login or cookies. Pay per result: $1/1K on paid plans. Export JSON, CSV, Excel, API, or webhook.

The node is a thin connector: collection, analysis, retries and billing run in the hosted Actor. It contains no private scraper implementation or embedded credentials.

## Installation

1. Open **Settings → Community Nodes** in your n8n instance.
2. Select **Install**.
3. Enter `n8n-nodes-apivault-youtube-channel-analyzer` and confirm.

## Credentials

Create an **Apify API** credential in n8n and paste your personal token from [Apify Console → Integrations](https://console.apify.com/account/integrations). The token is sent to Apify as a bearer credential and is never bundled with this package.

## Usage

Add **YouTube Channel Analyzer — Earnings & Growth** to a workflow, fill the public Actor inputs below, and execute the node. Every Dataset result becomes one n8n item, so it can flow into Sheets, databases, CRMs, alerts or your own code. The node respects n8n's **Continue On Fail** behavior.

| Input | Type | Description |
|---|---|---|
| `targets` | `array` | Channel @handles, channel URLs, channel IDs, or video URLs. A video URL is resolved to its channel automatically. Exact duplicate inputs are removed. |
| `historyDays` | `string` | How many days of day-by-day views / subscribers / revenue history to include per channel. '0' = summary only (no daily breakdown). |
| `fastMode` | `boolean` | Skip daily history, monetization/language probe, audience estimate, recent videos, similar channels and forecast. Returns core stats + revenue averages only. Use for large bulk run |
| `maxConcurrency` | `integer` | Number of channels processed concurrently. Keep the default for most runs and reduce it if a large full-analysis run approaches its resource limit. |
| `proxyConfiguration` | `object` | Use Apify Proxy to improve network resilience and throughput for large bulk runs. Datacenter proxy is sufficient for this Actor. |

## Pricing

The package is free. Actor runs are billed by Apify using the pricing shown on the [Actor page](https://apify.com/apivault_labs/youtube-channel-stats); platform usage may also apply.

## Resources

- [Actor and live input schema](https://apify.com/apivault_labs/youtube-channel-stats)
- [Source repository](https://github.com/apivault-labs/n8n-nodes-apivault-youtube-channel-analyzer)
- [n8n community-node documentation](https://docs.n8n.io/integrations/community-nodes/)

## License

MIT. The hosted Actor is a separate paid service governed by Apify terms.

<!-- apivault-integrations:start -->
## Hosted Actor and integrations

- [Run YouTube Channel Analyzer — No Login, Bulk API on Apify](https://apify.com/apivault_labs/youtube-channel-stats).
- [Current pricing and usage terms](https://apify.com/apivault_labs/youtube-channel-stats/pricing).
- [n8n community package: n8n-nodes-apivault-youtube-channel-analyzer](https://www.npmjs.com/package/n8n-nodes-apivault-youtube-channel-analyzer).
- [Python client](https://github.com/apivault-labs/apivault-labs/tree/main/python-clients/apivault-youtube-channel-stats).
- [Python client](https://github.com/apivault-labs/youtube-channel-analyzer-python).
- [n8n source and usage](https://github.com/apivault-labs/apivault-labs/tree/main/community-nodes/n8n-nodes-apivault-youtube-channel-analyzer).

An Apify account and API token are required. Hosted Actor/platform charges apply. npm publication is not n8n verification or confirmation of n8n Cloud availability.
<!-- apivault-integrations:end -->
