/** Pure maths shared by everything on the site that follows the scroll. */

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

/** How far `value` has travelled from `start` to `end`, held inside 0..1. */
export function progress(value: number, start: number, end: number): number {
  return end === start ? (value < start ? 0 : 1) : clamp((value - start) / (end - start));
}

/** Eases both ends of a 0..1 progress, so a scene neither starts nor stops abruptly. */
export function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

/**
 * Moves `from` towards `to` by the share that `dt` milliseconds are worth.
 * Exponential, so the result is the same at 60 and 120 frames per second.
 */
export function approach(from: number, to: number, dt: number, tau: number): number {
  return from + (to - from) * (1 - Math.exp(-dt / tau));
}
