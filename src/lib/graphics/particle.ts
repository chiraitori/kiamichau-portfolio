import type { ISeasonPalette } from './snow-palette';
import type { IWindField } from './wind-field';

export interface IFestiveParticle {
	update(boundsWidth: number, boundsHeight: number, wind: IWindField): void;
	draw(ctx: CanvasRenderingContext2D, palette: ISeasonPalette): void;
	isAlive(): boolean;
	spawnChildren?(): IFestiveParticle[];
}

export interface DriftingParticleOptions {
	readonly x: number;
	readonly y: number;
	readonly depth: number;
	readonly radius: number;
	readonly speedY: number;
	readonly speedX: number;
	readonly swingAmp: number;
	readonly swingSpeed: number;
	readonly phase: number;
	readonly opacity: number;
}

/**
 * Template Method / LSP:
 * Shared vertical drift, natural wind sway, pointer wake, and boundary wrapping.
 */
export abstract class BaseDriftingParticle implements IFestiveParticle {
	protected x: number;
	protected y: number;
	protected readonly depth: number;
	protected readonly radius: number;
	protected readonly speedY: number;
	protected readonly speedX: number;
	protected readonly swingAmp: number;
	protected readonly swingSpeed: number;
	protected phase: number;
	protected readonly opacity: number;

	constructor(options: DriftingParticleOptions) {
		this.x = options.x;
		this.y = options.y;
		this.depth = options.depth;
		this.radius = options.radius;
		this.speedY = options.speedY;
		this.speedX = options.speedX;
		this.swingAmp = options.swingAmp;
		this.swingSpeed = options.swingSpeed;
		this.phase = options.phase;
		this.opacity = options.opacity;
	}

	isAlive(): boolean {
		return true;
	}

	update(boundsWidth: number, boundsHeight: number, wind: IWindField): void {
		this.phase += this.swingSpeed;

		const windScale = 0.45 + this.depth * 0.9;
		const pointerForce = wind.getPointerForce(this.x, this.y);

		this.y += this.speedY + pointerForce.fy;
		this.x +=
			this.speedX +
			Math.sin(this.phase) * this.swingAmp +
			wind.ambientForceX * windScale +
			pointerForce.fx;

		if (this.speedY >= 0 && this.y > boundsHeight + 24) {
			this.y = -20;
			this.x = Math.random() * boundsWidth;
		} else if (this.speedY < 0 && this.y < -24) {
			this.y = boundsHeight + 20;
			this.x = Math.random() * boundsWidth;
		}

		if (this.x > boundsWidth + 24) {
			this.x = -20;
		} else if (this.x < -24) {
			this.x = boundsWidth + 20;
		}
	}

	abstract draw(ctx: CanvasRenderingContext2D, palette: ISeasonPalette): void;
}

/**
 * Christmas: Soft bokeh snow dot with depth halo.
 */
export class DotSnowParticle extends BaseDriftingParticle {
	draw(ctx: CanvasRenderingContext2D, palette: ISeasonPalette): void {
		const alpha = this.opacity * palette.opacityScale;

		if (this.depth > 0.65) {
			ctx.fillStyle = `rgba(${palette.primaryRgb}, ${alpha * 0.22})`;
			ctx.beginPath();
			ctx.arc(this.x, this.y, this.radius * 2.1, 0, Math.PI * 2);
			ctx.fill();
		}

		ctx.fillStyle = `rgba(${palette.primaryRgb}, ${alpha})`;
		ctx.beginPath();
		ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
		ctx.fill();
	}
}

/**
 * Christmas: Rotating 6-branch winter frost crystal with shimmer.
 */
export class CrystalSnowParticle extends BaseDriftingParticle {
	private rotation: number;
	private readonly rotationSpeed: number;

	constructor(options: DriftingParticleOptions, rotation: number, rotationSpeed: number) {
		super(options);
		this.rotation = rotation;
		this.rotationSpeed = rotationSpeed;
	}

	override update(boundsWidth: number, boundsHeight: number, wind: IWindField): void {
		super.update(boundsWidth, boundsHeight, wind);
		this.rotation += this.rotationSpeed;
	}

	draw(ctx: CanvasRenderingContext2D, palette: ISeasonPalette): void {
		const twinkle = 0.78 + Math.sin(this.phase * 2.2) * 0.22;
		const alpha = this.opacity * palette.opacityScale * twinkle;
		ctx.strokeStyle = `rgba(${palette.secondaryRgb}, ${alpha})`;
		ctx.lineWidth = 1.15;
		ctx.lineCap = 'round';

		ctx.save();
		ctx.translate(this.x, this.y);
		ctx.rotate(this.rotation);
		ctx.beginPath();
		for (let i = 0; i < 6; i++) {
			const angle = (Math.PI / 3) * i;
			const cos = Math.cos(angle);
			const sin = Math.sin(angle);
			ctx.moveTo(0, 0);
			ctx.lineTo(cos * this.radius, sin * this.radius);

			const branchDist = this.radius * 0.58;
			const branchLen = this.radius * 0.32;
			const bx = cos * branchDist;
			const by = sin * branchDist;
			ctx.moveTo(bx, by);
			ctx.lineTo(
				bx + Math.cos(angle + Math.PI / 4) * branchLen,
				by + Math.sin(angle + Math.PI / 4) * branchLen
			);
			ctx.moveTo(bx, by);
			ctx.lineTo(
				bx + Math.cos(angle - Math.PI / 4) * branchLen,
				by + Math.sin(angle - Math.PI / 4) * branchLen
			);
		}
		ctx.stroke();
		ctx.restore();
	}
}

/**
 * New Year: Gentle upward-floating champagne gold & blush rose bokeh embers.
 */
export class ChampagneEmberParticle extends BaseDriftingParticle {
	private readonly useSecondary: boolean;

	constructor(options: DriftingParticleOptions, useSecondary: boolean) {
		super(options);
		this.useSecondary = useSecondary;
	}

	draw(ctx: CanvasRenderingContext2D, palette: ISeasonPalette): void {
		const twinkle = 0.62 + Math.sin(this.phase * 2.4) * 0.38;
		const alpha = this.opacity * palette.opacityScale * twinkle;
		const rgb = this.useSecondary ? palette.secondaryRgb : palette.primaryRgb;

		ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.25})`;
		ctx.beginPath();
		ctx.arc(this.x, this.y, this.radius * 2.2, 0, Math.PI * 2);
		ctx.fill();

		ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
		ctx.beginPath();
		ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
		ctx.fill();
	}
}

/**
 * New Year: Tumbling champagne-gold & blush-rose metallic confetti ribbon.
 */
export class ConfettiRibbonParticle extends BaseDriftingParticle {
	private rotation: number;
	private readonly rotationSpeed: number;
	private flipPhase: number;
	private readonly flipSpeed: number;
	private readonly tone: 0 | 1 | 2;

	constructor(options: DriftingParticleOptions) {
		super(options);
		this.rotation = Math.random() * Math.PI * 2;
		this.rotationSpeed = (Math.random() - 0.5) * 0.05;
		this.flipPhase = Math.random() * Math.PI * 2;
		this.flipSpeed = 0.04 + Math.random() * 0.03;
		this.tone = Math.floor(Math.random() * 3) as 0 | 1 | 2;
	}

	override update(boundsWidth: number, boundsHeight: number, wind: IWindField): void {
		super.update(boundsWidth, boundsHeight, wind);
		this.rotation += this.rotationSpeed;
		this.flipPhase += this.flipSpeed;
	}

	draw(ctx: CanvasRenderingContext2D, palette: ISeasonPalette): void {
		const rgb =
			this.tone === 0
				? palette.primaryRgb
				: this.tone === 1
					? palette.secondaryRgb
					: palette.accentRgb;
		const alpha = this.opacity * palette.opacityScale * 0.82;
		const scaleY = 0.25 + Math.abs(Math.cos(this.flipPhase)) * 0.75;

		ctx.save();
		ctx.translate(this.x, this.y);
		ctx.rotate(this.rotation);
		ctx.scale(1, scaleY);
		ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
		ctx.fillRect(-this.radius * 1.15, -this.radius * 0.42, this.radius * 2.3, this.radius * 0.84);
		ctx.restore();
	}
}

/**
 * New Year: Celebratory radial firework spark with willow trail and gentle crackle tip.
 */
export class FireworkSparkParticle implements IFestiveParticle {
	private x: number;
	private y: number;
	private prevX: number;
	private prevY: number;
	private vx: number;
	private vy: number;
	private life = 1;
	private readonly decay: number;
	private readonly size: number;
	private readonly toneIndex: 0 | 1 | 2;
	private readonly phase: number;

	constructor(
		originX: number,
		originY: number,
		angle: number,
		speed: number,
		toneIndex: 0 | 1 | 2
	) {
		this.x = originX;
		this.y = originY;
		this.prevX = originX;
		this.prevY = originY;
		this.vx = Math.cos(angle) * speed;
		this.vy = Math.sin(angle) * speed;
		this.decay = 0.012 + Math.random() * 0.009;
		this.size = 1.6 + Math.random() * 1.5;
		this.toneIndex = toneIndex;
		this.phase = Math.random() * Math.PI * 2;
	}

	isAlive(): boolean {
		return this.life > 0.03;
	}

	update(_boundsWidth: number, _boundsHeight: number, wind: IWindField): void {
		this.prevX = this.x;
		this.prevY = this.y;
		this.vx = this.vx * 0.96 + wind.ambientForceX * 0.02;
		this.vy = this.vy * 0.96 + 0.052;
		this.x += this.vx;
		this.y += this.vy;
		this.life = Math.max(0, this.life - this.decay);
	}

	draw(ctx: CanvasRenderingContext2D, palette: ISeasonPalette): void {
		const rgb =
			this.toneIndex === 0
				? palette.primaryRgb
				: this.toneIndex === 1
					? palette.secondaryRgb
					: palette.accentRgb;
		const glitter = this.life < 0.45 ? 0.65 + Math.sin(this.phase + this.life * 32) * 0.35 : 1;
		const alpha = this.life * palette.opacityScale * glitter;

		// Soft outer glow on fresh burst
		if (this.life > 0.65) {
			ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.22})`;
			ctx.beginPath();
			ctx.arc(this.x, this.y, this.size * 2.8, 0, Math.PI * 2);
			ctx.fill();
		}

		ctx.strokeStyle = `rgba(${rgb}, ${alpha * 0.72})`;
		ctx.lineWidth = this.size;
		ctx.lineCap = 'round';
		ctx.beginPath();
		ctx.moveTo(this.prevX, this.prevY);
		ctx.lineTo(this.x, this.y);
		ctx.stroke();

		ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
		ctx.beginPath();
		ctx.arc(this.x, this.y, this.size * 0.8, 0, Math.PI * 2);
		ctx.fill();
	}
}

/**
 * New Year: Rising firework shell with glowing comet tail that blooms into dual-ring sparks at apex.
 */
export class FireworkRocketParticle implements IFestiveParticle {
	private x: number;
	private y: number;
	private prevX: number;
	private prevY: number;
	private vx: number;
	private vy: number;
	private readonly targetY: number;
	private readonly sparkCount: number;
	private exploded = false;

	constructor(startX: number, startY: number, targetY: number, sparkCount = 24) {
		this.x = startX;
		this.y = startY;
		this.prevX = startX;
		this.prevY = startY;
		this.vx = (Math.random() - 0.5) * 1.1;
		this.vy = -(5.4 + Math.random() * 2.4);
		this.targetY = targetY;
		this.sparkCount = sparkCount;
	}

	isAlive(): boolean {
		return !this.exploded;
	}

	update(_boundsWidth: number, _boundsHeight: number, wind: IWindField): void {
		this.prevX = this.x;
		this.prevY = this.y;
		this.vx += wind.ambientForceX * 0.015;
		this.vy *= 0.986;
		this.x += this.vx;
		this.y += this.vy;

		if (this.y <= this.targetY || this.vy > -1.3) {
			this.exploded = true;
		}
	}

	spawnChildren(): IFestiveParticle[] {
		if (!this.exploded) return [];
		const children: IFestiveParticle[] = [];
		// Outer chrysanthemum ring
		for (let i = 0; i < this.sparkCount; i++) {
			const angle = ((Math.PI * 2) / this.sparkCount) * i + (Math.random() - 0.5) * 0.16;
			const speed = 2.4 + Math.random() * 2.2;
			children.push(new FireworkSparkParticle(this.x, this.y, angle, speed, (i % 3) as 0 | 1 | 2));
		}
		// Inner champagne core ring
		const innerCount = Math.max(8, Math.floor(this.sparkCount / 2));
		for (let i = 0; i < innerCount; i++) {
			const angle = ((Math.PI * 2) / innerCount) * i + 0.15;
			const speed = 1.1 + Math.random() * 1.1;
			children.push(new FireworkSparkParticle(this.x, this.y, angle, speed, 2));
		}
		return children;
	}

	draw(ctx: CanvasRenderingContext2D, palette: ISeasonPalette): void {
		const alpha = 0.85 * palette.opacityScale;
		ctx.strokeStyle = `rgba(${palette.primaryRgb}, ${alpha * 0.65})`;
		ctx.lineWidth = 2;
		ctx.lineCap = 'round';
		ctx.beginPath();
		ctx.moveTo(this.prevX, this.prevY);
		ctx.lineTo(this.x, this.y);
		ctx.stroke();

		ctx.fillStyle = `rgba(${palette.accentRgb}, ${alpha})`;
		ctx.beginPath();
		ctx.arc(this.x, this.y, 2.2, 0, Math.PI * 2);
		ctx.fill();
	}
}

/**
 * Vietnamese Tết: Authentic 5-petal Hoa Mai (golden apricot) or Hoa Đào (blush peach) blossom
 * with curved petals, sunlit/blush crown highlight, radiating stamens, and warm flower heart.
 */
export class ApricotBlossomParticle extends BaseDriftingParticle {
	private rotation: number;
	private readonly rotationSpeed: number;
	private tiltPhase: number;
	private readonly tiltSpeed: number;
	private readonly variety: 'mai' | 'dao';

	constructor(options: DriftingParticleOptions, variety: 'mai' | 'dao' = 'mai') {
		super(options);
		this.rotation = Math.random() * Math.PI * 2;
		this.rotationSpeed = (Math.random() - 0.5) * 0.022;
		this.tiltPhase = Math.random() * Math.PI * 2;
		this.tiltSpeed = 0.018 + Math.random() * 0.018;
		this.variety = variety;
	}

	override update(boundsWidth: number, boundsHeight: number, wind: IWindField): void {
		super.update(boundsWidth, boundsHeight, wind);
		this.rotation += this.rotationSpeed;
		this.tiltPhase += this.tiltSpeed;
	}

	draw(ctx: CanvasRenderingContext2D, palette: ISeasonPalette): void {
		const alpha = this.opacity * palette.opacityScale;
		const squash = 0.56 + Math.abs(Math.cos(this.tiltPhase)) * 0.44;
		const r = this.radius;
		const isPeach = this.variety === 'dao';

		const petalRgb = isPeach ? (palette.peachPrimaryRgb ?? palette.accentRgb) : palette.primaryRgb;
		const highlightRgb = isPeach
			? (palette.peachSecondaryRgb ?? palette.secondaryRgb)
			: palette.secondaryRgb;
		const centerRgb = isPeach ? (palette.peachCenterRgb ?? palette.centerRgb) : palette.centerRgb;

		ctx.save();
		ctx.translate(this.x, this.y);
		ctx.rotate(this.rotation);
		ctx.scale(1, squash);

		// 5 organic rounded petals (delicately wider blush petals for Hoa Đào, golden obovate for Hoa Mai)
		for (let i = 0; i < 5; i++) {
			ctx.save();
			ctx.rotate(((Math.PI * 2) / 5) * i);
			ctx.fillStyle = `rgba(${petalRgb}, ${alpha})`;
			ctx.beginPath();
			ctx.moveTo(0, -r * 0.14);
			if (isPeach) {
				ctx.bezierCurveTo(r * 0.52, -r * 0.28, r * 0.54, -r * 0.94, 0, -r * 1.02);
				ctx.bezierCurveTo(-r * 0.54, -r * 0.94, -r * 0.52, -r * 0.28, 0, -r * 0.14);
			} else {
				ctx.bezierCurveTo(r * 0.46, -r * 0.32, r * 0.48, -r * 0.96, 0, -r * 1.04);
				ctx.bezierCurveTo(-r * 0.48, -r * 0.96, -r * 0.46, -r * 0.32, 0, -r * 0.14);
			}
			ctx.closePath();
			ctx.fill();

			// Soft luminous crown highlight
			ctx.fillStyle = `rgba(${highlightRgb}, ${alpha * 0.58})`;
			ctx.beginPath();
			ctx.ellipse(0, -r * 0.62, r * 0.2, r * 0.28, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
		}

		// Radiating stamen filaments + warm center
		ctx.strokeStyle = `rgba(${centerRgb}, ${alpha * 0.78})`;
		ctx.lineWidth = Math.max(0.75, r * 0.08);
		for (let i = 0; i < 8; i++) {
			const angle = ((Math.PI * 2) / 8) * i;
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(Math.cos(angle) * r * 0.34, Math.sin(angle) * r * 0.34);
			ctx.stroke();
		}

		ctx.fillStyle = `rgba(${isPeach ? palette.primaryRgb : centerRgb}, ${alpha * 0.95})`;
		ctx.beginPath();
		ctx.arc(0, 0, r * 0.19, 0, Math.PI * 2);
		ctx.fill();

		ctx.restore();
	}
}

/**
 * Vietnamese Tết: Single fluttering golden mai or blush peach petal drifting in the spring breeze.
 */
export class ApricotPetalParticle extends BaseDriftingParticle {
	private rotation: number;
	private readonly rotationSpeed: number;
	private flipPhase: number;
	private readonly flipSpeed: number;
	private readonly variety: 'mai' | 'dao';

	constructor(options: DriftingParticleOptions, variety: 'mai' | 'dao' = 'mai') {
		super(options);
		this.rotation = Math.random() * Math.PI * 2;
		this.rotationSpeed = (Math.random() - 0.5) * 0.042;
		this.flipPhase = Math.random() * Math.PI * 2;
		this.flipSpeed = 0.03 + Math.random() * 0.025;
		this.variety = variety;
	}

	override update(boundsWidth: number, boundsHeight: number, wind: IWindField): void {
		super.update(boundsWidth, boundsHeight, wind);
		this.rotation += this.rotationSpeed;
		this.flipPhase += this.flipSpeed;
	}

	draw(ctx: CanvasRenderingContext2D, palette: ISeasonPalette): void {
		const alpha = this.opacity * palette.opacityScale;
		const scaleX = 0.35 + Math.abs(Math.sin(this.flipPhase)) * 0.65;
		const rgb =
			this.variety === 'dao'
				? (palette.peachPrimaryRgb ?? palette.accentRgb)
				: palette.secondaryRgb;

		ctx.save();
		ctx.translate(this.x, this.y);
		ctx.rotate(this.rotation);
		ctx.scale(scaleX, 1);

		ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
		ctx.beginPath();
		ctx.moveTo(0, -this.radius);
		ctx.bezierCurveTo(
			this.radius * 0.85,
			-this.radius * 0.5,
			this.radius * 0.75,
			this.radius * 0.65,
			0,
			this.radius
		);
		ctx.bezierCurveTo(
			-this.radius * 0.75,
			this.radius * 0.65,
			-this.radius * 0.85,
			-this.radius * 0.5,
			0,
			-this.radius
		);
		ctx.closePath();
		ctx.fill();
		ctx.restore();
	}
}

/**
 * Short-lived festive burst particle (4-point starlight or golden mai / pink đào petal burst).
 */
export class SparkleBurstParticle implements IFestiveParticle {
	private x: number;
	private y: number;
	private vx: number;
	private vy: number;
	private readonly size: number;
	private life = 1;
	private readonly decay: number;
	private rotation: number;
	private readonly rotationSpeed: number;
	private readonly shape: 'star' | 'petal';
	private readonly tone: 'primary' | 'accent' | 'peach';

	constructor(
		originX: number,
		originY: number,
		shape: 'star' | 'petal' = 'star',
		tone?: 'primary' | 'accent' | 'peach'
	) {
		const angle = Math.random() * Math.PI * 2;
		const speed = 1.2 + Math.random() * 3.8;
		this.x = originX;
		this.y = originY;
		this.vx = Math.cos(angle) * speed;
		this.vy = Math.sin(angle) * speed - 1.25;
		this.size = shape === 'petal' ? 3.8 + Math.random() * 4.2 : 2.6 + Math.random() * 3.6;
		this.decay = 0.015 + Math.random() * 0.012;
		this.rotation = Math.random() * Math.PI * 2;
		this.rotationSpeed = (Math.random() - 0.5) * 0.12;
		this.shape = shape;
		this.tone = tone ?? (Math.random() > 0.45 ? 'accent' : 'primary');
	}

	isAlive(): boolean {
		return this.life > 0.02;
	}

	update(_boundsWidth: number, _boundsHeight: number, wind: IWindField): void {
		this.vx = this.vx * 0.96 + wind.ambientForceX * 0.04;
		this.vy = this.vy * 0.96 + 0.06;
		this.x += this.vx;
		this.y += this.vy;
		this.rotation += this.rotationSpeed;
		this.life = Math.max(0, this.life - this.decay);
	}

	draw(ctx: CanvasRenderingContext2D, palette: ISeasonPalette): void {
		const rgb =
			this.tone === 'peach'
				? (palette.peachPrimaryRgb ?? palette.accentRgb)
				: this.tone === 'accent'
					? palette.accentRgb
					: palette.primaryRgb;
		const alpha = this.life * (0.78 + palette.opacityScale * 0.22);
		const r = this.size * (0.45 + this.life * 0.55);

		ctx.save();
		ctx.translate(this.x, this.y);
		ctx.rotate(this.rotation);
		ctx.fillStyle = `rgba(${rgb}, ${alpha})`;

		if (this.shape === 'petal') {
			ctx.beginPath();
			ctx.ellipse(0, 0, r * 0.58, r, 0, 0, Math.PI * 2);
			ctx.fill();
		} else {
			ctx.beginPath();
			ctx.moveTo(0, -r);
			ctx.quadraticCurveTo(0, 0, r, 0);
			ctx.quadraticCurveTo(0, 0, 0, r);
			ctx.quadraticCurveTo(0, 0, -r, 0);
			ctx.quadraticCurveTo(0, 0, 0, -r);
			ctx.closePath();
			ctx.fill();
		}
		ctx.restore();
	}
}
