export type FestiveEffectEvent =
	| { readonly type: 'burst'; readonly x: number; readonly y: number; readonly count?: number }
	| { readonly type: 'gust'; readonly direction?: 1 | -1 }
	| { readonly type: 'volley'; readonly bursts?: number };

export type FestiveEffectListener = (event: FestiveEffectEvent) => void;

export interface IFestiveEffectBus {
	emit(event: FestiveEffectEvent): void;
	subscribe(listener: FestiveEffectListener): () => void;
}

/**
 * Dependency Inversion & Observer Pattern:
 * Decouples interactive UI triggers (gift box, li xi, fairy lights, countdown) from Canvas engine.
 */
export class FestiveEffectBus implements IFestiveEffectBus {
	private readonly listeners = new Set<FestiveEffectListener>();

	emit(event: FestiveEffectEvent): void {
		for (const listener of this.listeners) {
			listener(event);
		}
	}

	subscribe(listener: FestiveEffectListener): () => void {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}

	burstAtElement(element: HTMLElement | null, count = 18): void {
		if (!element) return;
		const rect = element.getBoundingClientRect();
		this.emit({
			type: 'burst',
			x: rect.left + rect.width / 2,
			y: rect.top + rect.height / 2,
			count
		});
	}

	burstAtPoint(x: number, y: number, count = 16): void {
		this.emit({ type: 'burst', x, y, count });
	}

	triggerGust(direction?: 1 | -1): void {
		this.emit({ type: 'gust', direction });
	}

	triggerVolley(bursts = 3): void {
		this.emit({ type: 'volley', bursts });
	}
}
