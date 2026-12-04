import type { CreatorStats } from '$lib/domain/profile.types';

export type StatKey = keyof CreatorStats;

export interface CachedCreatorStats extends CreatorStats {
	readonly lastUpdated: number;
	readonly fresh: boolean;
}

export interface IHttpClient {
	get(url: string, headers?: Record<string, string>, timeoutMs?: number): Promise<Response>;
}

/**
 * Open/Closed & Interface Segregation:
 * Each upstream stats source implements this minimal provider contract.
 */
export interface IStatsProvider {
	readonly key: StatKey;
	readonly label: string;
	fetchStat(): Promise<string | null>;
}

/**
 * Dependency Inversion:
 * Cache storage abstraction supporting TTL evaluation and atomic updates.
 */
export interface IStatsCacheStore {
	snapshot(): CachedCreatorStats;
	isExpired(now?: number): boolean;
	commit(
		updates: Partial<Record<StatKey, string>>,
		ttlMs: number,
		markFresh: boolean
	): CachedCreatorStats;
}
