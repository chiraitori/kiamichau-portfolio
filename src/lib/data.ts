import { CreatorProfileModel } from '$lib/domain/profile.model';
import type { CreatorProfile } from '$lib/domain/profile.types';

export type {
	BankDetails,
	CreatorProfile,
	CreatorStats,
	DonationIconKey,
	DonationLink,
	SocialIconKey,
	SocialLink
} from '$lib/domain/profile.types';
export { CreatorProfileModel } from '$lib/domain/profile.model';

export const profileData: CreatorProfile = {
	name: 'Kiami Châu',
	realName: 'Châu Hoàng Long',
	title: 'Content Creator & Streamer',
	birthYear: 2001,
	location: 'TP. Hồ Chí Minh',
	languages: ['Tiếng Việt', 'English'],
	email: 'kiamichau@gmail.com',
	avatarUrl: '/avatar.png',
	avatarWebpUrl: '/avatar.webp',
	bannerUrl: '/banner.jpg',
	bannerWebpUrl: '/banner.webp',
	bioGreeting: 'Hellu mọi người! Mình là Kiami Châu, một content creator & streamer tự do.',
	warning: 'NGOÀI CÁC ACCOUNT MÌNH ĐỂ Ở ĐÂY THÌ MÌNH KHÔNG CÓ BẤT KÌ TÀI KHOẢN NÀO KHÁC.',
	scheduleNote:
		'Lịch stream mình đăng trong Discord. Tuần nào đổi giờ mình cũng báo ở đó trước nên nhớ ghé xem nha.',
	discordTip:
		'Lỡ bấm link mời không vào được thì bạn mở mục Khám phá (Discover) trên Discord rồi gõ "Thánh đường Kiamị Châu" là ra liền.',
	discordDemoVideoUrl:
		'https://pub-dacee17aa371477bb160dbcf7313433e.r2.dev/demo/video/discord-demo-1080.mp4',
	stats: {
		youtubeSubs: '10.7K',
		tiktokFollowers: '48.7K'
	},
	bankDetails: {
		bankName: 'Vietcombank',
		bankFullName: 'Ngoại thương Việt Nam',
		accountNumber: '0251002781774',
		accountHolder: 'CHAU HOANG LONG',
		qrWebpUrl: '/donations/vcb-qr.webp',
		qrJpgUrl: '/donations/vcb-qr.jpg',
		carrdUrl: 'https://kiamibanking.carrd.co/',
		messageQuote:
			'"P/s: có gì mọi người ghi chú tên mình với kèm theo lời nhắn càng tốt nghen ;> tui sẽ đọc hếttt. Cảm ơn mọi ngườiii ♥"'
	},
	socials: [
		{
			name: 'YouTube',
			url: 'https://www.youtube.com/@KiamiChau?sub_confirmation=1',
			handle: '@KiamiChau',
			category: 'social',
			iconKey: 'youtube',
			description: 'Video highlight, reaction & series dài tập'
		},
		{
			name: 'TikTok',
			url: 'https://www.tiktok.com/@kiami.chau',
			handle: '@kiami.chau',
			category: 'social',
			iconKey: 'tiktok',
			description: 'Short clips, funny moments hàng ngày'
		},
		{
			name: 'Facebook',
			url: 'https://www.facebook.com/kiamichau/',
			handle: 'kiamichau',
			category: 'social',
			iconKey: 'facebook',
			description: 'Cập nhật đời sống & thông báo fanpage'
		},
		{
			name: 'Discord',
			url: 'https://discord.com/servers/thanh-duong-kiami-chau-1078935785522331688',
			handle: 'Thánh đường Kiamị Châu',
			category: 'community',
			iconKey: 'discord',
			badge: 'Official Sanctuary',
			description: 'Giao lưu cộng đồng & cập nhật lịch stream tức thì'
		},
		{
			name: 'X (Twitter)',
			url: 'https://x.com/KiamiChau',
			handle: '@KiamiChau',
			category: 'social',
			iconKey: 'x',
			description: 'Thoughts & cập nhật nhanh'
		},
		{
			name: 'Email',
			url: 'mailto:kiamichau@gmail.com',
			handle: 'kiamichau@gmail.com',
			category: 'contact',
			iconKey: 'email',
			description: 'Liên hệ công việc & hợp tác'
		}
	],
	donations: [
		{
			name: 'WESCAN',
			url: 'https://wescan.vn/kiamichau',
			iconKey: 'qrcode',
			note: 'Cổng donate quét mã QR & thông báo live',
			recommended: true
		},
		{
			name: 'Vietcombank',
			url: 'https://kiamibanking.carrd.co/',
			iconKey: 'bank',
			note: 'Chuyển khoản trực tiếp qua ngân hàng',
			noStreamAlert: true
		},
		{
			name: 'Sociabuzz',
			url: 'https://sociabuzz.com/kiamichau/donate',
			iconKey: 'globe',
			note: 'Ủng hộ qua thẻ và ví quốc tế'
		},
		{
			name: 'PayPal',
			url: 'https://www.paypal.com/paypalme/KiamiChau',
			iconKey: 'creditcard',
			note: 'Dành cho anh em bạn bè ở nước ngoài'
		},
		{
			name: 'Gank',
			url: 'https://ganknow.com/KiamiChau/tip',
			iconKey: 'gift',
			note: 'Gửi tip hoặc quà trên Gank'
		},
		{
			name: 'ZyPage',
			url: 'https://zypage.com/kiamichau',
			iconKey: 'zypage',
			note: 'Ủng hộ trực tiếp qua ZyPage',
			noStreamAlert: true
		}
	]
};

export const profileModel = new CreatorProfileModel(profileData);
