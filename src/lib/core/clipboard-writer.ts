/**
 * Strategy & Open/Closed Principle:
 * Pluggable clipboard writing strategies that never throw on failure.
 */
export interface IClipboardWriter {
	write(text: string): Promise<boolean>;
}

export class NavigatorClipboardWriter implements IClipboardWriter {
	async write(text: string): Promise<boolean> {
		if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
			return false;
		}

		try {
			await navigator.clipboard.writeText(text);
			return true;
		} catch {
			return false;
		}
	}
}

export class TextareaFallbackClipboardWriter implements IClipboardWriter {
	async write(text: string): Promise<boolean> {
		if (typeof document === 'undefined') {
			return false;
		}

		try {
			const textarea = document.createElement('textarea');
			textarea.value = text;
			textarea.setAttribute('readonly', '');
			textarea.style.position = 'fixed';
			textarea.style.opacity = '0';
			document.body.appendChild(textarea);
			textarea.select();
			const ok = document.execCommand('copy');
			document.body.removeChild(textarea);
			return ok;
		} catch {
			return false;
		}
	}
}

/**
 * Chain-of-responsibility composite writer trying strategies in priority order.
 */
export class CompositeClipboardWriter implements IClipboardWriter {
	private readonly writers: readonly IClipboardWriter[];

	constructor(writers: readonly IClipboardWriter[]) {
		this.writers = writers;
	}

	async write(text: string): Promise<boolean> {
		for (const writer of this.writers) {
			if (await writer.write(text)) {
				return true;
			}
		}
		return false;
	}
}
