import { dev } from '$app/environment';
import {
	CompositeClipboardWriter,
	NavigatorClipboardWriter,
	TextareaFallbackClipboardWriter
} from '$lib/core/clipboard-writer';
import { FestiveEffectBus } from '$lib/core/event-bus';
import { BrowserMediaQueryMonitor } from '$lib/core/media-query';
import { BrowserWebStorage } from '$lib/core/storage';
import { ERROR_MEMES } from '$lib/domain/error-meme';
import { FestiveWishDeck } from '$lib/domain/festive-wishes';
import { VnLunarCalendarProvider } from '$lib/domain/lunar-calendar';
import { SeasonCalendar } from '$lib/domain/season-calendar';
import type { ActiveSeasonId } from '$lib/domain/season.types';
import { ClipboardController } from '$lib/state/clipboard.svelte';
import { HolidayCountdownController } from '$lib/state/countdown.svelte';
import { ErrorMemeRotator } from '$lib/state/error-meme.svelte';
import { SeasonController } from '$lib/state/season.svelte';
import { ThemeController } from '$lib/state/theme.svelte';

/**
 * Client Composition Root (DIP):
 * Wires concrete browser adapters and Vietnamese lunar calendar provider into controllers.
 */
const localStorageAdapter = new BrowserWebStorage('local');
const sessionStorageAdapter = new BrowserWebStorage('session');
const mediaMonitor = new BrowserMediaQueryMonitor();
const seasonCalendar = new SeasonCalendar(new VnLunarCalendarProvider());
const clipboardWriter = new CompositeClipboardWriter([
	new NavigatorClipboardWriter(),
	new TextareaFallbackClipboardWriter()
]);

export const theme = new ThemeController(localStorageAdapter, mediaMonitor);
export const season = new SeasonController(localStorageAdapter, mediaMonitor, seasonCalendar, dev);
export const clipboard = new ClipboardController(clipboardWriter);
export const festiveEffects = new FestiveEffectBus();

export function createErrorMemeRotator(): ErrorMemeRotator {
	return new ErrorMemeRotator(ERROR_MEMES, sessionStorageAdapter);
}

export function createHolidayCountdown(
	initialSeason: ActiveSeasonId = 'christmas'
): HolidayCountdownController {
	return new HolidayCountdownController(initialSeason, seasonCalendar);
}

export function createFestiveWishDeck(): FestiveWishDeck {
	return new FestiveWishDeck();
}
