import { test } from "node:test";
import assert from "node:assert/strict";
import { matchClubPlaylist } from "./playlistName.ts";

const week = (day: number, month: number) => ({ day, month });
const match = (name: string, id = "some-id") => matchClubPlaylist(name, id);

test("plain names", () => {
  assert.deepEqual(match("Sunday Bangers - 23/08"), week(23, 8));
  assert.deepEqual(match("Sunday Banger - 23/08"), week(23, 8));
  assert.deepEqual(match("sunday bangers 1/2"), week(1, 2));
  assert.deepEqual(match("SUNDAY BANGERS - 07/09"), week(7, 9));
});

test("quotes and nicknames between Sunday and Bangers", () => {
  assert.deepEqual(match('Sunday "Ry" Bangers - 06/09'), week(6, 9));
  assert.deepEqual(match("Sunday \u201cRy\u201d Bangers - 06/09"), week(6, 9)); // curly quotes
  assert.deepEqual(match("Sunday 'Ry' Bangers - 06/09"), week(6, 9));
  assert.deepEqual(match("Sunday \u2018Ry\u2019 Bangers - 06/09"), week(6, 9));
  assert.deepEqual(match("Sunday Ry Bangers - 06/09"), week(6, 9));
  assert.deepEqual(match('Sunday "Big Ry" Bangers - 13/09'), week(13, 9));
  assert.deepEqual(match("Sunday (Ry's) Bangers 13/09"), week(13, 9));
  assert.deepEqual(match("Sunday Bangers \"Ry\" - 13/09"), week(13, 9)); // nickname after
  assert.deepEqual(match("Sunday Bangers 🔥 13/09"), week(13, 9));
});

test("spacing variants", () => {
  assert.deepEqual(match("Sunday  Bangers  -  23/08"), week(23, 8));
  assert.deepEqual(match("SundayBangers - 23/08"), week(23, 8));
  assert.deepEqual(match("Sunday Bangers-23/08"), week(23, 8));
  assert.deepEqual(match("Sunday Bangers 23 / 08"), week(23, 8));
  assert.deepEqual(match("  Sunday Bangers - 23/08  "), week(23, 8));
  assert.deepEqual(match("Sunday\u00a0Bangers\u00a0-\u00a023/08"), week(23, 8)); // non-breaking spaces
  assert.deepEqual(match("Sunday\tBangers - 23/08"), week(23, 8));
});

test("takes the DD/MM, not other numbers in the name", () => {
  assert.deepEqual(match("Sunday Bangers vol 2 - 23/08"), week(23, 8));
  assert.deepEqual(match("Sunday Bangers 2.0 - 4/10"), week(4, 10));
});

test("non-club playlists are ignored", () => {
  assert.equal(match("Sunday Bangers"), null); // no date
  assert.equal(match("Sunday 21/12"), null); // no Bangers, not allowlisted
  assert.equal(match("Monday Bangers - 23/08"), null);
  assert.equal(match("Bangers - 23/08"), null);
  assert.equal(match("Best of Sunday Bangers 23/08"), null); // must start with Sunday
  assert.equal(match("Sunday Bangerz 23/08"), null);
  assert.equal(match("Sunday Bangers 23-08"), null); // slash only
  assert.equal(match("Discover Weekly"), null);
});

test("allowlisted playlist ids only need a date", () => {
  assert.deepEqual(match("Sunday 21/12", "4vjXP9EsqOHgfoYHQ3bkgE"), week(21, 12));
  assert.equal(match("Sunday", "4vjXP9EsqOHgfoYHQ3bkgE"), null);
  assert.deepEqual(matchClubPlaylist("Club night 5/1", "x", new Set(["x"])), week(5, 1));
});
