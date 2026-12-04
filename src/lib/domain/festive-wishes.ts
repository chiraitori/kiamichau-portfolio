import type { ActiveSeasonId } from './season.types';

export interface FestiveWish {
	readonly id: string;
	readonly tag: string;
	readonly bonusLabel?: string;
	readonly message: string;
	readonly signature: string;
}

export interface FestiveCardThemeCopy {
	readonly title: string;
	readonly subtitle: string;
	readonly openActionLabel: string;
	readonly redrawActionLabel: string;
}

export const FESTIVE_CARD_COPY: Readonly<Record<ActiveSeasonId, FestiveCardThemeCopy>> = {
	christmas: {
		title: 'Hộp quà Noel từ Kiami',
		subtitle: 'Mở thử xem hôm nay Kiami nhắn gì cho bạn nè.',
		openActionLabel: 'Mở hộp quà',
		redrawActionLabel: 'Rút lời chúc khác'
	},
	newyear: {
		title: 'Thiệp Giao Thừa từ Kiami',
		subtitle: 'Rút một quẻ đầu năm hoặc bấm bắn pháo hoa ăn mừng.',
		openActionLabel: 'Rút quẻ Năm Mới',
		redrawActionLabel: 'Rút quẻ khác'
	},
	tet: {
		title: 'Bao Lì Xì Ngày Tết',
		subtitle: 'Xé bao lấy vía mai đào đầu năm từ Kiami nghen.',
		openActionLabel: 'Xé bao lì xì',
		redrawActionLabel: 'Xé bao khác'
	}
};

/**
 * Written with /no-ai-slop, /viet-nhu-nguoi, and /human structural rules:
 * Specific details, direct spoken Vietnamese tone, no AI greeting-card clichés or em-dashes.
 */
export const FESTIVE_WISHES: Readonly<Record<ActiveSeasonId, readonly FestiveWish[]>> = {
	christmas: [
		{
			id: 'xmas-cocoa',
			tag: 'Cacao nóng',
			message:
				'Tối nay lạnh đó, pha ly cacao hoặc trà sữa ấm rồi trùm mền coi clip cho khỏe, đừng thức tới 3 giờ sáng nữa nghen.',
			signature: 'Kiami Châu'
		},
		{
			id: 'xmas-gacha',
			tag: 'Vía gacha',
			message:
				'Noel này tui gửi bạn vía quay banner không lệch rate, đánh rank gặp đồng đội biết nhìn minimap.',
			signature: 'Kiami Châu'
		},
		{
			id: 'xmas-sanctuary',
			tag: 'Thánh Đường',
			message:
				'Đi chơi Noel ngoài đường kẹt xe mệt thì về mở Discord lên, trong Thánh Đường lúc nào cũng có người thức nói nhảm chung.',
			signature: 'Kiami Châu'
		},
		{
			id: 'xmas-deadline',
			tag: 'Xong việc sớm',
			message:
				'Chúc mấy cái deadline cuối tháng 12 trôi nhanh gọn, để tối 24 khỏi phải ôm laptop chạy bài trong quán cà phê.',
			signature: 'Kiami Châu'
		},
		{
			id: 'xmas-cookie',
			tag: 'Quà nhỏ',
			message:
				'Cảm ơn bạn cả năm nay hay ghé coi stream với thả tim. Chưa tặng bánh quy thiệt được nên gửi trước cái pháo sao ở đây nha.',
			signature: 'Kiami Châu'
		}
	],
	newyear: [
		{
			id: 'ny-sleep',
			tag: 'Ngủ đúng giờ',
			bonusLabel: 'Quẻ Đại Cát · Ngủ Đủ Giấc',
			message:
				'Năm mới chúc bạn ngủ đủ 7 tiếng mỗi đêm. Mình thì chưa chắc làm được, nhưng bạn cứ làm trước đi nha.',
			signature: 'Kiami Châu'
		},
		{
			id: 'ny-money',
			tag: 'Ví rủng rỉnh',
			bonusLabel: 'Quẻ Thượng Cát · Tài Lộc',
			message:
				'Chúc năm mới lương thưởng về đều, cuối tháng mở app ngân hàng lên thấy số dư vẫn còn cười nổi.',
			signature: 'Kiami Châu'
		},
		{
			id: 'ny-luck',
			tag: 'Hên cả năm',
			bonusLabel: 'Quẻ Khai Xuân · Mở Bát Hên',
			message:
				'Mong mấy chuyện xui của năm cũ ở lại hết tháng 12. Qua ngày 1/1 là mở màn bằng tin vui liền luôn.',
			signature: 'Kiami Châu'
		},
		{
			id: 'ny-stream',
			tag: 'Hẹn kèo mới',
			bonusLabel: 'Quẻ Tụ Hội · Thánh Đường',
			message:
				'Sang năm mới mình vẫn lên stream đều trong Thánh Đường, chúc bạn có nhiều thời gian rảnh hơn để vô tám chuyện chung.',
			signature: 'Kiami Châu'
		},
		{
			id: 'ny-health',
			tag: 'Khỏe re',
			bonusLabel: 'Quẻ Bình An · Khỏe Re',
			message:
				'Năm mới không cần mục tiêu gì to tát đâu, ăn ngon, ít đau lưng, tinh thần thoải mái là thắng đậm rồi.',
			signature: 'Kiami Châu'
		}
	],
	tet: [
		{
			id: 'tet-mai-vang',
			tag: 'Hoa mai 5 cánh',
			bonusLabel: '888.888đ vía phát tài',
			message:
				'Chúc chậu mai trước nhà bạn nở vàng rực đúng sáng Mùng 1, cả năm tiền vô đều như khách ghé chúc Tết.',
			signature: 'Kiami Châu'
		},
		{
			id: 'tet-thit-kho',
			tag: 'Nồi thịt kho',
			bonusLabel: '0kg sau Mùng 5',
			message:
				'Chúc bạn ăn bánh tét củ kiệu với thịt kho hột vịt tới Mùng 5 mà lên cân vẫn không nhích ký nào nha ;>',
			signature: 'Kiami Châu'
		},
		{
			id: 'tet-ne-hoi',
			tag: 'Khiên chống hỏi',
			bonusLabel: '100% né câu hỏi khó',
			message:
				'Tặng bạn lá bùa né gọn mấy câu "bao giờ lấy vợ/chồng" với "lương tháng bao nhiêu" mỗi lần đi chúc Tết họ hàng.',
			signature: 'Kiami Châu'
		},
		{
			id: 'tet-lixi',
			tag: 'Lì xì dày ví',
			bonusLabel: '999.999đ vô gấp đôi ra',
			message:
				'Mong năm nay bạn nhận được nhiều bao lì xì tờ mới cứng, lỡ phải phát lì xì lại thì tiền vô vẫn gấp đôi tiền ra.',
			signature: 'Kiami Châu'
		},
		{
			id: 'tet-saigon',
			tag: 'Nắng Sài Gòn',
			bonusLabel: '10/10 nắng đẹp Sài Gòn',
			message:
				'Sài Gòn mấy ngày Tết nắng đẹp mà đường vắng thích lắm. Đi dạo đường hoa Nguyễn Huệ hay ở nhà cày game đều chúc bạn vui hết cỡ!',
			signature: 'Kiami Châu'
		},
		{
			id: 'tet-mai-dao',
			tag: 'Song xuân Mai Đào',
			bonusLabel: '100% vía tươi rói cả năm',
			message:
				'Dù nhà bạn chưng mai vàng miền Nam hay đào hồng miền Bắc, chúc cả năm tươi rói rạng rỡ từ Mùng 1 tới tận cuối năm!',
			signature: 'Kiami Châu'
		},
		{
			id: 'tet-loto',
			tag: 'Vía lô tô',
			bonusLabel: '∞ vía hô kinh lô tô',
			message:
				'Tết này chơi lô tô với bầu cua chúc bạn hô kinh liên tục, mở bát đầu năm là rinh lộc về nhà liền tay.',
			signature: 'Kiami Châu'
		}
	]
};

/**
 * Single Responsibility:
 * Maintains independent shuffled non-repeating wish decks per active season.
 */
export class FestiveWishDeck {
	private readonly queues = new Map<ActiveSeasonId, number[]>();
	private readonly lastIndices = new Map<ActiveSeasonId, number>();

	private refill(season: ActiveSeasonId): number[] {
		const wishes = FESTIVE_WISHES[season];
		const indices = wishes.map((_, i) => i);
		for (let i = indices.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[indices[i], indices[j]] = [indices[j], indices[i]];
		}
		const lastIdx = this.lastIndices.get(season);
		if (indices.length > 1 && indices[0] === lastIdx) {
			[indices[0], indices[indices.length - 1]] = [indices[indices.length - 1], indices[0]];
		}
		this.queues.set(season, indices);
		return indices;
	}

	draw(season: ActiveSeasonId): FestiveWish {
		const wishes = FESTIVE_WISHES[season];
		let queue = this.queues.get(season);
		if (!queue || queue.length === 0) {
			queue = this.refill(season);
		}
		const nextIndex = queue.shift() ?? 0;
		this.lastIndices.set(season, nextIndex);
		return wishes[nextIndex] ?? wishes[0];
	}
}
