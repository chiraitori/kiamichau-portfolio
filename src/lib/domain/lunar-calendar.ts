import { getSolarDate } from '@dqcai/vn-lunar';

/**
 * Dependency Inversion:
 * Abstracts Vietnamese lunar-to-solar conversion so SeasonCalendar never hardcodes Tet dates
 * and stays decoupled from any specific calendar npm library.
 */
export interface ILunarCalendarProvider {
	getTetStartDate(lunarYear: number): Date;
}

/**
 * Adapter around `@dqcai/vn-lunar` (Vietnamese UTC+7 astronomical lunar calendar).
 */
export class VnLunarCalendarProvider implements ILunarCalendarProvider {
	getTetStartDate(lunarYear: number): Date {
		const solar = getSolarDate(1, 1, lunarYear);
		return new Date(solar.year, solar.month - 1, solar.day, 0, 0, 0, 0);
	}
}
