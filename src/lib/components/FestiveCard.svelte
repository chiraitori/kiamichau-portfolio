<script lang="ts">
	import { fly } from 'svelte/transition';
	import { FESTIVE_CARD_COPY, type FestiveWish } from '$lib/domain/festive-wishes';
	import type { ActiveSeasonId } from '$lib/domain/season.types';
	import { createFestiveWishDeck, festiveEffects, season } from '$lib/services/container';
	import {
		Gift,
		Confetti,
		Flower,
		Sparkle,
		TreeEvergreen,
		Snowflake,
		ArrowsClockwise
	} from 'phosphor-svelte';

	let {
		compact = false
	}: {
		compact?: boolean;
	} = $props();

	const wishDeck = createFestiveWishDeck();

	let currentWish = $state<FestiveWish | null>(null);
	let lastSeason = $state<ActiveSeasonId | null>(null);
	let unwrapCount = $state(0);
	let isPopping = $state(false);
	let cardEl = $state<HTMLDivElement | null>(null);
	let popTimer: ReturnType<typeof setTimeout> | null = null;

	const activeSeason = $derived(season.activeSeason ?? 'christmas');
	const copy = $derived(FESTIVE_CARD_COPY[activeSeason]);

	$effect(() => {
		if (lastSeason !== null && lastSeason !== activeSeason) {
			currentWish = null;
			unwrapCount = 0;
		}
		lastSeason = activeSeason;
	});

	function triggerPop() {
		isPopping = true;
		if (popTimer !== null) clearTimeout(popTimer);
		popTimer = setTimeout(() => {
			isPopping = false;
		}, 460);
	}

	function unwrapWish(event?: MouseEvent) {
		currentWish = wishDeck.draw(activeSeason);
		unwrapCount += 1;
		triggerPop();

		if (event && event.clientX > 0 && event.clientY > 0) {
			festiveEffects.burstAtPoint(event.clientX, event.clientY, 24);
		} else {
			festiveEffects.burstAtElement(cardEl, 24);
		}

		if (activeSeason === 'newyear') {
			festiveEffects.triggerVolley(3);
		} else if (activeSeason === 'tet') {
			festiveEffects.triggerVolley(2);
			festiveEffects.triggerGust();
		} else {
			festiveEffects.triggerGust();
		}
	}

	function launchFireworks(event?: MouseEvent) {
		triggerPop();
		if (event && event.clientX > 0 && event.clientY > 0) {
			festiveEffects.burstAtPoint(event.clientX, event.clientY, 16);
		}
		festiveEffects.triggerVolley(4);
	}
</script>

{#if activeSeason === 'tet'}
	<!-- Southern Vietnamese Red Envelope (Bao Lì Xì Đỏ Son Miền Nam) -->
	<div
		bind:this={cardEl}
		class="relative overflow-hidden rounded-3xl border-[1.5px] border-[#f4c762]/60 bg-gradient-to-b from-[#a81c30] via-[#921627] to-[#74101e] text-[#fff8eb] shadow-[0_12px_28px_-14px_rgba(146,22,39,0.55)] {compact
			? 'p-4 sm:p-5'
			: 'p-5'}"
	>
		<!-- Delicate Embossed Gold Inner Frame -->
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-2 rounded-[18px] border border-[#f9d87f]/25"
		></div>

		{#if currentWish === null}
			<!-- Curved Red-Envelope Top Flap -->
			{#if !compact}
				<svg
					aria-hidden="true"
					class="pointer-events-none absolute inset-x-0 top-0 h-14 w-full"
					viewBox="0 0 320 56"
					preserveAspectRatio="none"
					fill="none"
				>
					<path d="M0 0 H320 V18 Q160 58 0 18 Z" fill="#821222" fill-opacity="0.72" />
					<path
						d="M0 17 Q160 56 320 17"
						stroke="#f5cb64"
						stroke-opacity="0.58"
						stroke-width="1.4"
					/>
				</svg>
			{/if}

			<!-- Faint Watermark Hoa Đào (Top-Left) & Hoa Mai (Bottom-Right) Accents -->
			<svg
				aria-hidden="true"
				class="pointer-events-none absolute -top-3 -left-3 h-20 w-20 text-[#ffb5cc]/14"
				viewBox="0 0 64 64"
				fill="currentColor"
			>
				<circle cx="32" cy="14" r="10.5" />
				<circle cx="49" cy="26.5" r="10.5" />
				<circle cx="42.5" cy="46.5" r="10.5" />
				<circle cx="21.5" cy="46.5" r="10.5" />
				<circle cx="15" cy="26.5" r="10.5" />
				<circle cx="32" cy="32" r="6" fill="#921627" />
			</svg>
			<svg
				aria-hidden="true"
				class="pointer-events-none absolute -right-4 -bottom-4 h-24 w-24 text-[#f9d776]/14"
				viewBox="0 0 64 64"
				fill="currentColor"
			>
				<circle cx="32" cy="14" r="10.5" />
				<circle cx="49" cy="26.5" r="10.5" />
				<circle cx="42.5" cy="46.5" r="10.5" />
				<circle cx="21.5" cy="46.5" r="10.5" />
				<circle cx="15" cy="26.5" r="10.5" />
				<circle cx="32" cy="32" r="6" fill="#74101e" />
			</svg>

			<div
				class="relative z-10 {compact
					? 'flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between'
					: 'space-y-3.5 pt-2 text-center'}"
			>
				<div class={compact ? 'flex items-center gap-3.5 text-left' : 'space-y-2.5'}>
					<!-- Embossed Gold Hoa Mai Wax Seal -->
					<div
						class="relative inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-full border-2 border-[#fff2bf]/80 bg-gradient-to-br from-[#ffe592] via-[#f2ba3a] to-[#c78516] shadow-[0_4px_14px_rgba(0,0,0,0.28)] {compact
							? ''
							: 'mx-auto'} {isPopping ? 'animate-gift-pop' : ''}"
					>
						<svg class="h-8 w-8" viewBox="0 0 36 36" fill="none" aria-hidden="true">
							<g fill="#8c1525">
								<path d="M18 16 C14.5 11.5 14.8 5.2 18 5.2 C21.2 5.2 21.5 11.5 18 16 Z" />
								<path
									d="M18 16 C14.5 11.5 14.8 5.2 18 5.2 C21.2 5.2 21.5 11.5 18 16 Z"
									transform="rotate(72 18 18)"
								/>
								<path
									d="M18 16 C14.5 11.5 14.8 5.2 18 5.2 C21.2 5.2 21.5 11.5 18 16 Z"
									transform="rotate(144 18 18)"
								/>
								<path
									d="M18 16 C14.5 11.5 14.8 5.2 18 5.2 C21.2 5.2 21.5 11.5 18 16 Z"
									transform="rotate(216 18 18)"
								/>
								<path
									d="M18 16 C14.5 11.5 14.8 5.2 18 5.2 C21.2 5.2 21.5 11.5 18 16 Z"
									transform="rotate(288 18 18)"
								/>
							</g>
							<circle cx="18" cy="18" r="2.8" fill="#ffe699" />
						</svg>
					</div>

					<div class="space-y-0.5">
						<p
							class="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-[#fff8e7] {compact
								? ''
								: 'justify-center'}"
						>
							<span>{copy.title}</span>
							<span
								class="rounded-full bg-[#ffe28a]/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#ffe28a]"
							>
								{season.targetYear}
							</span>
						</p>
						<p class="text-xs leading-relaxed text-[#fce8c2]">
							{copy.subtitle}
						</p>
					</div>
				</div>

				<button
					type="button"
					onclick={(e) => unwrapWish(e)}
					class="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#ffe286] to-[#f2b738] px-4 py-2 text-xs font-extrabold text-[#4d0c16] shadow-md transition-all hover:brightness-105 active:scale-95 {compact
						? 'self-start sm:self-center'
						: 'w-full'}"
				>
					<Sparkle size={14} weight="fill" />
					<span>{copy.openActionLabel}</span>
				</button>
			</div>
		{:else}
			{#key unwrapCount}
				<!-- Pulled-Out Cream-Gold Fortune Slip Inside Red Envelope -->
				<div
					in:fly={{ y: 12, duration: 240 }}
					class="relative z-10 space-y-3 rounded-2xl border border-[#e9bd5c]/55 bg-[#fffaf0] p-4 text-[#3b1c24] shadow-sm dark:border-[#f5c969]/35 dark:bg-[#2a171f] dark:text-[#fff4e6] {compact
						? 'text-left'
						: 'text-center'}"
				>
					<div class="flex items-center justify-between gap-2">
						<span
							class="inline-flex items-center gap-1.5 rounded-full border border-[#bf3648]/25 bg-[#bf3648]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#9c1d2e] dark:border-[#f5c969]/30 dark:bg-[#f5c969]/12 dark:text-[#fbd271]"
						>
							<Flower size={11} weight="fill" class="text-amber-500 dark:text-amber-300" />
							<span>{currentWish.tag}</span>
						</span>
						<span class="font-mono text-[10px] text-[#7c535d] dark:text-[#d5b8c0]">
							Lộc #{unwrapCount}
						</span>
					</div>

					{#if currentWish.bonusLabel}
						<div
							class="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/45 bg-amber-100/75 px-3 py-1 text-xs font-extrabold text-[#941b2c] dark:border-amber-300/25 dark:bg-amber-400/12 dark:text-[#ffe08a] {compact
								? ''
								: 'mx-auto'}"
						>
							<Sparkle size={12} weight="fill" class="text-amber-600 dark:text-amber-300" />
							<span>{currentWish.bonusLabel}</span>
						</div>
					{/if}

					<p
						class="font-handwritten text-[15px] leading-relaxed text-[#381a22] dark:text-[#fff5e8]"
					>
						"{currentWish.message}"
					</p>

					<div
						class="flex items-center justify-between border-t border-[#e8d5c0] pt-2.5 text-[11px] dark:border-[#53303d]"
					>
						<span class="font-bold text-[#a31d30] dark:text-[#f8cd6c]">
							{currentWish.signature}
						</span>
						<button
							type="button"
							onclick={(e) => unwrapWish(e)}
							class="inline-flex cursor-pointer items-center gap-1 font-bold text-[#7c4d57] transition-colors hover:text-[#a31d30] dark:text-[#dfbfc8] dark:hover:text-[#ffe08a]"
						>
							<ArrowsClockwise size={12} weight="bold" />
							<span>{copy.redrawActionLabel}</span>
						</button>
					</div>
				</div>
			{/key}
		{/if}
	</div>
{:else if activeSeason === 'newyear'}
	<!-- Midnight Champagne New Year Eve Card + Interactive Fireworks Launcher -->
	<div
		bind:this={cardEl}
		class="relative overflow-hidden rounded-3xl border-[1.5px] border-[#f4c96b]/45 bg-gradient-to-br from-[#271b2d] via-[#1d1424] to-[#2c1a2e] text-[#faf1f6] shadow-[0_12px_28px_-14px_rgba(31,20,36,0.55)] {compact
			? 'p-4 sm:p-5'
			: 'p-5'}"
	>
		<!-- Shimmer Gold Top Accent -->
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#f7cf72] to-transparent"
		></div>

		<!-- Subtle Editorial Year Watermark -->
		<div
			aria-hidden="true"
			class="pointer-events-none absolute -top-2 right-2 font-mono text-5xl font-black tracking-tighter text-[#f6cc6d]/[0.09] select-none"
		>
			{season.targetYear}
		</div>

		<!-- Corner 4-Point Champagne Starburst -->
		<svg
			aria-hidden="true"
			class="pointer-events-none absolute bottom-2 left-2 h-8 w-8 text-[#f6cc6d]/20"
			viewBox="0 0 24 24"
			fill="currentColor"
		>
			<path d="M12 1 L14.2 9.8 L23 12 L14.2 14.2 L12 23 L9.8 14.2 L1 12 L9.8 9.8 Z" />
		</svg>

		{#if currentWish === null}
			<div
				class="relative z-10 {compact
					? 'flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between'
					: 'space-y-3.5 text-center'}"
			>
				<div class={compact ? 'flex items-center gap-3.5 text-left' : 'space-y-2'}>
					<div
						class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#f5cb6a]/40 bg-[#f5cb6a]/12 text-[#fad67d] shadow-xs {compact
							? ''
							: 'mx-auto'}"
					>
						<Confetti size={22} weight="duotone" class={isPopping ? 'animate-gift-pop' : ''} />
					</div>
					<div class="space-y-0.5">
						<p
							class="flex items-center gap-1.5 text-xs font-extrabold text-[#fff6fa] {compact
								? ''
								: 'justify-center'}"
						>
							<Sparkle size={13} weight="fill" class="text-[#fad67d]" />
							<span>{copy.title}</span>
							<span
								class="rounded-full border border-[#f5cb6a]/35 bg-[#f5cb6a]/12 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#fad67d]"
							>
								{season.targetYear}
							</span>
						</p>
						<p class="text-xs leading-relaxed text-[#d7c4d0]">
							{copy.subtitle}
						</p>
					</div>
				</div>

				<div class="flex flex-wrap items-center gap-2 {compact ? '' : 'flex-col'}">
					<button
						type="button"
						onclick={(e) => unwrapWish(e)}
						class="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#f8d57e] to-[#e9b64c] px-4 py-2 text-xs font-extrabold text-[#241320] shadow-md transition-all hover:brightness-105 active:scale-95 {compact
							? ''
							: 'w-full'}"
					>
						<Sparkle size={14} weight="fill" />
						<span>{copy.openActionLabel}</span>
					</button>
					<button
						type="button"
						onclick={(e) => launchFireworks(e)}
						class="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#f5cb6a]/40 bg-[#f5cb6a]/10 px-4 py-1.5 text-[11px] font-bold text-[#fce2a0] transition-colors hover:bg-[#f5cb6a]/20 active:scale-95 {compact
							? ''
							: 'w-full'}"
					>
						<Confetti size={13} weight="bold" />
						<span>Bắn pháo hoa</span>
					</button>
				</div>
			</div>
		{:else}
			{#key unwrapCount}
				<div
					in:fly={{ y: 10, duration: 220 }}
					class="relative z-10 space-y-3 {compact ? 'text-left' : 'text-center'}"
				>
					<div class="flex items-center justify-between gap-2">
						<span
							class="inline-flex items-center gap-1.5 rounded-full border border-[#f5cb6a]/35 bg-[#f5cb6a]/12 px-2.5 py-0.5 text-[10px] font-bold text-[#fad67d]"
						>
							<Sparkle size={11} weight="fill" />
							<span>{currentWish.bonusLabel ?? currentWish.tag}</span>
						</span>
						<span class="font-mono text-[10px] text-[#cbb6c4]">
							#{unwrapCount}
						</span>
					</div>

					<p class="font-handwritten text-[15px] leading-relaxed text-[#fff5f9]">
						"{currentWish.message}"
					</p>

					<div
						class="flex flex-wrap items-center justify-between gap-2 border-t border-[#f5cb6a]/20 pt-2.5 text-[11px]"
					>
						<span class="font-bold text-[#f7cf72]">{currentWish.signature}</span>
						<div class="flex items-center gap-3">
							<button
								type="button"
								onclick={(e) => launchFireworks(e)}
								class="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#fce2a0] transition-colors hover:text-white"
							>
								<Confetti size={12} weight="bold" />
								<span>Bắn pháo</span>
							</button>
							<button
								type="button"
								onclick={(e) => unwrapWish(e)}
								class="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#d7c4d0] transition-colors hover:text-[#fad67d]"
							>
								<ArrowsClockwise size={12} weight="bold" />
								<span>{copy.redrawActionLabel}</span>
							</button>
						</div>
					</div>
				</div>
			{/key}
		{/if}
	</div>
{:else}
	<!-- Christmas Cozy Nordic-Rose Gift Card -->
	<div
		bind:this={cardEl}
		class="relative overflow-hidden rounded-3xl border-[1.5px] border-[var(--line)] bg-[var(--surface)] shadow-[4px_4px_0px_0px_rgba(var(--shadow-color),0.03)] transition-colors {compact
			? 'p-4 sm:p-5'
			: 'p-5'}"
	>
		<!-- Seasonal Top Ribbon Trim -->
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--festive-pine)]/70 via-[var(--accent)]/85 to-[var(--festive-gold)]/75"
		></div>

		{#if currentWish === null}
			<div
				class={compact
					? 'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'
					: 'space-y-3.5 text-center'}
			>
				<div class={compact ? 'flex items-center gap-3.5 text-left' : 'space-y-2'}>
					<div
						class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--accent-soft)] text-[var(--accent)] shadow-xs {compact
							? ''
							: 'mx-auto'}"
					>
						<Gift size={22} weight="duotone" class={isPopping ? 'animate-gift-pop' : ''} />
					</div>
					<div class="space-y-0.5">
						<p
							class="flex items-center gap-1.5 text-xs font-bold text-[var(--ink)] {compact
								? ''
								: 'justify-center'}"
						>
							<TreeEvergreen size={13} weight="fill" class="text-[var(--festive-pine)]" />
							<span>{copy.title}</span>
						</p>
						<p class="text-xs leading-relaxed text-[var(--ink-muted)]">
							{copy.subtitle}
						</p>
					</div>
				</div>

				<button
					type="button"
					onclick={(e) => unwrapWish(e)}
					class="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--on-accent)] shadow-sm transition-all hover:opacity-95 active:scale-95 {compact
						? 'self-start sm:self-center'
						: 'w-full'}"
				>
					<Sparkle size={14} weight="fill" />
					<span>{copy.openActionLabel}</span>
				</button>
			</div>
		{:else}
			{#key unwrapCount}
				<div
					in:fly={{ y: 8, duration: 220 }}
					class="space-y-3 {compact ? 'text-left' : 'text-center'}"
				>
					<div class="flex items-center justify-between gap-2">
						<span
							class="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--page)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--accent)]"
						>
							<Snowflake size={11} weight="bold" />
							<span>{currentWish.tag}</span>
						</span>
						<span class="font-mono text-[10px] text-[var(--ink-muted)]">
							#{unwrapCount}
						</span>
					</div>

					<p class="font-handwritten text-[15px] leading-relaxed text-[var(--ink)]">
						"{currentWish.message}"
					</p>

					<div
						class="flex items-center justify-between border-t border-[var(--line)] pt-2.5 text-[11px]"
					>
						<span class="font-semibold text-[var(--accent)]">{currentWish.signature}</span>
						<button
							type="button"
							onclick={(e) => unwrapWish(e)}
							class="inline-flex cursor-pointer items-center gap-1 font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
						>
							<ArrowsClockwise size={12} weight="bold" />
							<span>{copy.redrawActionLabel}</span>
						</button>
					</div>
				</div>
			{/key}
		{/if}
	</div>
{/if}
