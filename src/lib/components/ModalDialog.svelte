<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ModalController } from '$lib/core/modal.svelte';

	let {
		controller,
		labelledBy,
		maxWidthClass = 'max-w-lg',
		surfaceClass = 'rounded-2xl',
		header,
		children,
		footer
	}: {
		controller: ModalController;
		labelledBy: string;
		maxWidthClass?: string;
		surfaceClass?: string;
		header: Snippet;
		children: Snippet;
		footer?: Snippet;
	} = $props();

	const nativeAttrs = { closedby: 'any' } as Record<string, string>;
</script>

<!-- Native <dialog> opened via showModal(): provides inert page, focus containment, Esc, and focus return -->
<dialog
	use:controller.attachDialog
	{...nativeAttrs}
	aria-labelledby={labelledBy}
	class="native-modal m-auto w-[calc(100%-1.5rem)] overflow-hidden border border-[var(--line)] bg-[var(--surface)] p-0 text-[var(--ink)] shadow-2xl {maxWidthClass} {surfaceClass}"
>
	{@render header()}
	{@render children()}
	{#if footer}
		{@render footer()}
	{/if}
</dialog>
