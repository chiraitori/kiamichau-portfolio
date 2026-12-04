export type SocialIconKey = 'youtube' | 'tiktok' | 'facebook' | 'discord' | 'x' | 'email';
export type DonationIconKey = 'bank' | 'qrcode' | 'globe' | 'creditcard' | 'gift' | 'zypage';

export interface SocialLink {
	readonly name: string;
	readonly url: string;
	readonly handle: string;
	readonly category: 'social' | 'community' | 'contact';
	readonly iconKey: SocialIconKey;
	readonly badge?: string;
	readonly description: string;
}

export interface DonationLink {
	readonly name: string;
	readonly url: string;
	readonly note: string;
	readonly recommended?: boolean;
	readonly iconKey: DonationIconKey;
	readonly noStreamAlert?: boolean;
}

export interface BankDetails {
	readonly bankName: string;
	readonly bankFullName: string;
	readonly accountNumber: string;
	readonly accountHolder: string;
	readonly qrWebpUrl: string;
	readonly qrJpgUrl: string;
	readonly carrdUrl: string;
	readonly messageQuote: string;
}

export interface CreatorStats {
	readonly youtubeSubs: string;
	readonly tiktokFollowers: string;
}

export interface CreatorProfile {
	readonly name: string;
	readonly realName: string;
	readonly title: string;
	readonly birthYear: number;
	readonly location: string;
	readonly languages: readonly string[];
	readonly email: string;
	readonly avatarUrl: string;
	readonly avatarWebpUrl: string;
	readonly bannerUrl: string;
	readonly bannerWebpUrl: string;
	readonly bioGreeting: string;
	readonly warning: string;
	readonly scheduleNote: string;
	readonly discordTip: string;
	readonly discordDemoVideoUrl: string;
	readonly stats: CreatorStats;
	readonly bankDetails: BankDetails;
	readonly socials: readonly SocialLink[];
	readonly donations: readonly DonationLink[];
}
