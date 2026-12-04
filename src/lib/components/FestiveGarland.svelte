<script lang="ts">
	import type { ActiveSeasonId } from '$lib/domain/season.types';
	import { festiveEffects, season } from '$lib/services/container';

	interface OrnamentNode {
		readonly id: number;
		readonly dropPx: number;
		readonly durationSec: number;
		readonly delaySec: number;
		readonly hideOnMobile?: boolean;
		readonly variant: number;
	}

	const NODES: readonly OrnamentNode[] = [
		{ id: 0, dropPx: 4, durationSec: 3.1, delaySec: 0.0, variant: 0 },
		{ id: 1, dropPx: 10, durationSec: 3.6, delaySec: 0.4, variant: 1, hideOnMobile: true },
		{ id: 2, dropPx: 13, durationSec: 2.9, delaySec: 0.9, variant: 2 },
		{ id: 3, dropPx: 9, durationSec: 3.4, delaySec: 1.4, variant: 3, hideOnMobile: true },
		{ id: 4, dropPx: 4, durationSec: 3.2, delaySec: 0.2, variant: 0 },
		{ id: 5, dropPx: 10, durationSec: 3.7, delaySec: 1.1, variant: 1, hideOnMobile: true },
		{ id: 6, dropPx: 13, durationSec: 3.0, delaySec: 0.6, variant: 2 },
		{ id: 7, dropPx: 9, durationSec: 3.5, delaySec: 1.7, variant: 3, hideOnMobile: true },
		{ id: 8, dropPx: 4, durationSec: 2.8, delaySec: 0.8, variant: 0 },
		{ id: 9, dropPx: 10, durationSec: 3.3, delaySec: 1.5, variant: 1, hideOnMobile: true },
		{ id: 10, dropPx: 13, durationSec: 3.6, delaySec: 0.3, variant: 2 },
		{ id: 11, dropPx: 9, durationSec: 3.1, delaySec: 1.2, variant: 3, hideOnMobile: true },
		{ id: 12, dropPx: 4, durationSec: 3.4, delaySec: 0.7, variant: 0 }
	];

	const BULB_PALETTES: Readonly<
		Record<Exclude<ActiveSeasonId, 'tet'>, readonly { color: string; glow: string }[]>
	> = {
		christmas: [
			{ color: '#f2c46d', glow: 'rgba(242, 196, 109, 0.55)' },
			{ color: '#d95875', glow: 'rgba(217, 88, 117, 0.5)' },
			{ color: '#58a880', glow: 'rgba(88, 168, 128, 0.48)' },
			{ color: '#f4e6ef', glow: 'rgba(244, 230, 239, 0.55)' }
		],
		newyear: [
			{ color: '#f5cc6c', glow: 'rgba(245, 204, 108, 0.6)' },
			{ color: '#f7e9c8', glow: 'rgba(247, 233, 200, 0.55)' },
			{ color: '#e592b0', glow: 'rgba(229, 146, 176, 0.52)' },
			{ color: '#f5cc6c', glow: 'rgba(245, 204, 108, 0.6)' }
		]
	};

	let swingingId = $state<number | null>(null);
	let swingTimer: ReturnType<typeof setTimeout> | null = null;

	function pokeOrnament(nodeId: number, event: MouseEvent, withGust: boolean) {
		swingingId = nodeId;
		if (swingTimer !== null) clearTimeout(swingTimer);
		swingTimer = setTimeout(() => {
			if (swingingId === nodeId) swingingId = null;
		}, 760);

		festiveEffects.burstAtPoint(event.clientX, event.clientY, withGust ? 16 : 7);
		if (withGust) {
			if (season.isNewYear) {
				festiveEffects.triggerVolley(1);
			} else if (season.isTet) {
				festiveEffects.triggerVolley(1);
				festiveEffects.triggerGust(nodeId % 2 === 0 ? 1 : -1);
			} else {
				festiveEffects.triggerGust(nodeId % 2 === 0 ? 1 : -1);
			}
		}
	}
</script>

{#if season.activeSeason}
	{@const currentSeason = season.activeSeason}
	<!-- Purely decorative garland (no interactive buttons inside aria-hidden per WCAG) -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-x-0 top-full z-30 overflow-visible select-none"
	>
		<div class="relative mx-auto h-7 max-w-[1320px] px-4 sm:px-6 lg:px-8">
			<!-- Draped Wire -->
			<svg
				class="h-4 w-full opacity-85 {currentSeason === 'tet'
					? 'text-[var(--festive-crimson)]/70'
					: 'text-[var(--line)]'}"
				viewBox="0 0 1200 18"
				preserveAspectRatio="none"
				fill="none"
			>
				<path
					d="M0 2 Q150 17 300 2 Q450 17 600 2 Q750 17 900 2 Q1050 17 1200 2"
					stroke="currentColor"
					stroke-width="1.35"
					stroke-linecap="round"
				/>
			</svg>

			<!-- Hanging Seasonal Ornaments -->
			<div class="absolute inset-x-6 top-0 flex items-start justify-between sm:inset-x-10">
				{#each NODES as node (node.id)}
					<span
						role="presentation"
						onclick={(e) => pokeOrnament(node.id, e, true)}
						onmouseenter={(e) => pokeOrnament(node.id, e, false)}
						style="margin-top: {node.dropPx}px;"
						class="pointer-events-auto relative flex cursor-pointer flex-col items-center p-1 transition-transform hover:scale-125 {node.hideOnMobile
							? 'hidden sm:flex'
							: 'flex'} {swingingId === node.id ? 'animate-ornament-swing' : ''}"
					>
						{#if currentSeason === 'tet'}
							{#if node.id % 4 === 0}
								<!-- Southern Vietnamese 5-Petal Golden Hoa Mai Blossom -->
								<svg
									class="animate-fairy-breathe h-4.5 w-4.5 drop-shadow-xs"
									style="--bulb-duration: {node.durationSec}s; --bulb-delay: {node.delaySec}s;"
									viewBox="0 0 28 28"
									fill="none"
								>
									<g transform="translate(14 14)">
										<path
											d="M0 -1.5 C-4 -5.5, -4 -11.5, 0 -12 C4 -11.5, 4 -5.5, 0 -1.5 Z"
											fill="#f7be26"
										/>
										<path
											d="M0 -1.5 C-4 -5.5, -4 -11.5, 0 -12 C4 -11.5, 4 -5.5, 0 -1.5 Z"
											fill="#ffd954"
											transform="rotate(72)"
										/>
										<path
											d="M0 -1.5 C-4 -5.5, -4 -11.5, 0 -12 C4 -11.5, 4 -5.5, 0 -1.5 Z"
											fill="#f7be26"
											transform="rotate(144)"
										/>
										<path
											d="M0 -1.5 C-4 -5.5, -4 -11.5, 0 -12 C4 -11.5, 4 -5.5, 0 -1.5 Z"
											fill="#ffd954"
											transform="rotate(216)"
										/>
										<path
											d="M0 -1.5 C-4 -5.5, -4 -11.5, 0 -12 C4 -11.5, 4 -5.5, 0 -1.5 Z"
											fill="#f4b31c"
											transform="rotate(288)"
										/>
										<circle cx="0" cy="0" r="2.7" fill="#c44f15" />
										<circle cx="0" cy="0" r="1.2" fill="#ffe794" />
									</g>
								</svg>
							{:else if node.id % 4 === 1}
								<!-- Ribbed Red Lacquer Lantern with Gold Tassel -->
								<svg
									class="animate-fairy-breathe h-5 w-4 drop-shadow-xs"
									style="--bulb-duration: {node.durationSec}s; --bulb-delay: {node.delaySec}s;"
									viewBox="0 0 18 24"
									fill="none"
								>
									<rect x="6" y="1" width="6" height="2" rx="0.8" fill="#f0b634" />
									<ellipse cx="9" cy="9.5" rx="6.5" ry="6.6" fill="#c82336" />
									<ellipse cx="9" cy="9.5" rx="3.2" ry="6.4" stroke="#f7cc58" stroke-width="0.85" />
									<line x1="9" y1="3" x2="9" y2="16" stroke="#f7cc58" stroke-width="0.7" />
									<rect x="6.5" y="16" width="5" height="1.8" rx="0.6" fill="#f0b634" />
									<line
										x1="9"
										y1="17.8"
										x2="9"
										y2="23"
										stroke="#f7cc58"
										stroke-width="1.35"
										stroke-linecap="round"
									/>
								</svg>
							{:else if node.id % 4 === 2}
								<!-- Northern Vietnamese 5-Petal Soft Pink Hoa Đào Blossom -->
								<svg
									class="animate-fairy-breathe h-4.5 w-4.5 drop-shadow-xs"
									style="--bulb-duration: {node.durationSec}s; --bulb-delay: {node.delaySec}s;"
									viewBox="0 0 28 28"
									fill="none"
								>
									<g transform="translate(14 14)">
										<path
											d="M0 -1.5 C-4.3 -5.2, -4.5 -11.4, 0 -11.8 C4.5 -11.4, 4.3 -5.2, 0 -1.5 Z"
											fill="#f68fb0"
										/>
										<path
											d="M0 -1.5 C-4.3 -5.2, -4.5 -11.4, 0 -11.8 C4.5 -11.4, 4.3 -5.2, 0 -1.5 Z"
											fill="#ffb6ce"
											transform="rotate(72)"
										/>
										<path
											d="M0 -1.5 C-4.3 -5.2, -4.5 -11.4, 0 -11.8 C4.5 -11.4, 4.3 -5.2, 0 -1.5 Z"
											fill="#f68fb0"
											transform="rotate(144)"
										/>
										<path
											d="M0 -1.5 C-4.3 -5.2, -4.5 -11.4, 0 -11.8 C4.5 -11.4, 4.3 -5.2, 0 -1.5 Z"
											fill="#ffb6ce"
											transform="rotate(216)"
										/>
										<path
											d="M0 -1.5 C-4.3 -5.2, -4.5 -11.4, 0 -11.8 C4.5 -11.4, 4.3 -5.2, 0 -1.5 Z"
											fill="#ef7ba2"
											transform="rotate(288)"
										/>
										<circle cx="0" cy="0" r="2.6" fill="#c23364" />
										<circle cx="0" cy="0" r="1.15" fill="#ffe17d" />
									</g>
								</svg>
							{:else}
								<!-- Rotated Crimson-Gold Khánh Tết Diamond Charm -->
								<svg
									class="animate-fairy-breathe h-5 w-4 drop-shadow-xs"
									style="--bulb-duration: {node.durationSec}s; --bulb-delay: {node.delaySec}s;"
									viewBox="0 0 18 24"
									fill="none"
								>
									<line x1="9" y1="0" x2="9" y2="3" stroke="#e8ae2c" stroke-width="1" />
									<polygon
										points="9,2.5 16,9.5 9,16.5 2,9.5"
										fill="#b91d30"
										stroke="#f6cb5a"
										stroke-width="1.15"
									/>
									<polygon
										points="9,5.5 13,9.5 9,13.5 5,9.5"
										fill="none"
										stroke="#ffe38c"
										stroke-width="0.75"
									/>
									<line
										x1="9"
										y1="16.5"
										x2="9"
										y2="23"
										stroke="#e02b40"
										stroke-width="1.4"
										stroke-linecap="round"
									/>
								</svg>
							{/if}
						{:else if currentSeason === 'newyear' && node.id % 2 === 1}
							<!-- Champagne 4-Point Star Pendant (Launches Firework on Click) -->
							<span class="h-1.5 w-[1.5px] bg-[#f5cc6c]/70"></span>
							<svg
								class="animate-fairy-breathe h-3.5 w-3.5 drop-shadow-[0_0_6px_rgba(245,204,108,0.65)]"
								style="--bulb-duration: {node.durationSec}s; --bulb-delay: {node.delaySec}s;"
								viewBox="0 0 16 16"
								fill="#f8d67a"
							>
								<path d="M8 0.5 L9.7 6.3 L15.5 8 L9.7 9.7 L8 15.5 L6.3 9.7 L0.5 8 L6.3 6.3 Z" />
							</svg>
						{:else}
							{@const bulb = BULB_PALETTES[currentSeason][node.variant]}
							<span class="h-1.5 w-1.5 rounded-t-[2px] bg-[var(--ink-muted)]/75"></span>
							<span
								class="animate-fairy-breathe h-2.5 w-2 rounded-t-[3px] rounded-b-full"
								style="background-color: {bulb.color}; box-shadow: 0 2px 10px 1px {bulb.glow}; --bulb-duration: {node.durationSec}s; --bulb-delay: {node.delaySec}s;"
							></span>
						{/if}
					</span>
				{/each}
			</div>
		</div>
	</div>
{/if}
