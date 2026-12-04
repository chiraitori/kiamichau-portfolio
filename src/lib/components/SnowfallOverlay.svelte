<script lang="ts">
	import { onMount } from 'svelte';
	import { BrowserMediaQueryMonitor } from '$lib/core/media-query';
	import { ThemeSeasonPaletteResolver } from '$lib/graphics/snow-palette';
	import { FestiveCanvasEngine } from '$lib/graphics/snowfall-engine';
	import { festiveEffects, season, theme } from '$lib/services/container';

	let canvasEl = $state<HTMLCanvasElement | null>(null);
	let engine: FestiveCanvasEngine | null = null;

	onMount(() => {
		if (!canvasEl) return;

		const paletteResolver = new ThemeSeasonPaletteResolver(() => theme.isDark);
		engine = new FestiveCanvasEngine(
			canvasEl,
			paletteResolver,
			new BrowserMediaQueryMonitor(),
			festiveEffects
		);
		const cleanup = engine.mount(season.activeSeason);

		return () => {
			cleanup();
			engine = null;
		};
	});

	$effect(() => {
		engine?.setSeason(season.activeSeason);
	});
</script>

<canvas
	bind:this={canvasEl}
	aria-hidden="true"
	class="pointer-events-none fixed inset-0 z-30 h-full w-full transition-opacity duration-500 {season.isActive
		? 'opacity-100'
		: 'opacity-0'}"
></canvas>
