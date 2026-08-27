import type {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IHttpRequestMethods,
	IRequestOptions,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

const ACTOR_ID = 'apivault_labs~youtube-channel-stats';

export class YouTubeChannelAnalyzer implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'YouTube Channel Analyzer — Earnings & Growth',
		name: 'youtubeChannelAnalyzer',
		icon: 'file:youtubechannelanalyzer.svg',
		group: ['transform'],
		version: 1,
		description: 'Analyze YouTube channels in bulk by handle, URL, ID, or video. Get subscribers, views, estimated earnings, growth, audience signals, recent videos, competitors, and forecasts. No login or cookies. Pay per result: $1/1K on paid plans. Export JSON, CSV, Excel, API, or webhook.',
		defaults: { name: 'YouTube Channel Analyzer — Earnings & Growth' },
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [{ name: 'apifyApi', required: true }],
		properties: [
   {
      "displayName": "Channels or videos",
      "name": "targets",
      "description": "Channel @handles, channel URLs, channel IDs, or video URLs. A video URL is resolved to its channel automatically. Exact duplicate inputs are removed. (comma or new-line separated)",
      "type": "string",
      "default": ""
   },
   {
      "displayName": "Daily history depth",
      "name": "historyDays",
      "description": "How many days of day-by-day views / subscribers / revenue history to include per channel. '0' = summary only (no daily breakdown).",
      "type": "options",
      "options": [
         {
            "name": "No daily history",
            "value": "0"
         },
         {
            "name": "7 days",
            "value": "7"
         },
         {
            "name": "14 days",
            "value": "14"
         },
         {
            "name": "28 days",
            "value": "28"
         },
         {
            "name": "90 days",
            "value": "90"
         },
         {
            "name": "365 days",
            "value": "365"
         }
      ],
      "default": "28"
   },
   {
      "displayName": "Fast mode (core stats only)",
      "name": "fastMode",
      "description": "Skip daily history, monetization/language probe, audience estimate, recent videos, similar channels and forecast. Returns core stats + revenue averages only. Use for large bulk runs (100+ channels).",
      "type": "boolean",
      "default": false
   },
   {
      "displayName": "Max parallel lookups",
      "name": "maxConcurrency",
      "description": "Number of channels processed concurrently. Keep the default for most runs and reduce it if a large full-analysis run approaches its resource limit.",
      "type": "number",
      "default": 10,
      "typeOptions": {
         "minValue": 1,
         "maxValue": 50
      }
   },
   {
      "displayName": "Proxy configuration (recommended for bulk)",
      "name": "proxyConfiguration",
      "description": "Use Apify Proxy to improve network resilience and throughput for large bulk runs. Datacenter proxy is sufficient for this Actor.",
      "type": "json",
      "default": "{}"
   }
],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];
		for (let i = 0; i < items.length; i++) {
			try {
				const body: Record<string, unknown> = {};
				{ const _v = this.getNodeParameter("targets", i, '') as string; const _a = _v.split(/[,\n]/).map(s=>s.trim()).filter(s=>s.length>0); if (_a.length) body["targets"] = _a; }
				body["historyDays"] = this.getNodeParameter("historyDays", i);
				body["fastMode"] = this.getNodeParameter("fastMode", i);
				body["maxConcurrency"] = this.getNodeParameter("maxConcurrency", i);
				{ const _r = this.getNodeParameter("proxyConfiguration", i, '') as string|object; if (_r) { try { body["proxyConfiguration"] = typeof _r === 'string' ? JSON.parse(_r) : _r; } catch { throw new NodeOperationError(this.getNode(), "proxyConfiguration" + ' must be valid JSON', { itemIndex: i }); } } }
				const options: IRequestOptions = {
					method: 'POST' as IHttpRequestMethods,
					url: `https://api.apify.com/v2/acts/${ACTOR_ID}/run-sync-get-dataset-items`,
					body,
					json: true,
				};
				const response = await this.helpers.requestWithAuthentication.call(this, 'apifyApi', options);
				const results = Array.isArray(response) ? response : [response];
				for (const result of results) returnData.push({ json: result, pairedItem: { item: i } });
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({ json: { error: (error as Error).message }, pairedItem: { item: i } });
					continue;
				}
				throw new NodeOperationError(this.getNode(), error as Error, { itemIndex: i });
			}
		}
		return [returnData];
	}
}
