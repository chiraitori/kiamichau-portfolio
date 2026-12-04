import type { CreatorStats } from '$lib/domain/profile.types';
import type { CachedCreatorStats, IStatsCacheStore, StatKey } from './stats.types';

/**
 * Single Responsibility:
 * Encapsulates cached stats snapshot and expiration tracking.
 */
export class InMemoryStatsCache implements IStatsCacheStore {
	private current: CachedCreatorStats;
	private expiresAt = 0;

	constructor(initialStats: CreatorStats) {
		this.current = {
			youtubeSubs: initialStats.youtubeSubs,
			tiktokFollowers: initialStats.tiktokFollowers,
			lastUpdated: 0,
			fresh: false
		};
	}

	snapshot(): CachedCreatorStats {
		return { ...this.current };
	}

	isExpired(now = Date.now()): boolean {
		return now >= this.expiresAt;
	}

	commit(
		updates: Partial<Record<StatKey, string>>,
		ttlMs: number,
		markFresh: boolean
	): CachedCreatorStats {
		const now = Date.now();
		this.expiresAt = now + ttlMs;
		this.current = {
			youtubeSubs: updates.youtubeSubs ?? this.current.youtubeSubs,
			tiktokFollowers: updates.tiktokFollowers ?? this.current.tiktokFollowers,
			lastUpdated: markFresh ? now : this.current.lastUpdated,
			fresh: markFresh || this.current.fresh
		};
		return this.snapshot();
	}
}
