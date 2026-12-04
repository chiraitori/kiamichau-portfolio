import type { Handle } from '@sveltejs/kit';
import { SeasonCalendar } from '$lib/domain/season-calendar';
import { isSeasonId } from '$lib/domain/season.types';

const seasonCalendar = new SeasonCalendar();

/**
 * Injects the dynamically computed holiday season (using Vietnamese lunar calendar)
 * directly into SSR HTML so there is zero FOUC and zero hardcoded date logic in `app.html`.
 */
export const handle: Handle = async ({ event, resolve }) => {
	const querySeason = event.url.searchParams.get('season');
	const resolvedSeason = isSeasonId(querySeason)
		? querySeason
		: seasonCalendar.detectDefaultSeason(new Date());

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%kiami.season%', resolvedSeason)
	});
};
