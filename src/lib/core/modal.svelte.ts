let cachedSupportsDisplayTransition: boolean | undefined;

/**
 * Reliable discrete display transition probe per modern-web-guidance `animate-to-from-top-layer`
 * (Firefox 129+ reports CSS.supports('transition-behavior', 'allow-discrete') = true
 * without actually transitioning `display`).
 */
function canTransitionDisplay(): boolean {
	if (cachedSupportsDisplayTransition !== undefined) return cachedSupportsDisplayTransition;
	if (
		typeof window === 'undefined' ||
		!window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
		!document.body
	) {
		return false;
	}

	const probe = document.createElement('div');
	probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
	document.body.appendChild(probe);
	void getComputedStyle(probe).display;
	probe.style.display = 'none';
	cachedSupportsDisplayTransition = getComputedStyle(probe).display === 'block';
	probe.remove();
	return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
	return (
		typeof window !== 'undefined' &&
		Boolean(window.CSS?.supports?.('overlay', 'auto')) &&
		canTransitionDisplay()
	);
}

function isPointerOutsideDialog(event: PointerEvent, dialog: HTMLDialogElement): boolean {
	const rect = dialog.getBoundingClientRect();
	return (
		event.clientX < rect.left ||
		event.clientX > rect.right ||
		event.clientY < rect.top ||
		event.clientY > rect.bottom
	);
}

/**
 * Single Responsibility:
 * Controls native `<dialog>` top-layer lifecycle (`showModal()`, `close()`, `closedby="any"` Safari
 * pointerdown+pointerup light-dismiss fallback, and top-layer exit animation fallback).
 */
export class ModalController {
	isOpen = $state(false);
	private dialogEl: HTMLDialogElement | null = null;

	attachDialog = (node: HTMLDialogElement): { destroy: () => void } => {
		this.dialogEl = node;

		const onClose = () => {
			node.removeAttribute('data-closing');
			node.returnValue = '';
			this.isOpen = false;
		};

		const onCancel = (event: Event) => {
			if (!supportsTopLayerExit()) {
				event.preventDefault();
				void this.close();
			}
		};

		node.addEventListener('close', onClose);
		node.addEventListener('cancel', onCancel);

		let removeLightDismissFallback = () => {};
		if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
			let pressedOutside = false;
			const onPointerDown = (event: PointerEvent) => {
				pressedOutside = isPointerOutsideDialog(event, node);
			};
			const onPointerUp = (event: PointerEvent) => {
				if (pressedOutside && isPointerOutsideDialog(event, node)) {
					void this.close();
				}
				pressedOutside = false;
			};

			node.addEventListener('pointerdown', onPointerDown);
			node.addEventListener('pointerup', onPointerUp);
			removeLightDismissFallback = () => {
				node.removeEventListener('pointerdown', onPointerDown);
				node.removeEventListener('pointerup', onPointerUp);
			};
		}

		return {
			destroy: () => {
				node.removeEventListener('close', onClose);
				node.removeEventListener('cancel', onCancel);
				removeLightDismissFallback();
				if (this.dialogEl === node) {
					this.dialogEl = null;
				}
			}
		};
	};

	open = (): void => {
		if (!this.dialogEl || this.dialogEl.open) return;
		this.dialogEl.removeAttribute('data-closing');
		this.dialogEl.showModal();
		this.isOpen = true;
	};

	close = async (): Promise<void> => {
		const dialog = this.dialogEl;
		if (!dialog || !dialog.open) return;

		if (!supportsTopLayerExit()) {
			if (dialog.hasAttribute('data-closing')) return;
			dialog.setAttribute('data-closing', '');
			const animations = dialog.getAnimations({ subtree: true });
			if (animations.length > 0) {
				await Promise.race([
					Promise.allSettled(animations.map((a) => a.finished)),
					new Promise((resolve) => setTimeout(resolve, 600))
				]);
			}
			if (!dialog.hasAttribute('data-closing')) return;
			dialog.removeAttribute('data-closing');
		}

		if (dialog.open) {
			dialog.close();
		}
	};
}
