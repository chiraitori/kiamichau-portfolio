<script lang="ts">
	import type { DonationIconKey } from '$lib/domain/profile.types';
	import { Coffee, PaypalLogo } from 'phosphor-svelte';

	let { iconKey }: { iconKey: DonationIconKey } = $props();
</script>

{#if iconKey === 'bank'}
	<img
		src="/icons/vietcombank.png"
		alt="Vietcombank"
		width="24"
		height="24"
		loading="lazy"
		decoding="async"
		class="h-6 w-6 object-contain"
	/>
{:else if iconKey === 'qrcode'}
	<img
		src="/icons/wescan.jpg"
		alt="WESCAN"
		width="28"
		height="28"
		loading="lazy"
		decoding="async"
		class="h-7 w-7 rounded-lg object-contain shadow-xs"
	/>
{:else if iconKey === 'globe'}
	<img
		src="/icons/sociabuzz.png"
		alt="Sociabuzz"
		width="24"
		height="24"
		loading="lazy"
		decoding="async"
		class="h-6 w-6 object-contain"
	/>
{:else if iconKey === 'creditcard'}
	<div class="flex items-center justify-center text-[#00457C] dark:text-[#0079C1]">
		<PaypalLogo size={22} weight="fill" />
	</div>
{:else if iconKey === 'gift'}
	<img
		src="/icons/gank.png"
		alt="Gank"
		width="28"
		height="28"
		loading="lazy"
		decoding="async"
		class="h-7 w-7 object-contain"
	/>
{:else if iconKey === 'zypage'}
	<img
		src="/icons/zypage.png"
		alt="ZyPage"
		width="24"
		height="24"
		loading="lazy"
		decoding="async"
		class="h-6 w-6 rounded-md object-contain"
	/>
{:else}
	<Coffee size={20} weight="bold" class="text-[var(--accent)]" />
{/if}
