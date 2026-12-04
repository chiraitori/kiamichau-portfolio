export interface ErrorMeme {
	readonly id: string;
	readonly gif: string;
	readonly webp: string | null;
	readonly alt: string;
	readonly badge: string;
	readonly heading: string;
	readonly desc: string;
}

export const ERROR_MEMES: readonly ErrorMeme[] = [
	{
		id: 'haachama-bruh',
		gif: '/error/haachama-bruh.gif',
		webp: '/error/haachama-bruh.webp',
		alt: 'Haachama bruh confused',
		badge: 'HAACHAMA CHAMA~',
		heading: 'Bạn dạng lạc lúi? :)))',
		desc: 'HAACHAMA CHAMA~ Có vẻ bạn đã đi lạc vào một chiều không gian không tồn tại rồi! Đừng hoảng sợ, để Kiami Châu dẫn đường về nhà nghen ~'
	},
	{
		id: 'haachama-nonono',
		gif: '/error/haachama-nonono.gif',
		webp: '/error/haachama-nonono.webp',
		alt: 'Haachama panic nonono',
		badge: 'HAACHAMA PANIC',
		heading: 'NO NO NO NO! Lạc rồi! 😱',
		desc: 'Chạy đâu cho thoát khỏi chiều không gian hỗn mang của Haachama đây? Mau bấm nút quay về trước khi bị lôi đi nấu lẩu nghen!'
	},
	{
		id: 'haachama-floor',
		gif: '/error/haachama-floor.gif',
		webp: '/error/haachama-floor.webp',
		alt: 'Chibi Haachama sitting on floor wiggling',
		badge: 'CHIBI HAACHAMA',
		heading: 'Ủa rồi đi đâu đây ta? :D',
		desc: 'Lạc vào đây thì chỉ có nước ngồi bệt xuống lắc lư theo điệu nhảy của Haachama thôi, trang này không có thật đâu bạn ơiii ~'
	},
	{
		id: 'zoro-lost',
		gif: '/error/zoro-lost.gif',
		webp: null,
		alt: 'Zoro getting lost',
		badge: 'THÁNH LẠC ĐƯỜNG ZORO',
		heading: 'Oh wait... đây là đâu?!',
		desc: 'Đến người đi đường thẳng còn lạc được thì trang web này lạc lối cũng là chuyện thường tình. Để Kiami Châu chỉ đường lại cho nè!'
	},
	{
		id: 'memcho-confused',
		gif: '/error/memcho-confused.gif',
		webp: null,
		alt: 'Memcho eyes swirling confused',
		badge: 'MEMCHO CONFUSED',
		heading: 'Tọa độ này lạ quá ta?',
		desc: 'Mắt đã xoay mòng mòng đầy dấu chấm hỏi luôn rồi! Trang này không tồn tại đâu, bấm nút quay về trang chủ thôi nào!'
	}
];
