<script lang="ts">
	import { festiveEffects } from '$lib/services/container';

	let {
		variant,
		idPrefix,
		className = ''
	}: {
		variant: 'mai' | 'dao';
		idPrefix: string;
		className?: string;
	} = $props();

	let isRustling = $state(false);
	let rustleTimer: ReturnType<typeof setTimeout> | null = null;

	const flowerId = $derived(`${idPrefix}-${variant}-blossom`);
	const potGradId = $derived(`${idPrefix}-${variant}-pot`);

	function pokeTree(event: MouseEvent, strong: boolean) {
		isRustling = true;
		if (rustleTimer !== null) clearTimeout(rustleTimer);
		rustleTimer = setTimeout(() => {
			isRustling = false;
		}, 720);

		festiveEffects.burstAtPoint(event.clientX, event.clientY, strong ? 20 : 8);
		if (strong) {
			festiveEffects.triggerGust(variant === 'dao' ? 1 : -1);
		}
	}
</script>

<!-- Purely decorative potted Vietnamese Tết tree (Cây Đào Phai / Cây Mai Vàng) -->
<span
	role="presentation"
	onclick={(e) => pokeTree(e, true)}
	onmouseenter={(e) => pokeTree(e, false)}
	class="pointer-events-auto inline-block origin-bottom cursor-pointer transition-transform duration-300 select-none hover:scale-[1.03] {isRustling
		? 'animate-tree-rustle'
		: ''} {className}"
>
	{#if variant === 'dao'}
		<!-- Potted Northern Vietnamese Peach Blossom Tree (Chậu Cây Đào Phai) -->
		<svg class="h-full w-full overflow-visible" viewBox="0 0 180 212" fill="none">
			<defs>
				<linearGradient
					id={potGradId}
					x1="48"
					y1="154"
					x2="132"
					y2="202"
					gradientUnits="userSpaceOnUse"
				>
					<stop offset="0%" stop-color="#c44256" />
					<stop offset="55%" stop-color="#9c2236" />
					<stop offset="100%" stop-color="#6e1323" />
				</linearGradient>

				<!-- 5-Petal Soft Pink Hoa Đào Blossom -->
				<g id={flowerId}>
					<path
						d="M0 -1.8 C-5.4 -5.8, -5.8 -13.6, 0 -14 C5.8 -13.6, 5.4 -5.8, 0 -1.8 Z"
						fill="#f68fb0"
					/>
					<path
						d="M0 -1.8 C-5.4 -5.8, -5.8 -13.6, 0 -14 C5.8 -13.6, 5.4 -5.8, 0 -1.8 Z"
						fill="#ffb4cc"
						transform="rotate(72)"
					/>
					<path
						d="M0 -1.8 C-5.4 -5.8, -5.8 -13.6, 0 -14 C5.8 -13.6, 5.4 -5.8, 0 -1.8 Z"
						fill="#f68fb0"
						transform="rotate(144)"
					/>
					<path
						d="M0 -1.8 C-5.4 -5.8, -5.8 -13.6, 0 -14 C5.8 -13.6, 5.4 -5.8, 0 -1.8 Z"
						fill="#ffb4cc"
						transform="rotate(216)"
					/>
					<path
						d="M0 -1.8 C-5.4 -5.8, -5.8 -13.6, 0 -14 C5.8 -13.6, 5.4 -5.8, 0 -1.8 Z"
						fill="#f07ea4"
						transform="rotate(288)"
					/>
					<circle cx="0" cy="0" r="3.2" fill="#c23364" />
					<circle cx="0" cy="0" r="1.4" fill="#ffe17d" />
				</g>
			</defs>

			<!-- Soft Ground Shadow -->
			<ellipse cx="90" cy="202" rx="46" ry="7" fill="currentColor" fill-opacity="0.12" />

			<!-- Sculpted Woody Bonsai Trunk & Branches -->
			<g
				class="stroke-[#5e372e] dark:stroke-[#966556]"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<!-- Main S-curved trunk -->
				<path d="M90 156 C86 134, 72 120, 82 96 C92 74, 102 58, 88 34" stroke-width="7.5" />
				<!-- Lower-left sweeping bough -->
				<path d="M78 118 C58 110, 42 100, 22 86" stroke-width="4.2" />
				<path d="M46 102 C40 86, 36 74, 28 62" stroke-width="2.6" />
				<!-- Mid-right sweeping bough -->
				<path d="M84 98 C108 92, 130 88, 152 74" stroke-width="4.1" />
				<path d="M122 88 C130 74, 136 62, 148 52" stroke-width="2.5" />
				<!-- Upper-left twig -->
				<path d="M88 68 C70 58, 56 46, 44 30" stroke-width="3.2" />
				<!-- Upper-right crown twig -->
				<path d="M92 52 C108 42, 120 34, 132 24" stroke-width="2.8" />
			</g>

			<!-- Tiny Hanging Red Envelope on Lower-Right Peach Bough -->
			<g transform="translate(132 84)">
				<line x1="0" y1="0" x2="0" y2="9" stroke="#e5b038" stroke-width="1.1" />
				<rect
					x="-5.5"
					y="9"
					width="11"
					height="15"
					rx="2"
					fill="#bf1f34"
					stroke="#f7cc62"
					stroke-width="0.9"
				/>
				<path d="M-5.5 12.5 Q0 16 5.5 12.5" stroke="#f7cc62" stroke-width="0.8" fill="none" />
				<circle cx="0" cy="14.5" r="1.4" fill="#ffe184" />
			</g>

			<!-- Fresh Spring Leaf Shoots -->
			<path d="M36 96 C26 96, 20 103, 24 109 C33 106, 37 102, 36 96 Z" fill="#82ab4e" />
			<path d="M142 62 C152 60, 159 66, 155 72 C146 71, 142 67, 142 62 Z" fill="#95bd5d" />
			<path d="M72 46 C64 38, 66 28, 74 28 C78 36, 77 43, 72 46 Z" fill="#82ab4e" />
			<path d="M110 38 C116 28, 125 28, 126 36 C118 40, 113 40, 110 38 Z" fill="#95bd5d" />

			<!-- Lush Pink Hoa Đào Blossom Clusters -->
			<use href="#{flowerId}" transform="translate(88 32) scale(1.06) rotate(8)" />
			<use href="#{flowerId}" transform="translate(64 46) scale(0.95) rotate(-16)" />
			<use href="#{flowerId}" transform="translate(114 42) scale(0.98) rotate(22)" />
			<use href="#{flowerId}" transform="translate(42 64) scale(0.92) rotate(-12)" />
			<use href="#{flowerId}" transform="translate(136 58) scale(0.96) rotate(14)" />
			<use href="#{flowerId}" transform="translate(94 68) scale(1.08) rotate(-20)" />
			<use href="#{flowerId}" transform="translate(26 86) scale(0.86) rotate(18)" />
			<use href="#{flowerId}" transform="translate(60 88) scale(0.9) rotate(-8)" />
			<use href="#{flowerId}" transform="translate(118 82) scale(0.92) rotate(26)" />
			<use href="#{flowerId}" transform="translate(150 74) scale(0.84) rotate(-15)" />
			<use href="#{flowerId}" transform="translate(46 106) scale(0.82) rotate(12)" />
			<use href="#{flowerId}" transform="translate(82 108) scale(0.86) rotate(-24)" />
			<use href="#{flowerId}" transform="translate(130 28) scale(0.76) rotate(10)" />

			<!-- Plump Deep-Pink Peach Buds -->
			<circle cx="44" cy="30" r="3.6" fill="#df4c7c" />
			<circle cx="28" cy="62" r="3.3" fill="#e86490" />
			<circle cx="148" cy="52" r="3.5" fill="#df4c7c" />
			<circle cx="102" cy="22" r="3.1" fill="#e86490" />
			<circle cx="72" cy="72" r="3.2" fill="#df4c7c" />

			<!-- Soil & Moss Mound -->
			<ellipse cx="90" cy="154" rx="34" ry="6.5" fill="#5e453b" />
			<ellipse cx="82" cy="153" rx="14" ry="3.4" fill="#738f48" />
			<ellipse cx="101" cy="154" rx="12" ry="3" fill="#637e3c" />

			<!-- Ceramic Tết Pot -->
			<path
				d="M52 155 H128 L120 194 C119 198, 114 201, 108 201 H72 C66 201, 61 198, 60 194 Z"
				fill="url(#{potGradId})"
				stroke="#f5c964"
				stroke-width="1.3"
			/>
			<!-- Pot Rim -->
			<rect
				x="47"
				y="148"
				width="86"
				height="9"
				rx="4.5"
				fill="#b42c40"
				stroke="#f7cf6c"
				stroke-width="1.3"
			/>
			<!-- Embossed Gold Diamond Motif on Pot -->
			<polygon
				points="90,165 103,178 90,191 77,178"
				fill="#851526"
				stroke="#f7cf6c"
				stroke-width="1.15"
			/>
			<polygon
				points="90,169 99,178 90,187 81,178"
				fill="none"
				stroke="#ffe599"
				stroke-width="0.7"
			/>
			<circle cx="90" cy="178" r="2.2" fill="#ffe082" />
		</svg>
	{:else}
		<!-- Potted Southern Vietnamese Golden Apricot Blossom Tree (Chậu Cây Mai Vàng) -->
		<svg class="h-full w-full overflow-visible" viewBox="0 0 180 212" fill="none">
			<defs>
				<linearGradient
					id={potGradId}
					x1="48"
					y1="154"
					x2="132"
					y2="202"
					gradientUnits="userSpaceOnUse"
				>
					<stop offset="0%" stop-color="#b82436" />
					<stop offset="55%" stop-color="#8e1626" />
					<stop offset="100%" stop-color="#610d19" />
				</linearGradient>

				<!-- 5-Petal Golden Hoa Mai Blossom -->
				<g id={flowerId}>
					<path d="M0 -1.8 C-5 -5.8, -5 -13.8, 0 -14.2 C5 -13.8, 5 -5.8, 0 -1.8 Z" fill="#f8be24" />
					<path
						d="M0 -1.8 C-5 -5.8, -5 -13.8, 0 -14.2 C5 -13.8, 5 -5.8, 0 -1.8 Z"
						fill="#ffda58"
						transform="rotate(72)"
					/>
					<path
						d="M0 -1.8 C-5 -5.8, -5 -13.8, 0 -14.2 C5 -13.8, 5 -5.8, 0 -1.8 Z"
						fill="#f8be24"
						transform="rotate(144)"
					/>
					<path
						d="M0 -1.8 C-5 -5.8, -5 -13.8, 0 -14.2 C5 -13.8, 5 -5.8, 0 -1.8 Z"
						fill="#ffda58"
						transform="rotate(216)"
					/>
					<path
						d="M0 -1.8 C-5 -5.8, -5 -13.8, 0 -14.2 C5 -13.8, 5 -5.8, 0 -1.8 Z"
						fill="#f3b21a"
						transform="rotate(288)"
					/>
					<circle cx="0" cy="0" r="3.2" fill="#c44e16" />
					<circle cx="0" cy="0" r="1.4" fill="#ffeb99" />
				</g>
			</defs>

			<!-- Soft Ground Shadow -->
			<ellipse cx="90" cy="202" rx="46" ry="7" fill="currentColor" fill-opacity="0.12" />

			<!-- Sculpted Woody Bonsai Trunk & Branches (Mirrored to Bow Gently Toward Center) -->
			<g
				class="stroke-[#623b2c] dark:stroke-[#9a6852]"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<!-- Main S-curved trunk -->
				<path d="M90 156 C94 134, 108 120, 98 96 C88 74, 78 58, 92 34" stroke-width="7.5" />
				<!-- Lower-right sweeping bough -->
				<path d="M102 118 C122 110, 138 100, 158 86" stroke-width="4.2" />
				<path d="M134 102 C140 86, 144 74, 152 62" stroke-width="2.6" />
				<!-- Mid-left sweeping bough -->
				<path d="M96 98 C72 92, 50 88, 28 74" stroke-width="4.1" />
				<path d="M58 88 C50 74, 44 62, 32 52" stroke-width="2.5" />
				<!-- Upper-right twig -->
				<path d="M92 68 C110 58, 124 46, 136 30" stroke-width="3.2" />
				<!-- Upper-left crown twig -->
				<path d="M88 52 C72 42, 60 34, 48 24" stroke-width="2.8" />
			</g>

			<!-- Tiny Hanging Red-Gold Khánh Tết Charm on Lower-Left Mai Bough -->
			<g transform="translate(46 84)">
				<line x1="0" y1="0" x2="0" y2="9" stroke="#e5b038" stroke-width="1.1" />
				<polygon points="0,8 8,16 0,24 -8,16" fill="#b91d30" stroke="#f7cc62" stroke-width="1" />
				<line
					x1="0"
					y1="24"
					x2="0"
					y2="34"
					stroke="#d8273c"
					stroke-width="1.5"
					stroke-linecap="round"
				/>
			</g>

			<!-- Fresh Spring Leaf Shoots -->
			<path d="M144 96 C154 96, 160 103, 156 109 C147 106, 143 102, 144 96 Z" fill="#92b44c" />
			<path d="M38 62 C28 60, 21 66, 25 72 C34 71, 38 67, 38 62 Z" fill="#a2c258" />
			<path d="M108 46 C116 38, 114 28, 106 28 C102 36, 103 43, 108 46 Z" fill="#92b44c" />
			<path d="M70 38 C64 28, 55 28, 54 36 C62 40, 67 40, 70 38 Z" fill="#a2c258" />

			<!-- Lush Golden Hoa Mai Blossom Clusters -->
			<use href="#{flowerId}" transform="translate(92 32) scale(1.08) rotate(-10)" />
			<use href="#{flowerId}" transform="translate(116 46) scale(0.96) rotate(16)" />
			<use href="#{flowerId}" transform="translate(66 42) scale(0.98) rotate(-22)" />
			<use href="#{flowerId}" transform="translate(138 64) scale(0.92) rotate(12)" />
			<use href="#{flowerId}" transform="translate(44 58) scale(0.96) rotate(-14)" />
			<use href="#{flowerId}" transform="translate(86 68) scale(1.1) rotate(20)" />
			<use href="#{flowerId}" transform="translate(154 86) scale(0.86) rotate(-18)" />
			<use href="#{flowerId}" transform="translate(120 88) scale(0.9) rotate(8)" />
			<use href="#{flowerId}" transform="translate(62 82) scale(0.92) rotate(-26)" />
			<use href="#{flowerId}" transform="translate(30 74) scale(0.84) rotate(15)" />
			<use href="#{flowerId}" transform="translate(134 106) scale(0.82) rotate(-12)" />
			<use href="#{flowerId}" transform="translate(98 108) scale(0.88) rotate(24)" />
			<use href="#{flowerId}" transform="translate(50 28) scale(0.76) rotate(-10)" />

			<!-- Unopened Golden-Lime Mai Buds -->
			<circle cx="136" cy="30" r="3.6" fill="#f7be24" stroke="#7f9f3e" stroke-width="1.1" />
			<circle cx="152" cy="62" r="3.4" fill="#ffd854" stroke="#7f9f3e" stroke-width="1.1" />
			<circle cx="32" cy="52" r="3.5" fill="#f7be24" stroke="#7f9f3e" stroke-width="1.1" />
			<circle cx="78" cy="22" r="3.1" fill="#ffd854" stroke="#7f9f3e" stroke-width="1" />
			<circle cx="108" cy="72" r="3.2" fill="#f7be24" stroke="#7f9f3e" stroke-width="1" />

			<!-- Soil & Moss Mound -->
			<ellipse cx="90" cy="154" rx="34" ry="6.5" fill="#5e453b" />
			<ellipse cx="98" cy="153" rx="14" ry="3.4" fill="#7c9646" />
			<ellipse cx="79" cy="154" rx="12" ry="3" fill="#6a843d" />

			<!-- Red-Gold Ceramic Tết Pot -->
			<path
				d="M52 155 H128 L120 194 C119 198, 114 201, 108 201 H72 C66 201, 61 198, 60 194 Z"
				fill="url(#{potGradId})"
				stroke="#f7cc60"
				stroke-width="1.35"
			/>
			<!-- Pot Rim -->
			<rect
				x="47"
				y="148"
				width="86"
				height="9"
				rx="4.5"
				fill="#a81d30"
				stroke="#f8d26b"
				stroke-width="1.35"
			/>
			<!-- Circular Embossed Gold Medallion on Pot -->
			<circle cx="90" cy="178" r="12" fill="#7c1220" stroke="#f7cf6c" stroke-width="1.15" />
			<circle
				cx="90"
				cy="178"
				r="8.2"
				fill="none"
				stroke="#ffe599"
				stroke-width="0.7"
				stroke-dasharray="2 1.8"
			/>
			<circle cx="90" cy="178" r="2.6" fill="#ffd858" />
		</svg>
	{/if}
</span>
