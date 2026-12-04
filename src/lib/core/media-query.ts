/**
 * Media query observer abstraction (DIP) decoupling controllers from `window.matchMedia`.
 */
export interface IMediaQueryMonitor {
	matches(query: string): boolean;
	subscribe(query: string, listener: (matches: boolean) => void): () => void;
}

export class BrowserMediaQueryMonitor implements IMediaQueryMonitor {
	matches(query: string): boolean {
		if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
			return false;
		}
		return window.matchMedia(query).matches;
	}

	subscribe(query: string, listener: (matches: boolean) => void): () => void {
		if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
			return () => {};
		}

		const mediaQuery = window.matchMedia(query);
		const onChange = (event: MediaQueryListEvent) => listener(event.matches);

		mediaQuery.addEventListener('change', onChange);
		return () => mediaQuery.removeEventListener('change', onChange);
	}
}
