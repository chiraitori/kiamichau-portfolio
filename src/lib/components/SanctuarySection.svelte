<script lang="ts">
	import { onMount } from 'svelte';
	import { BrowserMediaQueryMonitor } from '$lib/core/media-query';
	import { ModalController } from '$lib/core/modal.svelte';
	import { profileModel } from '$lib/data';
	import ModalDialog from '$lib/components/ModalDialog.svelte';
	import {
		DiscordLogo,
		CalendarBlank,
		LightbulbFilament,
		MagnifyingGlassPlus,
		ArrowUpRight,
		X,
		Hash,
		PlayCircle
	} from 'phosphor-svelte';

	const discordLink = profileModel.getCommunityUrl();
	const demoVideoUrl = profileModel.discordDemoVideoUrl;
	const mediaMonitor = new BrowserMediaQueryMonitor();
	const guideModal = new ModalController();

	let isPreviewVisible = $state(false);
	let inlineVideoEl = $state<HTMLVideoElement | null>(null);
	let modalVideoEl = $state<HTMLVideoElement | null>(null);

	onMount(() => {
		const el = inlineVideoEl;
		if (!el) return;

		const observer = new IntersectionObserver(
			(entries) => {
				isPreviewVisible = entries.some((entry) => entry.isIntersecting);
			},
			{ rootMargin: '120px 0px', threshold: 0.1 }
		);

		observer.observe(el);
		return () => observer.disconnect();
	});

	$effect(() => {
		const el = inlineVideoEl;
		if (!el) return;

		const prefersReduced = mediaMonitor.matches('(prefers-reduced-motion: reduce)');
		if (isPreviewVisible && !guideModal.isOpen && !prefersReduced) {
			void el.play().catch(() => {
				// Autoplay may be blocked by browser data/battery saver policies
			});
		} else {
			el.pause();
		}
	});

	$effect(() => {
		const el = modalVideoEl;
		if (!el) return;
		if (guideModal.isOpen) {
			void el.play().catch(() => {
				// User can press native play button
			});
		} else {
			el.pause();
		}
	});
</script>

<section id="sanctuary" class="space-y-6">
	<div
		class="relative space-y-5 overflow-hidden rounded-3xl border-[1.5px] border-[var(--line)] bg-[var(--surface)] p-6 shadow-[4px_4px_0px_0px_rgba(var(--shadow-color),0.03)] sm:p-8"
	>
		<div
			class="flex flex-col justify-between gap-4 border-b border-[var(--line)] pb-4 sm:flex-row sm:items-center"
		>
			<div class="space-y-1">
				<span lang="en" class="text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
					Official Community Server
				</span>
				<h2 class="text-2xl font-bold text-[var(--ink)]">Thánh đường Kiamị Châu</h2>
			</div>
			<a
				href={discordLink}
				target="_blank"
				rel="external noopener noreferrer"
				class="inline-flex items-center gap-2 self-start rounded-full bg-[#5865F2] px-5 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:bg-[#4752c4] active:scale-[0.98] sm:self-center"
			>
				<DiscordLogo size={16} weight="bold" />
				<span>Tham gia Discord</span>
			</a>
		</div>

		<div class="grid grid-cols-1 items-stretch gap-4 text-xs sm:grid-cols-2">
			<!-- Schedule Card -->
			<div class="chiraitori-card flex flex-col justify-between space-y-3 rounded-2xl p-4">
				<div class="space-y-2">
					<h3 class="flex items-center gap-2 font-bold text-[var(--ink)]">
						<CalendarBlank size={16} weight="bold" class="text-[var(--accent)]" />
						<span>Lịch stream của Kiami</span>
					</h3>
					<p class="leading-relaxed text-[var(--ink-muted)]">
						{profileModel.scheduleNote}
					</p>
				</div>

				<div
					class="space-y-1.5 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--page)] p-2.5"
				>
					<div
						class="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-wider text-[var(--ink-muted)] uppercase"
					>
						<Hash size={12} weight="bold" class="text-[var(--accent)]" />
						<span>Kênh thông báo trong máy chủ</span>
					</div>
					<picture class="block w-full">
						<source srcset={profileModel.bannerWebpUrl} type="image/webp" />
						<img
							src={profileModel.bannerUrl}
							alt="Danh sách kênh lịch stream trong Discord Thánh đường Kiamị Châu"
							width="355"
							height="246"
							loading="lazy"
							decoding="async"
							class="block h-auto w-full rounded-lg object-contain"
						/>
					</picture>
				</div>
			</div>

			<!-- Guide & Looping Video Demo Card -->
			<div class="chiraitori-card flex flex-col justify-between space-y-3 rounded-2xl p-4">
				<div class="space-y-2">
					<h3 class="flex items-center gap-2 font-bold text-[var(--ink)]">
						<LightbulbFilament size={16} weight="bold" class="text-[var(--accent)]" />
						<span>Mẹo vào khi link lỗi</span>
					</h3>
					<p class="leading-relaxed text-[var(--ink-muted)]">
						{profileModel.discordTip}
					</p>
				</div>

				<div class="space-y-1.5">
					<button
						type="button"
						onclick={guideModal.open}
						aria-label="Phóng to video hướng dẫn tìm Thánh Đường trên Discord"
						class="group/video relative block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--line)] bg-[#0f0d11] text-left shadow-sm transition-all hover:border-[var(--accent)]"
					>
						<video
							bind:this={inlineVideoEl}
							src={isPreviewVisible ? demoVideoUrl : undefined}
							width="1280"
							height="720"
							loop
							muted
							playsinline
							preload="metadata"
							aria-hidden="true"
							class="h-full w-full object-cover"
						></video>
						<div
							class="absolute inset-0 flex items-center justify-center gap-1.5 bg-black/30 text-xs font-bold text-white opacity-0 backdrop-blur-[2px] transition-opacity group-hover/video:opacity-100"
						>
							<MagnifyingGlassPlus size={16} weight="bold" />
							<span>Bấm để phóng to</span>
						</div>
					</button>

					<div class="flex items-center justify-between px-1 text-[11px] text-[var(--ink-muted)]">
						<span class="flex items-center gap-1">
							<PlayCircle size={13} weight="fill" class="text-[var(--accent)]" />
							<span>Video tự lặp lại</span>
						</span>
						<button
							type="button"
							onclick={guideModal.open}
							class="flex cursor-pointer items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
						>
							<span>Xem cỡ lớn</span>
							<ArrowUpRight size={12} weight="bold" />
						</button>
					</div>
				</div>
			</div>
		</div>
	</div>

	<ModalDialog
		controller={guideModal}
		labelledBy="sanctuary-modal-title"
		maxWidthClass="max-w-4xl"
		surfaceClass="rounded-2xl"
	>
		{#snippet header()}
			<div
				class="flex items-center justify-between border-b border-[var(--line)] bg-[var(--page)] px-4 py-3 sm:px-5 sm:py-3.5"
			>
				<div class="flex items-center gap-2.5">
					<div
						class="flex h-8 w-8 items-center justify-center rounded-xl bg-[#5865F2] text-white shadow-sm"
					>
						<DiscordLogo size={18} weight="bold" />
					</div>
					<div>
						<h1 id="sanctuary-modal-title" class="text-sm font-bold text-[var(--ink)]">
							Hướng dẫn tìm Thánh Đường trên Discord
						</h1>
						<p class="text-[11px] text-[var(--ink-muted)]">
							Xem thao tác tìm máy chủ nếu link mời gặp lỗi
						</p>
					</div>
				</div>

				<button
					type="button"
					onclick={() => void guideModal.close()}
					class="cursor-pointer rounded-xl p-1.5 text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
					aria-label="Đóng"
				>
					<X size={20} weight="bold" />
				</button>
			</div>
		{/snippet}

		<div class="bg-[#0f0d11] p-2 sm:p-3">
			<div
				class="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-xl bg-black"
			>
				{#if guideModal.isOpen}
					<!-- svelte-ignore a11y_media_has_caption -->
					<video
						bind:this={modalVideoEl}
						src={demoVideoUrl}
						width="1280"
						height="720"
						controls
						loop
						playsinline
						class="h-full w-full object-contain"
					></video>
				{/if}
			</div>
		</div>

		{#snippet footer()}
			<div
				class="flex flex-col items-stretch justify-between gap-3 bg-[var(--surface)] p-3 text-xs sm:flex-row sm:items-center sm:p-4"
			>
				<ol class="space-y-0.5 text-[11px] text-[var(--ink-muted)] sm:text-xs">
					<li>
						<span class="font-bold text-[var(--accent)]">Bước 1:</span> Bấm biểu tượng
						<b>La Bàn "Khám phá" (Discover)</b> ở menu bên trái
					</li>
					<li>
						<span class="font-bold text-[var(--accent)]">Bước 2:</span> Gõ tìm
						<b>"Thánh đường Kiamị Châu"</b>
					</li>
					<li>
						<span class="font-bold text-[var(--accent)]">Bước 3:</span> Chọn máy chủ rồi bấm
						<b>"Tham gia máy chủ"</b>
					</li>
				</ol>
				<a
					href={discordLink}
					target="_blank"
					rel="external noopener noreferrer"
					class="inline-flex shrink-0 items-center justify-center gap-2 self-center rounded-full bg-[#5865F2] px-5 py-2.5 text-center text-xs font-bold text-white shadow transition-all hover:bg-[#4752c4] active:scale-95 sm:self-auto"
				>
					<DiscordLogo size={16} weight="bold" />
					<span>Mở Discord ngay</span>
				</a>
			</div>
		{/snippet}
	</ModalDialog>
</section>
