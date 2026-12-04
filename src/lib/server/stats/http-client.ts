import type { IHttpClient } from './stats.types';

const DEFAULT_USER_AGENT =
	'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

export class FetchHttpClient implements IHttpClient {
	private readonly defaultTimeoutMs: number;

	constructor(defaultTimeoutMs = 3500) {
		this.defaultTimeoutMs = defaultTimeoutMs;
	}

	get(
		url: string,
		headers: Record<string, string> = {},
		timeoutMs = this.defaultTimeoutMs
	): Promise<Response> {
		return fetch(url, {
			signal: AbortSignal.timeout(timeoutMs),
			headers: {
				'User-Agent': DEFAULT_USER_AGENT,
				...headers
			}
		});
	}
}
