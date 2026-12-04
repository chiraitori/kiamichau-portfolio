import type {
	BankDetails,
	CreatorProfile,
	CreatorStats,
	DonationLink,
	SocialIconKey,
	SocialLink
} from './profile.types';

/**
 * Rich Domain Entity encapsulating profile queries and structured SEO schema generation.
 */
export class CreatorProfileModel {
	private readonly data: CreatorProfile;

	constructor(data: CreatorProfile) {
		this.data = data;
	}

	get name(): string {
		return this.data.name;
	}

	get realName(): string {
		return this.data.realName;
	}

	get title(): string {
		return this.data.title;
	}

	get birthYear(): number {
		return this.data.birthYear;
	}

	get location(): string {
		return this.data.location;
	}

	get languagesDisplay(): string {
		return this.data.languages.join(' & ');
	}

	get email(): string {
		return this.data.email;
	}

	get avatarUrl(): string {
		return this.data.avatarUrl;
	}

	get avatarWebpUrl(): string {
		return this.data.avatarWebpUrl;
	}

	get bannerUrl(): string {
		return this.data.bannerUrl;
	}

	get bannerWebpUrl(): string {
		return this.data.bannerWebpUrl;
	}

	get warning(): string {
		return this.data.warning;
	}

	get scheduleNote(): string {
		return this.data.scheduleNote;
	}

	get discordTip(): string {
		return this.data.discordTip;
	}

	get discordDemoVideoUrl(): string {
		return this.data.discordDemoVideoUrl;
	}

	get defaultStats(): CreatorStats {
		return this.data.stats;
	}

	get bankDetails(): BankDetails {
		return this.data.bankDetails;
	}

	get socials(): readonly SocialLink[] {
		return this.data.socials;
	}

	get donations(): readonly DonationLink[] {
		return this.data.donations;
	}

	get fullDisplayName(): string {
		return `${this.data.name} (${this.data.realName})`;
	}

	getSocialByKey(key: SocialIconKey): SocialLink | undefined {
		return this.data.socials.find((social) => social.iconKey === key);
	}

	getCommunityUrl(fallback = 'https://discord.com'): string {
		return this.data.socials.find((social) => social.category === 'community')?.url ?? fallback;
	}

	getSocialUrl(key: SocialIconKey, fallback: string): string {
		return this.getSocialByKey(key)?.url ?? fallback;
	}

	getQuickConnectSocials(
		order: readonly SocialIconKey[] = ['youtube', 'discord', 'tiktok', 'facebook', 'x']
	): SocialLink[] {
		return order
			.map((key) => this.getSocialByKey(key))
			.filter((social): social is SocialLink => social !== undefined);
	}

	buildPersonJsonLdScript(origin: string, description: string): string {
		const canonicalUrl = `${origin}/`;
		const previewImage = `${origin}${this.data.avatarUrl}`;
		const schema = {
			'@context': 'https://schema.org',
			'@type': 'Person',
			name: this.data.name,
			alternateName: this.data.realName,
			description,
			url: canonicalUrl,
			image: previewImage,
			jobTitle: this.data.title,
			sameAs: this.data.socials
				.filter((social) => social.url.startsWith('http'))
				.map((social) => social.url)
		};

		const serialized = JSON.stringify(schema).replace(/</g, '\\u003c');
		return `<script type="application/ld+json">${serialized}<` + '/script>';
	}
}
