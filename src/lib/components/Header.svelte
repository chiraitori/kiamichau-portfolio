<script lang="ts">
	import { dev } from '$app/environment';
	import { resolve } from '$app/paths';
	import { festiveEffects, season, theme } from '$lib/services/container';
	import FestiveGarland from '$lib/components/FestiveGarland.svelte';
	import SeasonPicker from '$lib/components/SeasonPicker.svelte';
	import { Sun, Moon, Snowflake, Confetti, Flower, EnvelopeSimple, Check } from 'phosphor-svelte';

	let {
		onCopyEmail,
		copiedEmail = false
	}: {
		onCopyEmail: () => void;
		copiedEmail?: boolean;
	} = $props();

	function handleProductionSeasonToggle(event: MouseEvent) {
		season.togglePause();
		if (season.isActive) {
			requestAnimationFrame(() => {
				festiveEffects.burstAtPoint(event.clientX, event.clientY, 18);
				festiveEffects.triggerGust(1);
			});
		}
	}
</script>

<header
	class="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--nav-bg)] backdrop-blur-md transition-colors"
>
	<div
		class="relative mx-auto flex h-16 max-w-[1320px] items-center justify-between px-4 sm:h-18 sm:px-6 lg:px-8"
	>
		<!-- Brand: Kiami Châu with custom character ear mark + seasonal emblem -->
		<div class="flex items-center">
			<a
				href={resolve('/#home')}
				onclick={(e) => {
					if (season.isActive) {
						festiveEffects.burstAtPoint(e.clientX, e.clientY, 12);
					}
				}}
				class="group flex items-center gap-2.5 text-[var(--ink)] transition-transform active:scale-[0.98]"
			>
				<div
					class="relative flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface-hover)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent-soft)]"
				>
					<svg
						class="h-4 w-4"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2.2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M4 18L7 5l6 7 6-7 3 13" />
						<path d="M9 18c1.5-.7 4.5-.7 6 0" stroke-width="1.8" />
					</svg>

					{#if season.isChristmas}
						<!-- Santa Hat -->
						<svg
							class="pointer-events-none absolute -top-2.5 -right-2 h-4.5 w-4.5 -rotate-12 drop-shadow-xs transition-transform duration-300 group-hover:rotate-0"
							viewBox="0 0 24 24"
							fill="none"
							aria-hidden="true"
						>
							<path d="M4 17C7 9 13 5 19 6C17 10 16 14 17 17H4Z" fill="#c8465d" />
							<rect x="2.5" y="15.5" width="15.5" height="4" rx="2" fill="#ffffff" />
							<circle cx="19.5" cy="6.5" r="2.4" fill="#ffffff" />
						</svg>
					{:else if season.isTet}
						<!-- Southern Vietnamese 5-petal Golden Hoa Mai -->
						<svg
							class="pointer-events-none absolute -top-2 -right-2 h-4.5 w-4.5 drop-shadow-xs transition-transform duration-300 group-hover:rotate-12"
							viewBox="0 0 24 24"
							fill="none"
							aria-hidden="true"
						>
							<circle cx="12" cy="5.5" r="4" fill="#f5bd2a" />
							<circle cx="18.2" cy="10" r="4" fill="#ffd24c" />
							<circle cx="15.8" cy="17.2" r="4" fill="#f5bd2a" />
							<circle cx="8.2" cy="17.2" r="4" fill="#ffd24c" />
							<circle cx="5.8" cy="10" r="4" fill="#f5bd2a" />
							<circle cx="12" cy="12" r="2.8" fill="#b84a16" />
						</svg>
					{:else if season.isNewYear}
						<!-- Golden New Year Starburst -->
						<svg
							class="pointer-events-none absolute -top-2 -right-2 h-4 w-4 drop-shadow-xs transition-transform duration-300 group-hover:scale-110"
							viewBox="0 0 24 24"
							fill="none"
							aria-hidden="true"
						>
							<path
								d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
								fill="#f0c462"
							/>
						</svg>
					{/if}
				</div>
				<div class="flex items-center gap-1.5">
					<span
						class="text-base font-extrabold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] sm:text-lg"
					>
						Kiami Châu
					</span>
					{#if season.currentOption.badge}
						<span
							class="hidden rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold sm:inline-flex {season.isTet
								? 'border-[var(--festive-crimson)]/40 bg-[var(--festive-crimson-soft)] text-[var(--festive-crimson)]'
								: 'border-[var(--festive-gold)]/35 bg-[var(--festive-gold-soft)] text-[var(--festive-gold)]'}"
						>
							{season.currentOption.badge}
						</span>
					{/if}
				</div>
			</a>
		</div>

		<!-- Desktop Nav -->
		<nav
			aria-label="Chính"
			class="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 text-xs font-semibold text-[var(--ink-muted)] lg:flex"
		>
			<a href={resolve('/#home')} class="py-1 transition-colors hover:text-[var(--ink)]">
				Trang chủ
			</a>
			<a href={resolve('/#about')} class="py-1 transition-colors hover:text-[var(--ink)]">
				Giới thiệu
			</a>
			<a href={resolve('/#sanctuary')} class="py-1 transition-colors hover:text-[var(--ink)]">
				Thánh đường
			</a>
			<a href={resolve('/#channels')} class="py-1 transition-colors hover:text-[var(--ink)]">
				Mạng xã hội
			</a>
			<a href={resolve('/#donations')} class="py-1 transition-colors hover:text-[var(--ink)]">
				Donate
			</a>
		</nav>

		<!-- Actions: Dev-only Season Picker (or compact pause button during real holidays on prod), Theme Toggle & Email -->
		<div class="flex items-center gap-2 sm:gap-2.5">
			{#if dev}
				<SeasonPicker />
			{:else if season.hasSeasonalEvent}
				<button
					type="button"
					onclick={handleProductionSeasonToggle}
					aria-pressed={season.isActive}
					aria-label="Hiệu ứng lễ hội"
					class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl border-[1.5px] shadow-[2px_2px_0px_0px_rgba(var(--shadow-color),0.03)] transition-colors active:scale-[0.95] {season.isActive
						? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
						: 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]'}"
				>
					{#if season.naturalSeason === 'tet'}
						<Flower
							size={18}
							weight={season.isActive ? 'fill' : 'bold'}
							class={season.isActive ? 'text-amber-500 dark:text-amber-300' : ''}
						/>
					{:else if season.naturalSeason === 'newyear'}
						<Confetti
							size={18}
							weight={season.isActive ? 'fill' : 'bold'}
							class={season.isActive ? 'text-[var(--festive-gold)]' : ''}
						/>
					{:else}
						<Snowflake size={18} weight={season.isActive ? 'fill' : 'bold'} />
					{/if}
				</button>
			{/if}

			<button
				type="button"
				onclick={() => theme.toggle()}
				aria-pressed={theme.isDark}
				aria-label="Chế độ tối"
				class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl border-[1.5px] border-[var(--line)] bg-[var(--surface)] text-sm shadow-[2px_2px_0px_0px_rgba(var(--shadow-color),0.03)] transition-colors hover:bg-[var(--surface-hover)] active:scale-[0.95]"
			>
				{#if theme.isDark}
					<Sun size={18} weight="bold" class="text-amber-300" />
				{:else}
					<Moon size={18} weight="bold" class="text-[var(--accent)]" />
				{/if}
			</button>

			<button
				type="button"
				onclick={onCopyEmail}
				class="hidden h-10 w-[96px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border-[1.5px] border-[var(--line)] bg-[var(--surface)] text-xs font-semibold whitespace-nowrap text-[var(--ink)] shadow-[2px_2px_0px_0px_rgba(var(--shadow-color),0.03)] transition-colors hover:bg-[var(--surface-hover)] active:scale-[0.97] lg:inline-flex"
			>
				{#if copiedEmail}
					<Check size={15} weight="bold" class="shrink-0 text-emerald-500" />
					<span>Đã chép!</span>
				{:else}
					<EnvelopeSimple size={15} weight="bold" class="shrink-0 text-[var(--accent)]" />
					<span>Email</span>
				{/if}
			</button>
		</div>
	</div>

	<FestiveGarland />
</header>
