// Which Spotify playlists are club weeks, and which DD/MM each one is for.
// Kept free of other imports so it can be unit tested on its own.

// Matches "Sunday Bangers - 23/08" and variants such as
//   'Sunday "Ry" Bangers - 06/09'  (quotes / nickname between the words)
//   "Sunday Banger 23/08"           (singular)
//   "SundayBangers 23 / 08"         (missing or extra spaces)
// Anything may sit between "Sunday" and "Banger(s)"; a DD/MM must follow.
const PLAYLIST_NAME_RE = /^\s*sunday.*?bangers?\b.*?(\d{1,2})\s*\/\s*(\d{1,2})/i;
const DATE_RE = /(\d{1,2})\s*\/\s*(\d{1,2})/;

// Club weeks whose names don't fit the pattern, included by playlist id.
export const EXTRA_PLAYLIST_IDS: ReadonlySet<string> = new Set([
  "4vjXP9EsqOHgfoYHQ3bkgE", // "Sunday 21/12" — no "Bangers" in the name
]);

export interface ClubWeek {
  day: number;
  month: number;
}

/** The club week a playlist is for, or null if it isn't a club playlist. */
export function matchClubPlaylist(
  name: string,
  id: string,
  extraIds: ReadonlySet<string> = EXTRA_PLAYLIST_IDS,
): ClubWeek | null {
  const match = name.match(PLAYLIST_NAME_RE) ?? (extraIds.has(id) ? name.match(DATE_RE) : null);
  if (!match) return null;
  return { day: Number(match[1]), month: Number(match[2]) };
}
