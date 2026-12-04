import { SvelteURLSearchParams } from 'svelte/reactivity';
import type { IMediaQueryMonitor } from '$lib/core/media-query';
import type { IKeyValueStorage } from '$lib/core/storage';
import { SeasonCalendar } from '$lib/domain/season-calendar';
import {
	isSeasonId,
	SEASON_OPTIONS,
	type ActiveSeasonId,
	type SeasonId,
	type SeasonOption
} from '$lib/domain/season.types';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const PAUSED_STORAGE_KEY = 'kiami_season_paused';
const DEV_OVERRIDE_KEY = 'kiami_dev_season_override';

/**
 * Single Responsibility + Dependency Inversion:
 * - Production: auto-detects real holiday season via SeasonCalendar (`@dqcai/vn-lunar`)
 *   or temporary `?season=` URL preview, plus user pause/resume preference.
 * - Development: allows switching all 4 modes freely via `setSeason()` without affecting production.
 */
export class SeasonController {
	private readonly storage: IKeyValueStorage;
	private readonly mediaMonitor: IMediaQueryMonitor;
	private readonly calendar: SeasonCalendar;
	private readonly isDevMode: boolean;

	naturalSeason = $state<SeasonId>('default');
	isPaused = $state(false);
	devOverride = $state<SeasonId | null>(null);

	constructor(
		storage: IKeyValueStorage,
		mediaMonitor: IMediaQueryMonitor,
		calendar = new SeasonCalendar(),
		isDevMode = false
	) {
		this.storage = storage;
		this.mediaMonitor = mediaMonitor;
		this.calendar = calendar;
		this.isDevMode = isDevMode;

		const initial = this.readInitialNaturalSeason();
		this.naturalSeason = initial;
	}

	get current(): SeasonId {
		if (this.isDevMode && this.devOverride !== null) {
			return this.devOverride;
		}
		return this.isPaused ? 'default' : this.naturalSeason;
	}

	get hasSeasonalEvent(): boolean {
		return this.naturalSeason !== 'default';
	}

	get isActive(): boolean {
		return this.current !== 'default';
	}

	get activeSeason(): ActiveSeasonId | null {
		return this.current === 'default' ? null : this.current;
	}

	get isChristmas(): boolean {
		return this.current === 'christmas';
	}

	get isNewYear(): boolean {
		return this.current === 'newyear';
	}

	get isTet(): boolean {
		return this.current === 'tet';
	}

	get currentOption(): SeasonOption {
		return SEASON_OPTIONS.find((opt) => opt.id === this.current) ?? SEASON_OPTIONS[3];
	}

	get targetYear(): number {
		return this.calendar.getTargetYear(this.current);
	}

	private readQuerySeason(): SeasonId | null {
		if (typeof window === 'undefined') return null;
		const param = new SvelteURLSearchParams(window.location.search).get('season');
		return isSeasonId(param) ? param : null;
	}

	private readInitialNaturalSeason(): SeasonId {
		const querySeason = this.readQuerySeason();
		if (querySeason !== null) return querySeason;

		if (typeof document !== 'undefined' && document.documentElement) {
			const attr = document.documentElement.dataset.season ?? null;
			if (isSeasonId(attr)) return attr;
		}
		return this.calendar.detectDefaultSeason();
	}

	private applyToDocument(): void {
		if (typeof document !== 'undefined' && document.documentElement) {
			document.documentElement.dataset.season = this.current;
		}
	}

	init(): () => void {
		const querySeason = this.readQuerySeason();
		this.naturalSeason = querySeason ?? this.calendar.detectDefaultSeason();

		if (querySeason !== null) {
			this.isPaused = querySeason === 'default';
			this.devOverride = null;
		} else {
			const savedPaused = this.storage.get(PAUSED_STORAGE_KEY);
			this.isPaused =
				savedPaused !== null
					? savedPaused === 'true'
					: this.mediaMonitor.matches(REDUCED_MOTION_QUERY);

			if (this.isDevMode) {
				const savedDev = this.storage.get(DEV_OVERRIDE_KEY);
				this.devOverride = isSeasonId(savedDev) ? savedDev : null;
			}
		}

		this.applyToDocument();

		if (typeof window === 'undefined') return () => {};
		const onStorage = (event: StorageEvent) => {
			if (event.key === PAUSED_STORAGE_KEY) {
				this.isPaused = event.newValue === 'true';
				this.applyToDocument();
			} else if (this.isDevMode && event.key === DEV_OVERRIDE_KEY) {
				this.devOverride = isSeasonId(event.newValue) ? event.newValue : null;
				this.applyToDocument();
			}
		};

		window.addEventListener('storage', onStorage);
		return () => window.removeEventListener('storage', onStorage);
	}

	/**
	 * Production user action (WCAG 2.2.2): pause or resume the current holiday's animations.
	 */
	togglePause(): void {
		this.isPaused = !this.isPaused;
		this.storage.set(PAUSED_STORAGE_KEY, String(this.isPaused));
		this.applyToDocument();
	}

	/**
	 * Dev-mode season switcher (hidden in production builds).
	 */
	setSeason(mode: SeasonId): void {
		if (!this.isDevMode) return;
		this.devOverride = mode;
		this.isPaused = mode === 'default';
		this.storage.set(DEV_OVERRIDE_KEY, mode);
		this.applyToDocument();
	}
}
