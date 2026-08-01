import { css, cx } from "@emotion/css";

import type { ResolvedGridTheme } from "../../../theme";
import { mediaOnly, responsive } from "../../../utils/media";
import type { RowProps } from "./row";

const base = (theme: ResolvedGridTheme) =>
  cx(
    css({
      label: "grid-row",

      display: "flex",
      flexWrap: "wrap",

      boxSizing: "border-box",
    }),
    responsive(theme, (breakpoint) => ({
      marginLeft: `calc((${theme.grid.gutter[breakpoint]} / 2) * -1)`,
      marginRight: `calc((${theme.grid.gutter[breakpoint]} / 2) * -1)`,
    })),
  );

const align = (theme: ResolvedGridTheme, align: RowProps["align"]) => {
  if (align) {
    return cx(
      css({
        label: "grid-row--align",
      }),
      mediaOnly(theme, align, (breakpoint) => ({
        alignItems: align[breakpoint],
      })),
    );
  }
};

const justify = (theme: ResolvedGridTheme, justify: RowProps["justify"]) => {
  if (justify) {
    return cx(
      css({
        label: "grid-row--justify",
      }),
      mediaOnly(theme, justify, (breakpoint) => ({
        justifyContent: justify[breakpoint],
      })),
    );
  }
};

const reverse = (theme: ResolvedGridTheme, reverse: RowProps["reverse"]) => {
  if (reverse) {
    return cx(
      css({
        label: "grid-row--reverse",
      }),
      mediaOnly(theme, reverse, (breakpoint) => ({
        flexDirection: reverse[breakpoint] ? "row-reverse" : "row",
      })),
    );
  }
};

/**
 * Removes the gutter of the direct children **and** the negative margins the
 * row uses to compensate for it — otherwise the row would stick out of the
 * container by half a gutter on each side.
 */
const noGutters = (theme: ResolvedGridTheme, noGutters: RowProps["noGutters"]) => {
  if (noGutters) {
    return cx(
      css({
        label: "grid-row--no-gutters",

        marginLeft: 0,
        marginRight: 0,

        "> [data-grid=col]": {
          paddingLeft: 0,
          paddingRight: 0,
        },
      }),
      responsive(theme, () => ({
        marginLeft: 0,
        marginRight: 0,
      })),
    );
  }
};

export default {
  base,
  align,
  justify,
  reverse,
  noGutters,
};