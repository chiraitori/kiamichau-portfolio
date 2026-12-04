/**
 * Interface Segregation & Dependency Inversion:
 * Minimal key-value storage contract decoupled from browser globals.
 */
export interface IKeyValueStorage {
	get(key: string): string | null;
	set(key: string, value: string): void;
	remove(key: string): void;
}

/**
 * Browser Web Storage adapter (localStorage or sessionStorage)
 * with safe handling of SSR and restricted-storage environments.
 */
export class BrowserWebStorage implements IKeyValueStorage {
	private readonly getStorage: () => Storage | null;

	constructor(kind: 'local' | 'session' = 'local') {
		this.getStorage = () => {
			if (typeof window === 'undefined') return null;
			return kind === 'local' ? window.localStorage : window.sessionStorage;
		};
	}

	get(key: string): string | null {
		try {
			return this.getStorage()?.getItem(key) ?? null;
		} catch {
			return null;
		}
	}

	set(key: string, value: string): void {
		try {
			this.getStorage()?.setItem(key, value);
		} catch {
			// Ignore storage quota or privacy-mode errors
		}
	}

	remove(key: string): void {
		try {
			this.getStorage()?.removeItem(key);
		} catch {
			// Ignore storage privacy-mode errors
		}
	}
}

/**
 * Liskov-substitutable in-memory storage for SSR, fallbacks, and unit testing.
 */
export class InMemoryStorage implements IKeyValueStorage {
	private readonly store = new Map<string, string>();

	get(key: string): string | null {
		return this.store.get(key) ?? null;
	}

	set(key: string, value: string): void {
		this.store.set(key, value);
	}

	remove(key: string): void {
		this.store.delete(key);
	}
}
