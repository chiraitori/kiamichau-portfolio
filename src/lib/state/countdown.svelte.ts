import { SeasonCalendar, type HolidayCountdownSnapshot } from '$lib/domain/season-calendar';
import type { ActiveSeasonId } from '$lib/domain/season.types';

/**
 * Single Responsibility:
 * Reactive 1-second ticker bound to SeasonCalendar, pausing automatically when tab is hidden.
 */
export class HolidayCountdownController {
	private readonly calendar: SeasonCalendar;
	private activeSeason: ActiveSeasonId;
	snapshot = $state<HolidayCountdownSnapshot>(new SeasonCalendar().snapshot('christmas'));

	constructor(initialSeason: ActiveSeasonId = 'christmas', calendar = new SeasonCalendar()) {
		this.calendar = calendar;
		this.activeSeason = initialSeason;
		this.snapshot = this.calendar.snapshot(initialSeason);
	}

	setSeason(season: ActiveSeasonId): void {
		this.activeSeason = season;
		this.snapshot = this.calendar.snapshot(season);
	}

	start(season: ActiveSeasonId): () => void {
		this.activeSeason = season;
		this.snapshot = this.calendar.snapshot(season);

		if (typeof window === 'undefined') return () => {};

		const update = () => {
			this.snapshot = this.calendar.snapshot(this.activeSeason);
		};

		let timerId: ReturnType<typeof setInterval> | null = setInterval(update, 1000);

		const onVisibilityChange = () => {
			if (document.hidden) {
				if (timerId !== null) {
					clearInterval(timerId);
					timerId = null;
				}
			} else {
				update();
				if (timerId === null) {
					timerId = setInterval(update, 1000);
				}
			}
		};

		document.addEventListener('visibilitychange', onVisibilityChange);
		return () => {
			if (timerId !== null) clearInterval(timerId);
			document.removeEventListener('visibilitychange', onVisibilityChange);
		};
	}
}
