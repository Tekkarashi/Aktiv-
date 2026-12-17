// What's new, and what leads the front page (round 6).
// Every market carries the time it was listed. Everything here is derived from that one field, so a
// CMS only has to set it: the moment a newer market is published it goes first in the list, takes
// the first slot in the carousel, and the oldest of the three drops out. Nothing is picked by hand.
import { markets, type Market } from "./markets";

export const NEW_FOR_HOURS = 72;   // a market wears its "New" pill for three days
export const CAROUSEL_SIZE = 3;    // the front page features at most three

const HOUR = 3_600_000;

/**
 * When a market was listed. The demo stores ages in hours and counts back from when you opened the
 * page, so the newest five are always new whenever someone looks. A CMS would store real timestamps.
 */
export function listedAt(m: Pick<Market, "age">, now: number) {
  return now - m.age * HOUR;
}

export function isNew(m: Pick<Market, "age">, now: number) {
  return now - listedAt(m, now) < NEW_FOR_HOURS * HOUR;
}

/** Newest first. Ties keep their original order. */
export function byNewest<T extends Pick<Market, "age">>(list: T[], now: number): T[] {
  return list.map((m, i) => ({ m, i })).sort((a, b) => listedAt(b.m, now) - listedAt(a.m, now) || a.i - b.i).map((x) => x.m);
}

/** The carousel: the latest listings, never more than three. The hourly market repeats, so it isn't "listed". */
export function featured(list: Market[] = markets, now: number) {
  return byNewest(list.filter((m) => !m.live), now).slice(0, CAROUSEL_SIZE);
}
