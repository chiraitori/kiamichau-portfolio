<script lang="ts">
	import { profileModel } from '$lib/data';
	import { MapPin, Translate } from 'phosphor-svelte';
</script>

<section id="about" class="space-y-4 border-t border-[var(--line)] pt-6 pb-2">
	<div class="flex items-center justify-between">
		<h2 lang="en" class="text-xl font-bold tracking-tight text-[var(--ink)]">About me</h2>
		<span class="font-mono text-xs font-bold text-[var(--accent)]"> @kiamichau </span>
	</div>

	<div class="max-w-2xl space-y-3 text-sm leading-relaxed text-[var(--ink-muted)]">
		<p>
			Hellu mọi người! Mình là <strong class="text-[var(--ink)]">{profileModel.realName}</strong>
			(hay gọi là <strong class="text-[var(--ink)]">{profileModel.name}</strong>), sinh năm
			{profileModel.birthYear}, đang sống ở {profileModel.location}.
		</p>
		<p>
			Mình hay lên stream chơi game, làm video reaction với ngồi tám chuyện cùng anh em. Ai rảnh
			hoặc muốn kiếm chỗ tụ tập cho đỡ chán thì cứ ghé "Thánh Đường" chơi chung với tụi mình nha.
		</p>
	</div>

	<div class="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1 text-xs text-[var(--ink-muted)]">
		<span lang="en" class="font-medium text-[var(--ink)]">{profileModel.title}</span>
		<span class="font-bold text-[var(--line)] select-none">/</span>
		<span>VTuber</span>
		<span class="font-bold text-[var(--line)] select-none">/</span>
		<span class="inline-flex items-center gap-1">
			<MapPin size={13} weight="bold" class="text-[var(--accent)]" />
			<span>{profileModel.location}</span>
		</span>
		<span class="font-bold text-[var(--line)] select-none">/</span>
		<span class="inline-flex items-center gap-1">
			<Translate size={13} weight="bold" class="text-[var(--accent)]" />
			<span>{profileModel.languagesDisplay}</span>
		</span>
	</div>
</section>
