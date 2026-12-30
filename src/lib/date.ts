/**
 * Returns a human-readable "X years and Y months" string for the elapsed time
 * since `start` (an ISO date string such as "2019-06-01"). Counts whole calendar
 * months, matching the format previously produced via moment.js in the intro.
 */
export function experienceDuration(start: string, now: Date = new Date()): string {
  const months = monthsSince(start, now);
  return `${Math.floor(months / 12)} years and ${months % 12} months`;
}

/** Whole years since `start`, such as 7 for "2019-06-01" in December 2026. */
export function experienceYears(start: string, now: Date = new Date()): number {
  return Math.floor(monthsSince(start, now) / 12);
}

function monthsSince(start: string, now: Date): number {
  // Parse the components into a *local* date. `new Date("2019-06-01")` would parse
  // as UTC midnight and shift a day (and thus a month) in negative-offset zones;
  // moment parsed ISO dates as local, so we match that to keep the count stable.
  const [year = NaN, month = NaN, day = NaN] = start.split("-").map(Number);
  if ([year, month, day].some(Number.isNaN)) throw new Error(`Expected an ISO date like 2019-06-01, got "${start}"`);
  const startDate = new Date(year, month - 1, day);
  let months = (now.getFullYear() - startDate.getFullYear()) * 12 + (now.getMonth() - startDate.getMonth());
  if (now.getDate() < startDate.getDate()) {
    months -= 1;
  }
  return months;
}
