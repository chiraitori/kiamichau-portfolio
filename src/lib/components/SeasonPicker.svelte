<script lang="ts">
	import { SEASON_OPTIONS, type SeasonId } from '$lib/domain/season.types';
	import { festiveEffects, season } from '$lib/services/container';
	import { Snowflake, Confetti, Flower, EyeSlash, CaretDown, Check } from 'phosphor-svelte';

	let popoverEl = $state<HTMLDivElement | null>(null);

	function selectSeason(next: SeasonId, event: MouseEvent) {
		season.setSeason(next);
		if (popoverEl && 'hidePopover' in popoverEl) {
			try {
				popoverEl.hidePopover();
			} catch {
				// Popover already closed
			}
		}

		if (next !== 'default') {
			// Let canvas strategy swap on the next frame before firing celebration burst
			requestAnimationFrame(() => {
				festiveEffects.burstAtPoint(event.clientX, event.clientY, 22);
				festiveEffects.triggerGust(1);
			});
		}
	}
</script>

<!-- Native Popover API (button-group revealed inside a popover, no role="menu" or aria-haspopup) -->
<button
	type="button"
	popovertarget="season-picker-panel"
	aria-label="Chọn mùa lễ hội"
	class="flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-2xl border-[1.5px] px-3 text-xs font-semibold shadow-[2px_2px_0px_0px_rgba(var(--shadow-color),0.03)] transition-colors active:scale-[0.95] {season.isTet
		? 'border-[var(--festive-gold)]/70 bg-[var(--festive-gold-soft)] text-[var(--festive-gold)]'
		: season.isNewYear
			? 'border-[var(--festive-gold)]/60 bg-[var(--festive-gold-soft)] text-[var(--festive-gold)]'
			: season.isChristmas
				? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
				: 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]'}"
>
	{#if season.isChristmas}
		<Snowflake size={17} weight="fill" class="shrink-0" />
	{:else if season.isNewYear}
		<Confetti size={17} weight="fill" class="shrink-0" />
	{:else if season.isTet}
		<Flower size={17} weight="fill" class="shrink-0 text-amber-500 dark:text-amber-300" />
	{:else}
		<Snowflake size={17} weight="bold" class="shrink-0" />
	{/if}
	<span class="hidden sm:inline">{season.currentOption.shortLabel}</span>
	<CaretDown size={12} weight="bold" class="hidden opacity-75 sm:inline" />
</button>

<div
	bind:this={popoverEl}
	id="season-picker-panel"
	popover="auto"
	class="season-popover w-64 rounded-2xl border-[1.5px] border-[var(--line)] bg-[var(--surface)] p-2 text-[var(--ink)] shadow-xl backdrop-blur-md"
>
	<p
		class="px-2.5 pt-1 pb-2 font-mono text-[10px] font-bold tracking-wider text-[var(--ink-muted)] uppercase"
	>
		Không khí lễ hội
	</p>
	<div class="space-y-1">
		{#each SEASON_OPTIONS as option (option.id)}
			{@const isSelected = season.current === option.id}
			<button
				type="button"
				aria-pressed={isSelected}
				onclick={(e) => selectSeason(option.id, e)}
				class="flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors {isSelected
					? 'bg-[var(--accent-soft)] text-[var(--ink)]'
					: 'text-[var(--ink)] hover:bg-[var(--surface-hover)]'}"
			>
				<div class="flex items-start gap-2.5">
					<span
						class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--page)]"
					>
						{#if option.id === 'christmas'}
							<Snowflake size={15} weight="fill" class="text-[var(--accent)]" />
						{:else if option.id === 'newyear'}
							<Confetti size={15} weight="fill" class="text-[var(--festive-gold)]" />
						{:else if option.id === 'tet'}
							<Flower size={15} weight="fill" class="text-amber-500 dark:text-amber-300" />
						{:else}
							<EyeSlash size={15} weight="bold" class="text-[var(--ink-muted)]" />
						{/if}
					</span>
					<span class="min-w-0">
						<span class="block text-xs font-bold">{option.label}</span>
						<span class="block text-[11px] leading-snug text-[var(--ink-muted)]">
							{option.description}
						</span>
					</span>
				</div>

				{#if isSelected}
					<Check size={14} weight="bold" class="shrink-0 text-[var(--accent)]" />
				{/if}
			</button>
		{/each}
	</div>
</div>
