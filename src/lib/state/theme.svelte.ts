import type { IMediaQueryMonitor } from '$lib/core/media-query';
import type { IKeyValueStorage } from '$lib/core/storage';

const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)';
type StoredTheme = 'light' | 'dark';

/**
 * Single Responsibility + Dependency Inversion:
 * Follows modern-web-guidance `dark-mode-toggle`:
 * - Syncs `<meta name="color-scheme">` (`light dark`, `light`, or `dark`)
 * - Reverts to system preference by removing storage when toggling back to OS scheme
 * - Syncs cross-tab via `storage` event without retroactively clearing pinned overrides
 */
export class ThemeController {
	private readonly storage: IKeyValueStorage;
	private readonly mediaMonitor: IMediaQueryMonitor;
	private readonly storageKey: string;

	isDark = $state(false);

	constructor(storage: IKeyValueStorage, mediaMonitor: IMediaQueryMonitor, storageKey = 'theme') {
		this.storage = storage;
		this.mediaMonitor = mediaMonitor;
		this.storageKey = storageKey;
		this.isDark = this.resolveCurrentDarkState();
	}

	private readStoredOverride(): StoredTheme | null {
		const raw = this.storage.get(this.storageKey);
		return raw === 'dark' || raw === 'light' ? raw : null;
	}

	private resolveCurrentDarkState(): boolean {
		const stored = this.readStoredOverride();
		if (stored) return stored === 'dark';
		if (typeof document !== 'undefined' && document.documentElement) {
			if (document.documentElement.classList.contains('dark')) return true;
		}
		return this.mediaMonitor.matches(DARK_MEDIA_QUERY);
	}

	private syncDocument(override: StoredTheme | null, isDark: boolean): void {
		if (typeof document === 'undefined') return;
		document.documentElement?.classList.toggle('dark', isDark);

		const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
		if (meta) {
			meta.content = override ?? 'light dark';
		}
	}

	init(): () => void {
		const stored = this.readStoredOverride();
		this.isDark = stored ? stored === 'dark' : this.mediaMonitor.matches(DARK_MEDIA_QUERY);
		this.syncDocument(stored, this.isDark);

		const unsubMedia = this.mediaMonitor.subscribe(DARK_MEDIA_QUERY, (matches) => {
			if (!this.readStoredOverride()) {
				this.isDark = matches;
				this.syncDocument(null, matches);
			}
		});

		if (typeof window === 'undefined') return unsubMedia;

		const onStorage = (event: StorageEvent) => {
			if (event.key !== this.storageKey) return;
			const nextStored = this.readStoredOverride();
			this.isDark = nextStored
				? nextStored === 'dark'
				: this.mediaMonitor.matches(DARK_MEDIA_QUERY);
			this.syncDocument(nextStored, this.isDark);
		};

		window.addEventListener('storage', onStorage);
		return () => {
			unsubMedia();
			window.removeEventListener('storage', onStorage);
		};
	}

	toggle(): void {
		const target: StoredTheme = this.isDark ? 'light' : 'dark';
		const systemScheme: StoredTheme = this.mediaMonitor.matches(DARK_MEDIA_QUERY)
			? 'dark'
			: 'light';

		this.isDark = target === 'dark';

		if (target === systemScheme) {
			// User toggled back to OS default: clear override so system preference resumes
			this.storage.remove(this.storageKey);
			this.syncDocument(null, this.isDark);
		} else {
			this.storage.set(this.storageKey, target);
			this.syncDocument(target, this.isDark);
		}
	}
}
