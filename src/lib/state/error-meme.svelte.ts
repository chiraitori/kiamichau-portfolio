import type { IKeyValueStorage } from '$lib/core/storage';
import type { ErrorMeme } from '$lib/domain/error-meme';

/**
 * Single Responsibility + Dependency Inversion:
 * Rotates and persists error meme index independently of the error page template.
 */
export class ErrorMemeRotator {
	private readonly memes: readonly ErrorMeme[];
	private readonly storage: IKeyValueStorage;
	private readonly storageKey: string;

	index = $state(0);

	constructor(
		memes: readonly ErrorMeme[],
		storage: IKeyValueStorage,
		storageKey = 'kiami_404_meme_idx'
	) {
		this.memes = memes;
		this.storage = storage;
		this.storageKey = storageKey;
	}

	get current(): ErrorMeme {
		return this.memes[this.index] ?? this.memes[0];
	}

	init(): void {
		const saved = this.storage.get(this.storageKey);
		const parsed = saved !== null ? Number.parseInt(saved, 10) : Number.NaN;
		const nextIndex = !Number.isNaN(parsed)
			? (parsed + 1) % this.memes.length
			: Math.floor(Math.random() * this.memes.length);

		this.index = nextIndex;
		this.storage.set(this.storageKey, nextIndex.toString());
	}

	next(): void {
		this.index = (this.index + 1) % this.memes.length;
		this.storage.set(this.storageKey, this.index.toString());
	}
}
