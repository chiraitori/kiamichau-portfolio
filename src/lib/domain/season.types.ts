export type SeasonId = 'default' | 'christmas' | 'newyear' | 'tet';
export type ActiveSeasonId = Exclude<SeasonId, 'default'>;

export interface SeasonOption {
	readonly id: SeasonId;
	readonly label: string;
	readonly shortLabel: string;
	readonly badge: string;
	readonly description: string;
}

export const SEASON_OPTIONS: readonly SeasonOption[] = [
	{
		id: 'christmas',
		label: 'Giáng Sinh',
		shortLabel: 'Noel',
		badge: 'Noel',
		description: 'Tuyết rơi, đèn vàng và hộp quà Noel'
	},
	{
		id: 'newyear',
		label: 'Năm Mới',
		shortLabel: 'Năm Mới',
		badge: 'New Year',
		description: 'Pháo hoa kim tuyến và đếm ngược 01/01'
	},
	{
		id: 'tet',
		label: 'Tết Mai Đào',
		shortLabel: 'Tết',
		badge: 'Tết',
		description: 'Cây mai vàng, cây đào hồng và bao lì xì'
	},
	{
		id: 'default',
		label: 'Tắt hiệu ứng',
		shortLabel: 'Mùa lễ',
		badge: '',
		description: 'Giao diện gốc, dừng hiệu ứng chuyển động'
	}
];

export function isSeasonId(value: string | null): value is SeasonId {
	return value === 'default' || value === 'christmas' || value === 'newyear' || value === 'tet';
}
