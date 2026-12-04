import { CountFormatter } from './count-formatter';
import type { IHttpClient, IStatsProvider } from './stats.types';

export class YouTubeStatsProvider implements IStatsProvider {
	readonly key = 'youtubeSubs' as const;
	readonly label = 'YouTube';
	private readonly channelUrl: string;
	private readonly http: IHttpClient;

	constructor(channelUrl: string, http: IHttpClient) {
		this.channelUrl = channelUrl;
		this.http = http;
	}

	async fetchStat(): Promise<string | null> {
		const res = await this.http.get(this.channelUrl, {
			'Accept-Language': 'en-US,en;q=0.9'
		});
		if (!res.ok) return null;

		const html = await res.text();
		const match =
			html.match(/"content":"([0-9]+(?:\.[0-9]+)?[KkMm]?)\s*subscribers"/i) ||
			html.match(/([0-9]+(?:\.[0-9]+)?[KkMm]?)\s*subscribers/i);

		return match?.[1] ? match[1].toUpperCase() : null;
	}
}

export class TikTokStatsProvider implements IStatsProvider {
	readonly key = 'tiktokFollowers' as const;
	readonly label = 'TikTok';
	private readonly apiUrl: string;
	private readonly http: IHttpClient;
	private readonly formatter: CountFormatter;

	constructor(apiUrl: string, http: IHttpClient, formatter = new CountFormatter()) {
		this.apiUrl = apiUrl;
		this.http = http;
		this.formatter = formatter;
	}

	async fetchStat(): Promise<string | null> {
		const res = await this.http.get(this.apiUrl);
		if (!res.ok) return null;

		const data = (await res.json()) as {
			success?: boolean;
			stats?: { followers?: number };
		};

		if (data.success && typeof data.stats?.followers === 'number' && data.stats.followers > 0) {
			return this.formatter.formatCompact(data.stats.followers);
		}

		return null;
	}
}
