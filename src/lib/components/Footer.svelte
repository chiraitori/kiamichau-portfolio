<script lang="ts">
	import { festiveEffects, season } from '$lib/services/container';
	import TetPottedTree from '$lib/components/TetPottedTree.svelte';
	import { Heart, Snowflake, TreeEvergreen, Confetti, Flower } from 'phosphor-svelte';

	function celebrateFooter(event: MouseEvent) {
		festiveEffects.burstAtPoint(event.clientX, event.clientY, 22);
		if (season.isNewYear) {
			festiveEffects.triggerVolley(3);
		} else if (season.isTet) {
			festiveEffects.triggerVolley(2);
			festiveEffects.triggerGust();
		} else {
			festiveEffects.triggerGust();
		}
	}
</script>

<footer
	class="relative overflow-x-clip border-t border-[var(--line)] py-12 pb-24 text-center text-xs text-[var(--ink-muted)] lg:pb-12"
>
	{#if season.isTet}
		<!-- Potted Cây Đào (Left) & Cây Mai (Right): centered pair on mobile, flanking corners on sm–xl, fixed viewport corners on >=1540px -->
		<div
			aria-hidden="true"
			class="pointer-events-none mx-auto mb-4 flex max-w-[1320px] items-end justify-center gap-12 px-4 min-[1540px]:hidden sm:absolute sm:inset-x-0 sm:bottom-1 sm:mb-0 sm:justify-between sm:px-6 lg:px-10"
		>
			<TetPottedTree
				variant="dao"
				idPrefix="footer-dao"
				className="h-28 w-24 opacity-95 sm:h-36 sm:w-32 lg:h-44 lg:w-38"
			/>
			<TetPottedTree
				variant="mai"
				idPrefix="footer-mai"
				className="h-28 w-24 opacity-95 sm:h-36 sm:w-32 lg:h-44 lg:w-38"
			/>
		</div>
	{/if}

	<div class="relative z-10 space-y-2 px-4">
		{#if season.activeSeason}
			<button
				type="button"
				onclick={celebrateFooter}
				class="mx-auto mb-3 inline-flex cursor-pointer items-center gap-2 rounded-full border bg-[var(--surface)] px-3.5 py-1 text-[11px] font-semibold text-[var(--ink)] shadow-xs transition-colors active:scale-95 {season.isTet
					? 'border-[var(--festive-crimson)]/40 hover:border-[var(--festive-crimson)] hover:bg-[var(--festive-crimson-soft)]'
					: season.isNewYear
						? 'border-[var(--festive-gold)]/40 hover:border-[var(--festive-gold)] hover:bg-[var(--festive-gold-soft)]'
						: 'border-[var(--line)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]'}"
			>
				{#if season.isChristmas}
					<TreeEvergreen size={13} weight="fill" class="text-[var(--festive-pine)]" />
					<span>Chúc mùa Giáng Sinh vui vẻ bên người thân</span>
					<Snowflake size={13} weight="bold" class="text-[var(--accent)]" />
				{:else if season.isNewYear}
					<Confetti size={13} weight="fill" class="text-[var(--festive-gold)]" />
					<span>Chúc mừng năm mới {season.targetYear} nhiều sức khỏe và tin vui</span>
				{:else}
					<Flower size={13} weight="fill" class="text-rose-400 dark:text-rose-300" />
					<span>Chúc Tết {season.targetYear} mai đào khoe sắc, tiền vô đầy ví</span>
					<Flower size={13} weight="fill" class="text-amber-500 dark:text-amber-300" />
				{/if}
			</button>
		{/if}

		<p class="font-bold text-[var(--ink)]">Kiami Châu Portal</p>
		<p class="flex items-center justify-center gap-1.5">
			<span lang="en">Built with</span>
			<Heart size={14} weight="fill" class="inline-block align-middle text-rose-500" />
			<span lang="en">by</span>
			<a
				href="https://www.chiraitori.dev"
				target="_blank"
				rel="external noopener noreferrer"
				class="font-bold text-[var(--accent)] hover:underline"
			>
				chiraitori
			</a>
		</p>
	</div>
</footer>
