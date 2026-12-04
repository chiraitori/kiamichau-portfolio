import type { ActiveSeasonId } from '$lib/domain/season.types';

export interface ISeasonPalette {
	readonly primaryRgb: string;
	readonly secondaryRgb: string;
	readonly accentRgb: string;
	readonly centerRgb: string;
	readonly peachPrimaryRgb?: string;
	readonly peachSecondaryRgb?: string;
	readonly peachCenterRgb?: string;
	readonly opacityScale: number;
}

export interface ISeasonPaletteResolver {
	resolve(season: ActiveSeasonId): ISeasonPalette;
}

const LIGHT_PALETTES: Readonly<Record<ActiveSeasonId, ISeasonPalette>> = {
	christmas: {
		primaryRgb: '164, 96, 122',
		secondaryRgb: '148, 76, 104',
		accentRgb: '196, 132, 42',
		centerRgb: '184, 68, 102',
		opacityScale: 0.56
	},
	newyear: {
		primaryRgb: '204, 142, 38',
		secondaryRgb: '188, 78, 114',
		accentRgb: '226, 170, 68',
		centerRgb: '164, 88, 118',
		opacityScale: 0.78
	},
	tet: {
		primaryRgb: '238, 174, 24',
		secondaryRgb: '248, 202, 54',
		accentRgb: '204, 54, 62',
		centerRgb: '180, 74, 18',
		peachPrimaryRgb: '236, 126, 156',
		peachSecondaryRgb: '250, 176, 198',
		peachCenterRgb: '184, 54, 96',
		opacityScale: 0.92
	}
};

const DARK_PALETTES: Readonly<Record<ActiveSeasonId, ISeasonPalette>> = {
	christmas: {
		primaryRgb: '255, 248, 252',
		secondaryRgb: '246, 214, 228',
		accentRgb: '245, 206, 124',
		centerRgb: '242, 166, 194',
		opacityScale: 1
	},
	newyear: {
		primaryRgb: '248, 212, 126',
		secondaryRgb: '242, 152, 184',
		accentRgb: '255, 236, 184',
		centerRgb: '240, 122, 148',
		opacityScale: 1
	},
	tet: {
		primaryRgb: '252, 204, 58',
		secondaryRgb: '255, 224, 108',
		accentRgb: '238, 92, 98',
		centerRgb: '204, 92, 24',
		peachPrimaryRgb: '248, 154, 182',
		peachSecondaryRgb: '255, 198, 216',
		peachCenterRgb: '214, 78, 118',
		opacityScale: 0.96
	}
};

export class ThemeSeasonPaletteResolver implements ISeasonPaletteResolver {
	private readonly isDarkTheme: () => boolean;

	constructor(isDarkTheme: () => boolean) {
		this.isDarkTheme = isDarkTheme;
	}

	resolve(season: ActiveSeasonId): ISeasonPalette {
		return this.isDarkTheme() ? DARK_PALETTES[season] : LIGHT_PALETTES[season];
	}
}
