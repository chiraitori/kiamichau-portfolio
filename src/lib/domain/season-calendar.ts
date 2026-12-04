import { VnLunarCalendarProvider, type ILunarCalendarProvider } from './lunar-calendar';
import type { ActiveSeasonId, SeasonId } from './season.types';

export type HolidayPhase = 'countdown' | 'eve' | 'active' | 'after';

export interface HolidayCountdownSnapshot {
	readonly season: ActiveSeasonId;
	readonly phase: HolidayPhase;
	readonly targetYear: number;
	readonly days: number;
	readonly hours: number;
	readonly minutes: number;
	readonly seconds: number;
	readonly label: string;
	readonly compactCountdown: string;
}

const MS_PER_DAY = 86_400_000;

/**
 * Single Responsibility & Dependency Inversion:
 * Computes holiday windows and countdowns dynamically using ILunarCalendarProvider
 * (Vietnamese UTC+7 Lunar Calendar via `@dqcai/vn-lunar`) with zero hardcoded Tet dates.
 */
export class SeasonCalendar {
	private readonly lunarProvider: ILunarCalendarProvider;

	constructor(lunarProvider: ILunarCalendarProvider = new VnLunarCalendarProvider()) {
		this.lunarProvider = lunarProvider;
	}

	private pad(value: number): string {
		return value.toString().padStart(2, '0');
	}

	private getUpcomingTetDate(now: Date): Date {
		const year = now.getFullYear();
		const thisYearTet = this.lunarProvider.getTetStartDate(year);
		const tetEndMs = thisYearTet.getTime() + 7 * MS_PER_DAY;
		if (now.getTime() < tetEndMs) {
			return thisYearTet;
		}
		return this.lunarProvider.getTetStartDate(year + 1);
	}

	private buildCountdown(
		season: ActiveSeasonId,
		target: Date,
		now: Date,
		countdownLabel: string,
		eveLabel: string
	): HolidayCountdownSnapshot {
		const diffMs = Math.max(0, target.getTime() - now.getTime());
		const totalSeconds = Math.floor(diffMs / 1000);
		const days = Math.floor(totalSeconds / 86400);
		const hours = Math.floor((totalSeconds % 86400) / 3600);
		const minutes = Math.floor((totalSeconds % 3600) / 60);
		const seconds = totalSeconds % 60;
		const isEve = days === 0;
		const timePart = `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}`;

		return {
			season,
			phase: isEve ? 'eve' : 'countdown',
			targetYear: target.getFullYear(),
			days,
			hours,
			minutes,
			seconds,
			label: isEve ? eveLabel : countdownLabel,
			compactCountdown: days > 0 ? `${days}d ${timePart}` : timePart
		};
	}

	/**
	 * Automatically determines the real-world holiday season for any date:
	 * - Dec 1 – Dec 26: Christmas
	 * - Dec 27 – Jan 5: Gregorian New Year
	 * - 28 days before Mùng 1 Tết through Mùng 7 Tết (Vietnamese lunar calendar): Tết Hoa Mai
	 * - All other dates: 'default'
	 */
	detectDefaultSeason(now = new Date()): SeasonId {
		const month = now.getMonth();
		const day = now.getDate();

		if (month === 11 && day <= 26) {
			return 'christmas';
		}
		if ((month === 11 && day >= 27) || (month === 0 && day <= 5)) {
			return 'newyear';
		}

		const tetStart = this.getUpcomingTetDate(now);
		const diffDays = (now.getTime() - tetStart.getTime()) / MS_PER_DAY;
		if (diffDays >= -28 && diffDays <= 7) {
			return 'tet';
		}

		return 'default';
	}

	getTargetYear(season: SeasonId, now = new Date()): number {
		if (season === 'default') return now.getFullYear();
		return this.snapshot(season, now).targetYear;
	}

	snapshot(season: ActiveSeasonId, now = new Date()): HolidayCountdownSnapshot {
		if (season === 'christmas') {
			return this.christmasSnapshot(now);
		}
		if (season === 'newyear') {
			return this.newYearSnapshot(now);
		}
		return this.tetSnapshot(now);
	}

	private christmasSnapshot(now: Date): HolidayCountdownSnapshot {
		const year = now.getFullYear();
		const month = now.getMonth();
		const day = now.getDate();

		if (month === 11 && day === 25) {
			return {
				season: 'christmas',
				phase: 'active',
				targetYear: year,
				days: 0,
				hours: 0,
				minutes: 0,
				seconds: 0,
				label: 'Giáng Sinh vui vẻ nha!',
				compactCountdown: '25/12'
			};
		}

		if (month === 11 && day > 25) {
			return {
				season: 'christmas',
				phase: 'after',
				targetYear: year,
				days: 0,
				hours: 0,
				minutes: 0,
				seconds: 0,
				label: 'Mùa Noel vừa qua, sắp sang năm mới rồi',
				compactCountdown: `Noel ${year}`
			};
		}

		const target = new Date(year, 11, 25, 0, 0, 0, 0);
		return this.buildCountdown('christmas', target, now, 'Còn tới Noel:', 'Đêm Noel rồi, còn:');
	}

	private newYearSnapshot(now: Date): HolidayCountdownSnapshot {
		const year = now.getFullYear();
		const month = now.getMonth();
		const day = now.getDate();

		if (month === 0 && day <= 3) {
			return {
				season: 'newyear',
				phase: 'active',
				targetYear: year,
				days: 0,
				hours: 0,
				minutes: 0,
				seconds: 0,
				label: `Chúc mừng năm mới ${year}!`,
				compactCountdown: `${year}`
			};
		}

		const nextYear = year + 1;
		const target = new Date(nextYear, 0, 1, 0, 0, 0, 0);
		return this.buildCountdown(
			'newyear',
			target,
			now,
			`Đếm ngược ${nextYear}:`,
			`Sắp Giao Thừa ${nextYear}:`
		);
	}

	private tetSnapshot(now: Date): HolidayCountdownSnapshot {
		const tetStart = this.getUpcomingTetDate(now);
		const diffMs = now.getTime() - tetStart.getTime();

		if (diffMs >= 0) {
			const mungDay = Math.floor(diffMs / MS_PER_DAY) + 1;
			if (mungDay <= 3) {
				return {
					season: 'tet',
					phase: 'active',
					targetYear: tetStart.getFullYear(),
					days: 0,
					hours: 0,
					minutes: 0,
					seconds: 0,
					label: `Mùng ${mungDay} Tết · Mai đào nở rộ!`,
					compactCountdown: `Mùng ${mungDay}`
				};
			}
			return {
				season: 'tet',
				phase: 'after',
				targetYear: tetStart.getFullYear(),
				days: 0,
				hours: 0,
				minutes: 0,
				seconds: 0,
				label: `Mùng ${mungDay} · Còn mùng là còn Tết!`,
				compactCountdown: `Tết ${tetStart.getFullYear()}`
			};
		}

		return this.buildCountdown(
			'tet',
			tetStart,
			now,
			`Còn tới Tết ${tetStart.getFullYear()}:`,
			'Đêm 30 Tết rồi, còn:'
		);
	}
}
