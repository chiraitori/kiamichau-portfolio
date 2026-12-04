import type { IFestiveEffectBus } from '$lib/core/event-bus';
import type { IMediaQueryMonitor } from '$lib/core/media-query';
import type { ActiveSeasonId } from '$lib/domain/season.types';
import type { IFestiveParticle } from './particle';
import { SeasonStrategyRegistry, type ISeasonParticleStrategy } from './season-strategy';
import type { ISeasonPaletteResolver } from './snow-palette';
import { WindField, type IWindField } from './wind-field';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const MAX_BURST_PARTICLES = 150;

/**
 * Single Responsibility, Open/Closed & Dependency Inversion:
 * Runs HTML5 Canvas rendering and physics for whichever ISeasonParticleStrategy is active
 * (Christmas Snow, New Year Fireworks + Confetti, Southern Tết Hoa Mai).
 */
export class FestiveCanvasEngine {
	private readonly canvas: HTMLCanvasElement;
	private readonly paletteResolver: ISeasonPaletteResolver;
	private readonly mediaMonitor: IMediaQueryMonitor;
	private readonly effectBus: IFestiveEffectBus;
	private readonly wind: IWindField;
	private readonly registry: SeasonStrategyRegistry;

	private activeSeason: ActiveSeasonId | null = null;
	private strategy: ISeasonParticleStrategy | null = null;
	private ambientParticles: IFestiveParticle[] = [];
	private burstParticles: IFestiveParticle[] = [];
	private animId = 0;
	private frameTick = 0;
	private running = false;
	private width = 0;
	private height = 0;
	private resizeTimer: ReturnType<typeof setTimeout> | undefined;

	constructor(
		canvas: HTMLCanvasElement,
		paletteResolver: ISeasonPaletteResolver,
		mediaMonitor: IMediaQueryMonitor,
		effectBus: IFestiveEffectBus,
		wind: IWindField = new WindField(),
		registry = new SeasonStrategyRegistry()
	) {
		this.canvas = canvas;
		this.paletteResolver = paletteResolver;
		this.mediaMonitor = mediaMonitor;
		this.effectBus = effectBus;
		this.wind = wind;
		this.registry = registry;
	}

	private initCanvasAndParticles(): void {
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		this.width = window.innerWidth;
		this.height = window.innerHeight;
		this.canvas.width = this.width * dpr;
		this.canvas.height = this.height * dpr;

		const ctx = this.canvas.getContext('2d');
		ctx?.scale(dpr, dpr);

		this.ambientParticles = this.strategy
			? this.strategy.createAmbientParticles(this.width, this.height)
			: [];
	}

	private clearCanvas(): void {
		const ctx = this.canvas.getContext('2d');
		ctx?.clearRect(0, 0, this.width || this.canvas.width, this.height || this.canvas.height);
	}

	private pushBurst(particles: IFestiveParticle[]): void {
		if (particles.length === 0) return;
		this.burstParticles.push(...particles);
		if (this.burstParticles.length > MAX_BURST_PARTICLES) {
			this.burstParticles.splice(0, this.burstParticles.length - MAX_BURST_PARTICLES);
		}
	}

	private spawnInteractiveBurst(x: number, y: number, count = 16): void {
		if (!this.strategy || this.mediaMonitor.matches(REDUCED_MOTION_QUERY)) return;
		this.pushBurst(this.strategy.createInteractiveBurst(x, y, count));
	}

	private spawnVolley(bursts = 3): void {
		if (!this.strategy || this.mediaMonitor.matches(REDUCED_MOTION_QUERY)) return;
		if (this.strategy.createVolley) {
			this.pushBurst(this.strategy.createVolley(this.width, this.height, bursts));
		}
	}

	private readonly renderFrame = (): void => {
		if (!this.running || !this.activeSeason || !this.strategy) return;
		const ctx = this.canvas.getContext('2d');
		if (!ctx) return;

		ctx.clearRect(0, 0, this.width, this.height);
		this.frameTick += 1;
		this.wind.step();

		const palette = this.paletteResolver.resolve(this.activeSeason);

		if (this.strategy.createPeriodicBurst) {
			const periodic = this.strategy.createPeriodicBurst(this.width, this.height, this.frameTick);
			this.pushBurst(periodic);
		}

		for (const particle of this.ambientParticles) {
			particle.update(this.width, this.height, this.wind);
			particle.draw(ctx, palette);
		}

		if (this.burstParticles.length > 0) {
			const spawnedChildren: IFestiveParticle[] = [];

			for (let i = this.burstParticles.length - 1; i >= 0; i--) {
				const burst = this.burstParticles[i];
				burst.update(this.width, this.height, this.wind);
				if (!burst.isAlive()) {
					if (burst.spawnChildren) {
						spawnedChildren.push(...burst.spawnChildren());
					}
					this.burstParticles.splice(i, 1);
				} else {
					burst.draw(ctx, palette);
				}
			}

			if (spawnedChildren.length > 0) {
				this.pushBurst(spawnedChildren);
			}
		}

		this.animId = requestAnimationFrame(this.renderFrame);
	};

	private start(): void {
		if (this.running) return;
		if (!this.strategy || document.hidden || this.mediaMonitor.matches(REDUCED_MOTION_QUERY)) {
			return;
		}
		if (this.ambientParticles.length === 0) {
			this.initCanvasAndParticles();
		}
		this.running = true;
		this.animId = requestAnimationFrame(this.renderFrame);
	}

	private stop(): void {
		this.running = false;
		if (this.animId) {
			cancelAnimationFrame(this.animId);
			this.animId = 0;
		}
		this.burstParticles = [];
		this.clearCanvas();
	}

	setSeason(season: ActiveSeasonId | null): void {
		if (season === this.activeSeason) return;

		this.activeSeason = season;
		this.strategy = season ? this.registry.get(season) : null;
		this.frameTick = 0;
		this.burstParticles = [];

		if (!this.strategy) {
			this.ambientParticles = [];
			this.stop();
			return;
		}

		this.initCanvasAndParticles();
		this.start();
	}

	mount(initialSeason: ActiveSeasonId | null): () => void {
		this.setSeason(initialSeason);

		const unsubscribeEffects = this.effectBus.subscribe((event) => {
			if (event.type === 'burst') {
				this.spawnInteractiveBurst(event.x, event.y, event.count);
			} else if (event.type === 'gust') {
				this.wind.triggerGust(event.direction);
			} else if (event.type === 'volley') {
				this.spawnVolley(event.bursts);
			}
		});

		const onPointerMove = (e: PointerEvent) => {
			if (e.pointerType === 'mouse') {
				this.wind.setPointer(e.clientX, e.clientY);
			}
		};

		const onPointerLeave = () => {
			this.wind.clearPointer();
		};

		const onVisibilityChange = () => {
			if (document.hidden) this.stop();
			else this.start();
		};

		const onResize = () => {
			clearTimeout(this.resizeTimer);
			this.resizeTimer = setTimeout(() => {
				if (
					Math.abs(window.innerWidth - this.width) > 40 ||
					Math.abs(window.innerHeight - this.height) > 80
				) {
					this.initCanvasAndParticles();
				}
			}, 150);
		};

		window.addEventListener('pointermove', onPointerMove, { passive: true });
		window.addEventListener('pointerleave', onPointerLeave, { passive: true });
		window.addEventListener('resize', onResize, { passive: true });
		document.addEventListener('visibilitychange', onVisibilityChange);

		return () => {
			this.stop();
			unsubscribeEffects();
			clearTimeout(this.resizeTimer);
			window.removeEventListener('pointermove', onPointerMove);
			window.removeEventListener('pointerleave', onPointerLeave);
			window.removeEventListener('resize', onResize);
			document.removeEventListener('visibilitychange', onVisibilityChange);
		};
	}
}
