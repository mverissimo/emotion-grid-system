import { css } from "@emotion/css";
import type { CSSObject } from "@emotion/react";

import type { Breakpoint, GridTheme, ResolvedGridTheme, ResponsiveValue } from "../theme";
import { BREAKPOINTS } from "../theme";

export function media(theme: GridTheme, breakpoint: Breakpoint) {
  const value = theme?.grid?.breakpoints?.[breakpoint];

  if (!value) {
    throw new Error(
      `Breakpoint '${breakpoint}' not found in theme. Valid breakpoints: ${BREAKPOINTS.join(", ")}.`,
    );
  }

  return `@media (min-width: ${value})`;
}

/**
 * Media query matching a single breakpoint range, i.e. from this breakpoint
 * until (but excluding) the next one.
 */
export function mediaRange(theme: GridTheme, breakpoint: Breakpoint) {
  const next = BREAKPOINTS[BREAKPOINTS.indexOf(breakpoint) + 1];

  const min = theme?.grid?.breakpoints?.[breakpoint];
  const max = next ? theme?.grid?.breakpoints?.[next] : undefined;

  const queries: string[] = [];

  if (min && min !== "0") {
    queries.push(`(min-width: ${min})`);
  }

  if (max) {
    queries.push(`(not (min-width: ${max}))`);
  }

  return queries.length > 0 ? `@media ${queries.join(" and ")}` : "@media all";
}

function warnUnknownBreakpoints(token: object) {
  if (process.env.NODE_ENV === "production") {
    return;
  }

  for (const key of Object.keys(token)) {
    if (!BREAKPOINTS.includes(key as Breakpoint)) {
      console.warn(
        `[emotion-grid-system] Unknown breakpoint '${key}' was ignored. Valid breakpoints: ${BREAKPOINTS.join(", ")}.`,
      );
    }
  }
}

/**
 * Maps only the breakpoints present in `token`, always in `BREAKPOINTS` order
 * so the generated media queries cascade correctly regardless of the key order
 * used by the consumer. Unknown keys are ignored (with a dev warning) instead
 * of throwing.
 */
export function mediaOnly(
  theme: ResolvedGridTheme,
  token: ResponsiveValue<unknown>,
  mapper: (breakpoint: Breakpoint) => CSSObject,
) {
  warnUnknownBreakpoints(token);

  return BREAKPOINTS.filter((breakpoint) => token[breakpoint] !== undefined).map((breakpoint) => {
    if (breakpoint === "initial") {
      return css(mapper(breakpoint));
    }

    return css({
      [media(theme, breakpoint)]: mapper(breakpoint),
    });
  });
}

/**
 * Maps every breakpoint of the theme, in `BREAKPOINTS` order.
 */
export function responsive(
  theme: ResolvedGridTheme,
  mapper: (breakpoint: Breakpoint) => CSSObject,
) {
  return BREAKPOINTS.map((breakpoint) => {
    if (breakpoint === "initial") {
      return css(mapper(breakpoint));
    }

    return css({
      [media(theme, breakpoint)]: mapper(breakpoint),
    });
  });
}