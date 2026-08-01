import type { Breakpoint, ResolvedGridConfig } from "../theme";
import { BREAKPOINTS } from "../theme";

/**
 * Returns the largest breakpoint currently matching the viewport.
 *
 * Iterates in `BREAKPOINTS` order (mobile-first) instead of relying on
 * `Object.keys`, whose order is not guaranteed for a consumer supplied theme.
 * Returns `undefined` when there is no `window` (SSR).
 */
export function getBreakpoint(
  breakpoints: ResolvedGridConfig["breakpoints"],
): Breakpoint | undefined {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return undefined;
  }

  let screen: Breakpoint | undefined;

  for (const breakpoint of BREAKPOINTS) {
    const value = breakpoints[breakpoint];

    if (value && window.matchMedia(`(min-width: ${value})`).matches) {
      screen = breakpoint;
    }
  }

  return screen;
}