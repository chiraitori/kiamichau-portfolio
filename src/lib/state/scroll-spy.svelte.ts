/**
 * Single Responsibility:
 * Tracks the currently active page section via IntersectionObserver and bottom-of-page fallback.
 */
export class SectionScrollSpy {
	private readonly sectionIds: readonly string[];
	activeSection = $state('home');

	constructor(sectionIds: readonly string[]) {
		this.sectionIds = sectionIds;
	}

	setActive(id: string): void {
		this.activeSection = id;
	}

	observe(): () => void {
		if (typeof document === 'undefined' || typeof window === 'undefined') {
			return () => {};
		}

		const elements = this.sectionIds
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);

		if (elements.length === 0) {
			this.activeSection = '';
			return () => {};
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						this.activeSection = entry.target.id;
					}
				}
			},
			{ rootMargin: '-20% 0px -60% 0px', threshold: 0 }
		);

		for (const el of elements) {
			observer.observe(el);
		}

		const lastId = this.sectionIds[this.sectionIds.length - 1];
		const onScroll = () => {
			if (
				lastId &&
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24
			) {
				this.activeSection = lastId;
			}
		};

		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			observer.disconnect();
			window.removeEventListener('scroll', onScroll);
		};
	}
}
