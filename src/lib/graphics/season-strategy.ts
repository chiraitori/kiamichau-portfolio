import type { ActiveSeasonId } from '$lib/domain/season.types';
import {
	ApricotBlossomParticle,
	ApricotPetalParticle,
	ChampagneEmberParticle,
	ConfettiRibbonParticle,
	CrystalSnowParticle,
	DotSnowParticle,
	FireworkRocketParticle,
	FireworkSparkParticle,
	SparkleBurstParticle,
	type DriftingParticleOptions,
	type IFestiveParticle
} from './particle';

/**
 * Open/Closed & Strategy Pattern:
 * Encapsulates ambient particle spawning, periodic sky effects, volleys, and interactive bursts.
 */
export interface ISeasonParticleStrategy {
	readonly season: ActiveSeasonId;
	createAmbientParticles(width: number, height: number): IFestiveParticle[];
	createInteractiveBurst(x: number, y: number, count: number): IFestiveParticle[];
	createVolley?(width: number, height: number, bursts: number): IFestiveParticle[];
	createPeriodicBurst?(width: number, height: number, frameTick: number): IFestiveParticle[];
}

export class ChristmasParticleStrategy implements ISeasonParticleStrategy {
	readonly season = 'christmas' as const;

	createAmbientParticles(width: number, height: number): IFestiveParticle[] {
		const targetCount = width < 640 ? 34 : width < 1280 ? 52 : 70;
		return Array.from({ length: targetCount }, () => {
			const depth = Math.random();
			const isCrystal = depth > 0.78;
			const options: DriftingParticleOptions = {
				x: Math.random() * width,
				y: Math.random() * height,
				depth,
				radius: isCrystal ? 4.4 + depth * 3.6 : 1.3 + depth * 2.5,
				speedY: 0.32 + depth * 0.92,
				speedX: (Math.random() - 0.5) * 0.25,
				swingAmp: 0.22 + depth * 0.58,
				swingSpeed: 0.008 + Math.random() * 0.013,
				phase: Math.random() * Math.PI * 2,
				opacity: 0.28 + depth * 0.56
			};

			if (isCrystal) {
				return new CrystalSnowParticle(
					options,
					Math.random() * Math.PI * 2,
					(Math.random() - 0.5) * 0.012
				);
			}
			return new DotSnowParticle(options);
		});
	}

	createInteractiveBurst(x: number, y: number, count: number): IFestiveParticle[] {
		return Array.from({ length: count }, () => new SparkleBurstParticle(x, y, 'star'));
	}
}

export class NewYearParticleStrategy implements ISeasonParticleStrategy {
	readonly season = 'newyear' as const;

	createAmbientParticles(width: number, height: number): IFestiveParticle[] {
		const emberCount = width < 640 ? 22 : width < 1280 ? 34 : 46;
		const confettiCount = width < 640 ? 10 : width < 1280 ? 16 : 22;

		const embers = Array.from({ length: emberCount }, () => {
			const depth = Math.random();
			const options: DriftingParticleOptions = {
				x: Math.random() * width,
				y: Math.random() * height,
				depth,
				radius: 1.2 + depth * 2.3,
				speedY: -(0.22 + depth * 0.58),
				speedX: (Math.random() - 0.5) * 0.2,
				swingAmp: 0.2 + depth * 0.45,
				swingSpeed: 0.01 + Math.random() * 0.014,
				phase: Math.random() * Math.PI * 2,
				opacity: 0.28 + depth * 0.54
			};
			return new ChampagneEmberParticle(options, Math.random() > 0.62);
		});

		const confetti = Array.from({ length: confettiCount }, () => {
			const depth = Math.random();
			const options: DriftingParticleOptions = {
				x: Math.random() * width,
				y: Math.random() * height,
				depth,
				radius: 2.6 + depth * 2.2,
				speedY: 0.42 + depth * 0.72,
				speedX: (Math.random() - 0.5) * 0.3,
				swingAmp: 0.35 + depth * 0.65,
				swingSpeed: 0.014 + Math.random() * 0.016,
				phase: Math.random() * Math.PI * 2,
				opacity: 0.36 + depth * 0.48
			};
			return new ConfettiRibbonParticle(options);
		});

		return [...embers, ...confetti];
	}

	createInteractiveBurst(x: number, y: number, count: number): IFestiveParticle[] {
		const sparks: IFestiveParticle[] = [];
		const ringCount = Math.max(16, count);
		for (let i = 0; i < ringCount; i++) {
			const angle = ((Math.PI * 2) / ringCount) * i + (Math.random() - 0.5) * 0.18;
			const speed = 2.0 + Math.random() * 2.9;
			sparks.push(new FireworkSparkParticle(x, y, angle, speed, (i % 3) as 0 | 1 | 2));
		}
		return sparks;
	}

	createVolley(width: number, height: number, bursts: number): IFestiveParticle[] {
		return Array.from({ length: bursts }, (_, idx) => {
			const segment = width / (bursts + 1);
			const startX = segment * (idx + 1) + (Math.random() - 0.5) * 70;
			const startY = height * (0.72 + Math.random() * 0.18);
			const targetY = height * (0.14 + Math.random() * 0.26);
			return new FireworkRocketParticle(startX, startY, targetY, width < 640 ? 16 : 24);
		});
	}

	createPeriodicBurst(width: number, height: number, frameTick: number): IFestiveParticle[] {
		// Launch an elegant rising firework rocket every ~2.6 seconds (plus an early welcome shot)
		if (frameTick !== 45 && (frameTick === 0 || frameTick % 156 !== 0)) return [];
		const startX = width * (0.15 + Math.random() * 0.7);
		const startY = height * 0.82;
		const targetY = height * (0.14 + Math.random() * 0.28);
		return [new FireworkRocketParticle(startX, startY, targetY, width < 640 ? 16 : 22)];
	}
}

export class TetMaiParticleStrategy implements ISeasonParticleStrategy {
	readonly season = 'tet' as const;

	createAmbientParticles(width: number, height: number): IFestiveParticle[] {
		const targetCount = width < 640 ? 28 : width < 1280 ? 44 : 58;
		return Array.from({ length: targetCount }, (_, idx) => {
			const depth = Math.random();
			const isFullBlossom = depth > 0.5;
			// Balanced Vietnamese Tết duo: ~55% golden Hoa Mai & ~45% pink Hoa Đào
			const variety: 'mai' | 'dao' = idx % 9 < 5 ? 'mai' : 'dao';
			const options: DriftingParticleOptions = {
				x: Math.random() * width,
				y: Math.random() * height,
				depth,
				radius: isFullBlossom ? 6.4 + depth * 5.2 : 3.6 + depth * 3.0,
				speedY: 0.4 + depth * 0.82,
				speedX: 0.16 + (Math.random() - 0.35) * 0.35,
				swingAmp: 0.38 + depth * 0.78,
				swingSpeed: 0.01 + Math.random() * 0.015,
				phase: Math.random() * Math.PI * 2,
				opacity: 0.52 + depth * 0.44
			};

			if (isFullBlossom) {
				return new ApricotBlossomParticle(options, variety);
			}
			return new ApricotPetalParticle(options, variety);
		});
	}

	createInteractiveBurst(x: number, y: number, count: number): IFestiveParticle[] {
		return Array.from({ length: count }, (_, idx) => {
			const shape = idx % 4 === 0 ? 'star' : 'petal';
			const tone = idx % 3 === 0 ? 'primary' : idx % 3 === 1 ? 'peach' : 'accent';
			return new SparkleBurstParticle(x, y, shape, tone);
		});
	}

	createVolley(width: number, height: number, bursts: number): IFestiveParticle[] {
		const particles: IFestiveParticle[] = [];
		for (let i = 0; i < bursts; i++) {
			const cx = width * (0.2 + Math.random() * 0.6);
			const cy = height * (0.18 + Math.random() * 0.32);
			particles.push(...this.createInteractiveBurst(cx, cy, 14));
		}
		return particles;
	}
}

export class SeasonStrategyRegistry {
	private readonly strategies: Readonly<Record<ActiveSeasonId, ISeasonParticleStrategy>>;

	constructor() {
		this.strategies = {
			christmas: new ChristmasParticleStrategy(),
			newyear: new NewYearParticleStrategy(),
			tet: new TetMaiParticleStrategy()
		};
	}

	get(season: ActiveSeasonId): ISeasonParticleStrategy {
		return this.strategies[season];
	}
}
