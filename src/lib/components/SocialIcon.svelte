<script lang="ts">
	import type { SocialIconKey } from '$lib/domain/profile.types';
	import {
		YoutubeLogo,
		TiktokLogo,
		FacebookLogo,
		DiscordLogo,
		XLogo,
		EnvelopeSimple
	} from 'phosphor-svelte';

	let {
		iconKey,
		size = 22,
		colored = true
	}: {
		iconKey: SocialIconKey;
		size?: number;
		colored?: boolean;
	} = $props();
</script>

{#if iconKey === 'youtube'}
	<YoutubeLogo {size} weight="bold" class={colored ? 'text-rose-500' : ''} />
{:else if iconKey === 'tiktok'}
	<TiktokLogo {size} weight="bold" class={colored ? 'text-[var(--ink)]' : ''} />
{:else if iconKey === 'facebook'}
	<FacebookLogo {size} weight="bold" class={colored ? 'text-blue-600' : ''} />
{:else if iconKey === 'discord'}
	<DiscordLogo {size} weight="bold" class={colored ? 'text-[#5865F2]' : ''} />
{:else if iconKey === 'x'}
	<XLogo {size} weight="bold" class={colored ? 'text-[var(--ink)]' : ''} />
{:else}
	<EnvelopeSimple {size} weight="bold" class={colored ? 'text-[var(--accent)]' : ''} />
{/if}
