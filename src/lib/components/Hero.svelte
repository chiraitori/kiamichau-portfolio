<script lang="ts">
	import { profileModel } from '$lib/data';
	import { createHolidayCountdown, festiveEffects, season } from '$lib/services/container';
	import SocialIcon from '$lib/components/SocialIcon.svelte';
	import {
		DiscordLogo,
		Coffee,
		EnvelopeSimple,
		Check,
		TreeEvergreen,
		Snowflake,
		Confetti,
		Flower
	} from 'phosphor-svelte';

	let {
		onCopyEmail,
		copiedEmail = false
	}: {
		onCopyEmail: () => void;
		copiedEmail?: boolean;
	} = $props();

	const quickConnectSocials = profileModel.getQuickConnectSocials();
	const countdown = createHolidayCountdown('christmas');

	$effect(() => {
		const active = season.activeSeason;
		if (!active) return;
		return countdown.start(active);
	});

	const hoverClasses: Record<string, string> = {
		youtube: 'hover:text-rose-500',
		discord: 'hover:text-[#5865F2]',
		tiktok: 'hover:text-[var(--ink)]',
		facebook: 'hover:text-blue-600',
		x: 'hover:text-[var(--ink)]'
	};

	function handleCountdownClick(event: MouseEvent) {
		festiveEffects.burstAtPoint(event.clientX, event.clientY, 24);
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

<section
	id="home"
	class="relative overflow-hidden rounded-3xl border-[1.5px] border-[var(--line)] bg-[var(--surface)] p-6 shadow-[4px_4px_0px_0px_rgba(var(--shadow-color),0.03)] sm:p-10"
>
	{#if season.isActive}
		<!-- Subtle Seasonal Top Accent & Ambient Corner Glow -->
		<div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 overflow-hidden">
			{#if season.isChristmas}
				<svg
					class="h-3.5 w-full text-[var(--accent-soft)]/80 dark:text-[var(--festive-frost)]"
					viewBox="0 0 900 18"
					preserveAspectRatio="none"
					fill="currentColor"
				>
					<path
						d="M0 0 H900 V5 C830 14 760 2 680 9 C600 16 520 3 440 8 C350 14 270 2 180 9 C100 15 45 4 0 8 Z"
					/>
				</svg>
			{:else if season.isTet}
				<div
					class="h-1.5 w-full bg-gradient-to-r from-[var(--festive-crimson)]/75 via-amber-400/85 to-[var(--festive-crimson)]/75"
				></div>
			{:else}
				<div
					class="h-1 w-full bg-gradient-to-r from-transparent via-[var(--festive-gold)]/70 to-transparent"
				></div>
			{/if}
		</div>

		<div
			aria-hidden="true"
			class="pointer-events-none absolute -top-20 -right-20 hidden h-72 w-72 rounded-full lg:block {season.isTet
				? 'bg-[radial-gradient(circle,rgba(252,204,58,0.22)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(252,204,58,0.12)_0%,transparent_70%)]'
				: 'bg-[radial-gradient(circle,var(--festive-gold-soft)_0%,transparent_70%)]'}"
		></div>

		{#if season.isTet}
			<!-- Northern Vietnamese Delicate Cành Đào Hồng Sprig (Top-Left Corner Gutter) -->
			<svg
				aria-hidden="true"
				class="animate-branch-sway-left pointer-events-none absolute -top-1 -left-1 z-[2] h-24 w-44 opacity-30 sm:h-28 sm:w-56 sm:opacity-80 lg:h-32 lg:w-64 lg:opacity-90"
				viewBox="0 0 260 130"
				fill="none"
			>
				<defs>
					<g id="hero-dao-blossom">
						<path
							d="M0 -1.6 C-4.8 -5.4, -5.2 -12.6, 0 -13 C5.2 -12.6, 4.8 -5.4, 0 -1.6 Z"
							fill="#f58eb0"
						/>
						<path
							d="M0 -1.6 C-4.8 -5.4, -5.2 -12.6, 0 -13 C5.2 -12.6, 4.8 -5.4, 0 -1.6 Z"
							fill="#ffb4cc"
							transform="rotate(72)"
						/>
						<path
							d="M0 -1.6 C-4.8 -5.4, -5.2 -12.6, 0 -13 C5.2 -12.6, 4.8 -5.4, 0 -1.6 Z"
							fill="#f58eb0"
							transform="rotate(144)"
						/>
						<path
							d="M0 -1.6 C-4.8 -5.4, -5.2 -12.6, 0 -13 C5.2 -12.6, 4.8 -5.4, 0 -1.6 Z"
							fill="#ffb4cc"
							transform="rotate(216)"
						/>
						<path
							d="M0 -1.6 C-4.8 -5.4, -5.2 -12.6, 0 -13 C5.2 -12.6, 4.8 -5.4, 0 -1.6 Z"
							fill="#ee7ca2"
							transform="rotate(288)"
						/>
						<circle cx="0" cy="0" r="2.9" fill="#c23364" />
						<circle cx="0" cy="0" r="1.2" fill="#ffe07d" />
					</g>
				</defs>

				<!-- Slender Peach Bough Hugging Top-Left Rim -->
				<path
					d="M-4 14 C44 20, 96 22, 152 14 C180 10, 206 10, 230 18"
					class="stroke-[#5e372e] dark:stroke-[#966556]"
					stroke-width="3.6"
					stroke-linecap="round"
				/>
				<path
					d="M22 18 C18 46, 16 74, 24 102"
					class="stroke-[#5e372e] dark:stroke-[#966556]"
					stroke-width="2.4"
					stroke-linecap="round"
				/>
				<path
					d="M96 19 C114 30, 128 36, 148 38"
					class="stroke-[#5e372e] dark:stroke-[#966556]"
					stroke-width="2"
					stroke-linecap="round"
				/>

				<!-- Spring Leaves -->
				<path d="M72 20 C66 29, 71 36, 79 34 C81 26, 78 21, 72 20 Z" fill="#84ab4e" />
				<path d="M182 12 C188 22, 197 23, 200 16 C193 11, 187 10, 182 12 Z" fill="#98bf5e" />

				<!-- Clustered 5-Petal Pink Hoa Đào Blossoms -->
				<use href="#hero-dao-blossom" transform="translate(38 20) scale(1.06) rotate(-14)" />
				<use href="#hero-dao-blossom" transform="translate(88 18) scale(0.92) rotate(16)" />
				<use href="#hero-dao-blossom" transform="translate(142 18) scale(0.96) rotate(-8)" />
				<use href="#hero-dao-blossom" transform="translate(18 58) scale(0.86) rotate(22)" />
				<use href="#hero-dao-blossom" transform="translate(204 14) scale(0.8) rotate(-20)" />
				<use href="#hero-dao-blossom" transform="translate(132 36) scale(0.76) rotate(12)" />

				<!-- Deep-Pink Peach Buds -->
				<circle cx="230" cy="18" r="3.4" fill="#df4c7c" />
				<circle cx="24" cy="102" r="3.4" fill="#e86490" />
				<circle cx="150" cy="39" r="3" fill="#df4c7c" />
			</svg>

			<!-- Southern Vietnamese Draped Cành Mai Vàng Branch (Top-Right Corner) -->
			<svg
				aria-hidden="true"
				class="animate-branch-sway pointer-events-none absolute -top-1 -right-2 z-[2] h-28 w-40 opacity-35 sm:h-40 sm:w-58 sm:opacity-75 lg:h-52 lg:w-76 lg:opacity-92"
				viewBox="0 0 320 210"
				fill="none"
			>
				<!-- Organic Dark-Wood Apricot Bough & Twigs -->
				<path
					d="M322 10 C272 20, 228 42, 168 58 C138 66, 112 72, 88 86"
					class="stroke-[#6b3e2e] dark:stroke-[#9d6752]"
					stroke-width="4.2"
					stroke-linecap="round"
				/>
				<path
					d="M244 33 C224 58, 206 86, 178 112"
					class="stroke-[#6b3e2e] dark:stroke-[#9d6752]"
					stroke-width="2.7"
					stroke-linecap="round"
				/>
				<path
					d="M286 20 C278 52, 268 88, 248 122"
					class="stroke-[#6b3e2e] dark:stroke-[#9d6752]"
					stroke-width="2.5"
					stroke-linecap="round"
				/>
				<path
					d="M174 56 C158 40, 142 30, 122 26"
					class="stroke-[#6b3e2e] dark:stroke-[#9d6752]"
					stroke-width="2.1"
					stroke-linecap="round"
				/>

				<!-- Tender Spring Leaves -->
				<path d="M214 44 C204 34, 194 34, 192 43 C202 48, 210 49, 214 44 Z" fill="#9fb950" />
				<path d="M138 71 C128 80, 126 90, 134 94 C142 86, 144 77, 138 71 Z" fill="#89a844" />
				<path d="M268 78 C280 76, 289 82, 288 90 C276 91, 269 86, 268 78 Z" fill="#9fb950" />

				<!-- Delicate Hanging Red-Gold Khánh Tết Charm -->
				<g transform="translate(178 112)">
					<line x1="0" y1="0" x2="0" y2="16" stroke="#d99a26" stroke-width="1.2" />
					<polygon
						points="0,15 11,26 0,37 -11,26"
						fill="#b91d30"
						stroke="#f7cc62"
						stroke-width="1.3"
					/>
					<polygon
						points="0,19 7,26 0,33 -7,26"
						fill="none"
						stroke="#f7cc62"
						stroke-width="0.7"
						stroke-opacity="0.8"
					/>
					<line
						x1="0"
						y1="37"
						x2="0"
						y2="52"
						stroke="#d8273c"
						stroke-width="1.8"
						stroke-linecap="round"
					/>
					<line
						x1="-2.2"
						y1="40"
						x2="-3.4"
						y2="51"
						stroke="#f5c654"
						stroke-width="0.9"
						stroke-linecap="round"
					/>
					<line
						x1="2.2"
						y1="40"
						x2="3.4"
						y2="51"
						stroke="#f5c654"
						stroke-width="0.9"
						stroke-linecap="round"
					/>
				</g>

				<!-- Clustered 5-Petal Southern Golden Hoa Mai Blossoms -->
				<defs>
					<g id="hero-mai-blossom">
						<path
							d="M0 -2 C-5.5 -6.5, -5.5 -15, 0 -15.5 C5.5 -15, 5.5 -6.5, 0 -2 Z"
							fill="#f9c226"
						/>
						<path
							d="M0 -2 C-5.5 -6.5, -5.5 -15, 0 -15.5 C5.5 -15, 5.5 -6.5, 0 -2 Z"
							fill="#ffd856"
							transform="rotate(72)"
						/>
						<path
							d="M0 -2 C-5.5 -6.5, -5.5 -15, 0 -15.5 C5.5 -15, 5.5 -6.5, 0 -2 Z"
							fill="#f9c226"
							transform="rotate(144)"
						/>
						<path
							d="M0 -2 C-5.5 -6.5, -5.5 -15, 0 -15.5 C5.5 -15, 5.5 -6.5, 0 -2 Z"
							fill="#ffd856"
							transform="rotate(216)"
						/>
						<path
							d="M0 -2 C-5.5 -6.5, -5.5 -15, 0 -15.5 C5.5 -15, 5.5 -6.5, 0 -2 Z"
							fill="#f6b51e"
							transform="rotate(288)"
						/>
						<circle cx="0" cy="0" r="3.4" fill="#c95618" />
						<circle cx="0" cy="0" r="1.7" fill="#ffe899" />
					</g>
				</defs>

				<use href="#hero-mai-blossom" transform="translate(262 34) scale(1.18) rotate(12)" />
				<use href="#hero-mai-blossom" transform="translate(226 52) scale(0.95) rotate(-18)" />
				<use href="#hero-mai-blossom" transform="translate(286 64) scale(0.92) rotate(28)" />
				<use href="#hero-mai-blossom" transform="translate(158 58) scale(1.02) rotate(-8)" />
				<use href="#hero-mai-blossom" transform="translate(204 88) scale(0.84) rotate(22)" />
				<use href="#hero-mai-blossom" transform="translate(254 114) scale(0.88) rotate(-25)" />
				<use href="#hero-mai-blossom" transform="translate(106 78) scale(0.76) rotate(14)" />

				<!-- Unopened Golden Mai Buds -->
				<circle cx="122" cy="26" r="4.2" fill="#f7be26" stroke="#7d9d3c" stroke-width="1.2" />
				<circle cx="88" cy="86" r="3.8" fill="#ffd54e" stroke="#7d9d3c" stroke-width="1.2" />
				<circle cx="244" cy="126" r="3.6" fill="#f7be26" stroke="#7d9d3c" stroke-width="1.1" />
			</svg>
		{:else if season.isNewYear}
			<!-- Editorial Giant Year Watermark & Champagne Starbursts -->
			<div
				aria-hidden="true"
				class="pointer-events-none absolute top-4 right-5 z-[1] hidden flex-col items-end select-none sm:flex"
			>
				<span
					class="font-mono text-7xl leading-none font-black tracking-tighter text-[var(--festive-gold)]/[0.11] lg:text-[7.5rem] dark:text-[var(--festive-gold)]/[0.09]"
				>
					{countdown.snapshot.targetYear}
				</span>
			</div>
			<svg
				aria-hidden="true"
				class="pointer-events-none absolute top-5 right-6 z-[2] h-16 w-24 text-[var(--festive-gold)]/40"
				viewBox="0 0 96 64"
				fill="currentColor"
			>
				<path
					class="animate-fairy-breathe"
					style="--bulb-duration: 3.1s; --bulb-delay: 0.2s;"
					d="M72 4 L74.5 13.5 L84 16 L74.5 18.5 L72 28 L69.5 18.5 L60 16 L69.5 13.5 Z"
				/>
				<path
					class="animate-fairy-breathe"
					style="--bulb-duration: 3.8s; --bulb-delay: 1.1s;"
					d="M36 18 L37.6 24.4 L44 26 L37.6 27.6 L36 34 L34.4 27.6 L28 26 L34.4 24.4 Z"
				/>
				<path
					class="animate-fairy-breathe"
					style="--bulb-duration: 2.9s; --bulb-delay: 0.7s;"
					d="M64 38 L65.3 42.7 L70 44 L65.3 45.3 L64 50 L62.7 45.3 L58 44 L62.7 42.7 Z"
				/>
			</svg>
		{/if}
	{/if}

	<!-- Background Character Artwork (Desktop only) -->
	<div
		class="pointer-events-none absolute top-0 right-0 bottom-0 hidden w-1/2 items-end justify-end overflow-hidden opacity-75 transition-opacity select-none lg:flex"
		aria-hidden="true"
	>
		<picture class="flex h-[95%] max-h-[380px] items-end justify-end">
			<source srcset={profileModel.avatarWebpUrl} type="image/webp" />
			<img
				src={profileModel.avatarUrl}
				alt=""
				width="550"
				height="550"
				loading="eager"
				fetchpriority="high"
				decoding="async"
				class="h-full w-auto object-contain object-right-bottom"
				style="-webkit-mask-image: radial-gradient(circle at 70% 55%, black 40%, transparent 80%); mask-image: radial-gradient(circle at 70% 55%, black 40%, transparent 80%);"
			/>
		</picture>
	</div>

	<!-- Hero Content -->
	<div class="relative z-10 max-w-xl space-y-6">
		<div class="space-y-3">
			<div class="flex items-center gap-3.5 lg:block">
				<!-- Compact Avatar for Mobile & Tablet -->
				<div
					class="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border-[1.5px] border-[var(--line)] bg-[var(--surface-hover)] shadow-xs sm:h-16 sm:w-16 lg:hidden"
				>
					<picture class="block h-full w-full">
						<source srcset={profileModel.avatarWebpUrl} type="image/webp" />
						<img
							src={profileModel.avatarUrl}
							alt={profileModel.fullDisplayName}
							width="64"
							height="64"
							loading="eager"
							fetchpriority="high"
							decoding="async"
							class="h-full w-full object-cover object-top"
						/>
					</picture>
				</div>

				<div class="flex flex-wrap items-center gap-2">
					<div
						class="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]"
					>
						<span class="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"></span>
						<span>Chào mừng bạn ghé thăm portal cá nhân</span>
					</div>

					{#if season.activeSeason}
						<button
							type="button"
							onclick={handleCountdownClick}
							class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold text-[var(--ink)] shadow-xs transition-colors active:scale-95 {season.isTet
								? 'border-[var(--festive-crimson)]/40 bg-[var(--page)] hover:border-[var(--festive-crimson)] hover:bg-[var(--festive-crimson-soft)]'
								: 'border-[var(--festive-gold)]/35 bg-[var(--page)] hover:border-[var(--festive-gold)] hover:bg-[var(--festive-gold-soft)]'}"
						>
							{#if season.isChristmas}
								<TreeEvergreen
									size={13}
									weight="fill"
									class="shrink-0 text-[var(--festive-pine)]"
								/>
							{:else if season.isNewYear}
								<Confetti size={13} weight="fill" class="shrink-0 text-[var(--festive-gold)]" />
							{:else}
								<Flower
									size={13}
									weight="fill"
									class="shrink-0 text-amber-500 dark:text-amber-300"
								/>
							{/if}
							<span>{countdown.snapshot.label}</span>
							{#if countdown.snapshot.phase === 'countdown' || countdown.snapshot.phase === 'eve'}
								<span
									class="font-mono font-bold tabular-nums {season.isTet
										? 'text-[var(--festive-crimson)]'
										: 'text-[var(--festive-gold)]'}"
								>
									{countdown.snapshot.compactCountdown}
								</span>
							{/if}
							{#if season.isChristmas}
								<Snowflake size={12} weight="bold" class="shrink-0 text-[var(--accent)]" />
							{/if}
						</button>
					{/if}
				</div>
			</div>

			<h1
				class="text-3xl leading-tight font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl"
			>
				<span lang="en">Hi there,</span> <br />
				<span lang="en">I'm</span> <span class="text-[var(--accent)]">{profileModel.name}</span>
			</h1>

			<p
				class="font-handwritten pt-1 pb-1 text-xl leading-[1.25] text-[var(--ink)] select-none sm:text-2xl"
			>
				<span class="line-through decoration-2 opacity-60">{profileModel.realName}</span> <br />
				<span lang="en" class="font-semibold text-[var(--accent)]">{profileModel.title}.</span>
			</p>

			<p class="max-w-md pt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
				Sinh năm {profileModel.birthYear} tại {profileModel.location}. Người sáng lập máy chủ cộng
				đồng <strong class="text-[var(--ink)]">Thánh đường Kiamị Châu</strong>. Nơi chia sẻ những
				khoảnh khắc vui vẻ, chơi game và cập nhật lịch stream.
			</p>
		</div>

		<!-- Hero CTA Actions -->
		<div class="flex flex-wrap items-center gap-3 pt-1">
			<a
				href="#sanctuary"
				class="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-[var(--on-accent)] shadow-[var(--accent)]/20 shadow-md transition-all hover:opacity-95 active:scale-[0.98]"
			>
				<DiscordLogo size={16} weight="bold" />
				<span>Vào Thánh Đường</span>
			</a>

			<a
				href="#donations"
				class="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] shadow-sm transition-all hover:bg-[var(--surface-hover)] active:scale-[0.98]"
			>
				<Coffee size={15} weight="bold" class="text-[var(--accent)]" />
				<span>Cổng Donate</span>
			</a>

			<button
				type="button"
				onclick={onCopyEmail}
				class="inline-flex w-[145px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border-[1.5px] border-[var(--line)] bg-[var(--surface)] py-2.5 text-xs font-semibold text-[var(--ink)] shadow-sm transition-colors hover:bg-[var(--surface-hover)] active:scale-[0.98]"
			>
				{#if copiedEmail}
					<Check size={15} weight="bold" class="shrink-0 text-emerald-500" />
					<span>Đã sao chép!</span>
				{:else}
					<EnvelopeSimple size={15} weight="bold" class="shrink-0 text-[var(--accent)]" />
					<span>Sao chép Email</span>
				{/if}
			</button>
		</div>

		<!-- Quick Connect Row -->
		<div class="flex items-center gap-4 pt-2 text-xs text-[var(--ink-muted)]">
			<span class="text-[11px] font-medium">Kết nối:</span>
			<div class="flex items-center gap-2.5 text-[var(--ink-muted)]">
				{#each quickConnectSocials as s (s.name)}
					<a
						href={s.url}
						target="_blank"
						rel="external noopener noreferrer"
						class="rounded-xl p-1.5 transition-colors hover:bg-[var(--accent-soft)] {hoverClasses[
							s.iconKey
						] ?? ''}"
						aria-label={s.name}
					>
						<SocialIcon iconKey={s.iconKey} size={17} colored={false} />
					</a>
				{/each}
			</div>
		</div>
	</div>
</section>
