import type { IClipboardWriter } from '$lib/core/clipboard-writer';

export type CopyField = 'email' | 'stk' | 'name';

/**
 * Single Responsibility + Dependency Inversion:
 * Manages reactive feedback state & auto-reset timer, delegating actual copy I/O to IClipboardWriter.
 */
export class ClipboardController {
	copiedField = $state<CopyField | null>(null);
	private timeoutId: ReturnType<typeof setTimeout> | null = null;
	private readonly writer: IClipboardWriter;
	private readonly feedbackDurationMs: number;

	constructor(writer: IClipboardWriter, feedbackDurationMs = 2000) {
		this.writer = writer;
		this.feedbackDurationMs = feedbackDurationMs;
	}

	async copy(text: string, field: CopyField): Promise<boolean> {
		const ok = await this.writer.write(text);
		if (!ok) return false;

		this.copiedField = field;
		if (this.timeoutId !== null) {
			clearTimeout(this.timeoutId);
		}
		this.timeoutId = setTimeout(() => {
			if (this.copiedField === field) {
				this.copiedField = null;
			}
			this.timeoutId = null;
		}, this.feedbackDurationMs);

		return true;
	}

	isCopied(field: CopyField): boolean {
		return this.copiedField === field;
	}
}
