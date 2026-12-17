// Some members have added tracks from more than one Spotify account. Credit
// every alias to the member's main id so they appear once on the dashboard.
export const MEMBER_ALIASES: Readonly<Record<string, string>> = {
  xjemn9izr7tqw5bc9troryn8u: "tigercore", // Ryan's second account (19/10/2025)
};

/** The member id a Spotify user's additions are credited to. */
export function canonicalMemberId(
  spotifyUserId: string,
  aliases: Readonly<Record<string, string>> = MEMBER_ALIASES,
): string {
  return Object.hasOwn(aliases, spotifyUserId) ? aliases[spotifyUserId] : spotifyUserId;
}
