import { css } from "@emotion/css";

import type { Breakpoint, ResolvedGridTheme } from "../../theme";
import { BREAKPOINTS } from "../../theme";
import { mediaRange } from "../../utils/media";

/**
 * Toggles visibility through media queries instead of unmounting.
 *
 * The wrapper uses `display: contents` so it stays transparent for layout
 * (a `Visible` around a `Grid.Col` keeps the col as a flex item of the row),
 * and switches to `display: none` on the requested breakpoint ranges.
 */
export const toggle = (
  theme: ResolvedGridTheme,
  media: Breakpoint[],
  hiddenWhenMatched: boolean,
) => {
  const hidden = BREAKPOINTS.filter((breakpoint) =>
    hiddenWhenMatched ? media.includes(breakpoint) : !media.includes(breakpoint),
  );

  return css([
    {
      label: hiddenWhenMatched ? "grid-hidden" : "grid-visible",
      display: "contents",
    },
    ...hidden.map((breakpoint) => ({
      [mediaRange(theme, breakpoint)]: {
        display: "none",
      },
    })),
  ]);
};

export default {
  toggle,
};