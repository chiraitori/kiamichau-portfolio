import type { CachedCreatorStats, IStatsCacheStore, IStatsProvider, StatKey } from './stats.types';

export interface StatsCachePolicy {
	readonly successTtlMs: number;
	readonly retryTtlMs: number;
}

/**
 * Dependency Inversion & Open/Closed Principle:
 * Orchestrates arbitrary IStatsProvider instances with request deduplication,
 * parallel upstream fetching, smart TTL commit, and bounded SSR wait time.
 */
export class CreatorStatsService {
	private readonly providers: readonly IStatsProvider[];
	private readonly cache: IStatsCacheStore;
	private readonly policy: StatsCachePolicy;
	private inFlightRefresh: Promise<CachedCreatorStats> | null = null;

	constructor(
		providers: readonly IStatsProvider[],
		cache: IStatsCacheStore,
		policy: StatsCachePolicy = {
			successTtlMs: 30 * 60 * 1000,
			retryTtlMs: 2 * 60 * 1000
		}
	) {
		this.providers = providers;
		this.cache = cache;
		this.policy = policy;
	}

	private async refreshAll(): Promise<CachedCreatorStats> {
		const results = await Promise.allSettled(
			this.providers.map(async (provider) => ({
				key: provider.key,
				label: provider.label,
				value: await provider.fetchStat()
			}))
		);

		const updates: Partial<Record<StatKey, string>> = {};
		let anySucceeded = false;

		results.forEach((result, index) => {
			const provider = this.providers[index];
			if (result.status === 'fulfilled' && result.value.value) {
				updates[result.value.key] = result.value.value;
				anySucceeded = true;
			} else if (result.status === 'rejected') {
				console.warn(`Failed to fetch live ${provider.label} stats:`, result.reason);
			}
		});

		const ttl = anySucceeded ? this.policy.successTtlMs : this.policy.retryTtlMs;
		return this.cache.commit(updates, ttl, anySucceeded);
	}

	async getStats(options?: { maxWaitMs?: number }): Promise<CachedCreatorStats> {
		if (!this.cache.isExpired()) {
			return this.cache.snapshot();
		}

		if (!this.inFlightRefresh) {
			this.inFlightRefresh = this.refreshAll().finally(() => {
				this.inFlightRefresh = null;
			});
		}

		const maxWaitMs = options?.maxWaitMs;
		if (typeof maxWaitMs === 'number' && maxWaitMs > 0) {
			let timerId: ReturnType<typeof setTimeout> | undefined;
			try {
				return await Promise.race([
					this.inFlightRefresh,
					new Promise<CachedCreatorStats>((resolve) => {
						timerId = setTimeout(() => resolve(this.cache.snapshot()), maxWaitMs);
					})
				]);
			} finally {
				if (timerId !== undefined) clearTimeout(timerId);
			}
		}

		return this.inFlightRefresh;
	}
}
