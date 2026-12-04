export interface IWindField {
	readonly ambientForceX: number;
	getPointerForce(px: number, py: number): { readonly fx: number; readonly fy: number };
	step(): void;
	setPointer(x: number, y: number): void;
	clearPointer(): void;
	triggerGust(direction?: 1 | -1): void;
}

/**
 * Single Responsibility:
 * Simulates layered natural winter breeze, temporary snow flurry gusts,
 * and subtle pointer-proximity snow wake.
 */
export class WindField implements IWindField {
	private tick = 0;
	private gustVelocity = 0;
	private pointerX = -9999;
	private pointerY = -9999;
	private pointerVx = 0;
	private pointerActive = false;

	get ambientForceX(): number {
		const breeze = Math.sin(this.tick * 0.008) * 0.28 + Math.sin(this.tick * 0.019) * 0.14;
		return breeze + this.gustVelocity;
	}

	step(): void {
		this.tick += 1;
		this.gustVelocity *= 0.968;
		if (Math.abs(this.gustVelocity) < 0.01) {
			this.gustVelocity = 0;
		}
		this.pointerVx *= 0.85;
	}

	setPointer(x: number, y: number): void {
		if (this.pointerActive) {
			this.pointerVx = Math.max(-14, Math.min(14, x - this.pointerX));
		}
		this.pointerX = x;
		this.pointerY = y;
		this.pointerActive = true;
	}

	clearPointer(): void {
		this.pointerActive = false;
		this.pointerVx = 0;
	}

	triggerGust(direction?: 1 | -1): void {
		const dir = direction ?? (Math.random() > 0.5 ? 1 : -1);
		this.gustVelocity = dir * 3.8;
	}

	getPointerForce(px: number, py: number): { readonly fx: number; readonly fy: number } {
		if (!this.pointerActive) return { fx: 0, fy: 0 };

		const dx = px - this.pointerX;
		const dy = py - this.pointerY;
		const distSq = dx * dx + dy * dy;
		const radius = 115;

		if (distSq === 0 || distSq > radius * radius) {
			return { fx: 0, fy: 0 };
		}

		const dist = Math.sqrt(distSq);
		const influence = (1 - dist / radius) * 0.9;
		return {
			fx: (dx / dist) * influence * 0.95 + this.pointerVx * influence * 0.06,
			fy: (dy / dist) * influence * 0.35
		};
	}
}
