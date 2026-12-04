import { profileModel } from '$lib/data';
import { CountFormatter } from './stats/count-formatter';
import { FetchHttpClient } from './stats/http-client';
import { TikTokStatsProvider, YouTubeStatsProvider } from './stats/providers';
import { InMemoryStatsCache } from './stats/stats-cache';
import { CreatorStatsService } from './stats/stats.service';
import type { CachedCreatorStats } from './stats/stats.types';

export type { CachedCreatorStats } from './stats/stats.types';

/**
 * Server Composition Root (DIP):
 * Instantiates HTTP client, providers, cache, and service singleton.
 */
const httpClient = new FetchHttpClient(3500);
const statsCache = new InMemoryStatsCache(profileModel.defaultStats);

export const creatorStatsService = new CreatorStatsService(
	[
		new YouTubeStatsProvider('https://www.youtube.com/@KiamiChau', httpClient),
		new TikTokStatsProvider(
			'https://tiktok-api.tokcounter.com/user/data/kiami.chau',
			httpClient,
			new CountFormatter()
		)
	],
	statsCache
);

export function getCreatorStats(options?: { maxWaitMs?: number }): Promise<CachedCreatorStats> {
	return creatorStatsService.getStats(options);
}
