<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { Check } from 'phosphor-svelte';
	import { profileModel } from '$lib/data';
	import { clipboard, season, theme } from '$lib/services/container';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import MobileNav from '$lib/components/MobileNav.svelte';
	import SnowfallOverlay from '$lib/components/SnowfallOverlay.svelte';
	import TetPottedTree from '$lib/components/TetPottedTree.svelte';
	import './layout.css';

	let { children } = $props();

	const copiedEmail = $derived(clipboard.isCopied('email'));

	function copyEmail() {
		void clipboard.copy(profileModel.email, 'email');
	}

	onMount(() => {
		const cleanupSeason = season.init();
		const cleanupTheme = theme.init();
		return () => {
			cleanupSeason();
			cleanupTheme();
		};
	});
</script>

<div class="flex min-h-[100dvh] flex-col justify-between text-[var(--ink)] antialiased">
	<a
		href="#main-content"
		class="visually-hidden fixed top-3 left-3 z-50 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--on-accent)] shadow-lg"
	>
		Chuyển tới nội dung chính
	</a>

	<SnowfallOverlay />
	<Header onCopyEmail={copyEmail} {copiedEmail} />

	{#if copiedEmail}
		<div
			role="status"
			aria-live="polite"
			transition:fly={{ y: -12, duration: 200 }}
			class="pointer-events-none fixed top-20 left-1/2 z-50 flex max-w-[90vw] -translate-x-1/2 items-center justify-center gap-2 rounded-full border-[1.5px] border-emerald-500/30 bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--ink)] shadow-xl backdrop-blur-md"
		>
			<Check size={16} weight="bold" class="shrink-0 text-emerald-500" />
			<span class="truncate">
				Đã chép: <span class="font-bold text-[var(--accent)]">{profileModel.email}</span>
			</span>
		</div>
	{/if}

	<div class="flex flex-1 flex-col">
		{@render children()}
	</div>

	<Footer />
	<MobileNav />

	{#if season.isTet}
		<!-- Wide-Viewport Potted Cây Đào (Bottom-Left) & Cây Mai (Bottom-Right) -->
		<div
			aria-hidden="true"
			class="pointer-events-none fixed inset-x-0 bottom-0 z-20 hidden justify-between px-2 min-[1540px]:flex min-[1720px]:px-5"
		>
			<TetPottedTree
				variant="dao"
				idPrefix="corner-dao"
				className="h-44 w-36 drop-shadow-sm min-[1720px]:h-56 min-[1720px]:w-48"
			/>
			<TetPottedTree
				variant="mai"
				idPrefix="corner-mai"
				className="h-44 w-36 drop-shadow-sm min-[1720px]:h-56 min-[1720px]:w-48"
			/>
		</div>
	{/if}
</div>
