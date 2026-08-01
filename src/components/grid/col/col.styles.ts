import { css, cx } from "@emotion/css";

import type { Breakpoint, ResolvedGridTheme } from "../../../theme";
import { mediaOnly, responsive } from "../../../utils/media";
import type { ColProps } from "./col";

const initial = (theme: ResolvedGridTheme) =>
  cx(
    css({
      label: "grid-col",

      flex: "1 0 0%",
      boxSizing: "border-box",

      width: "100%",
      maxWidth: "100%",
    }),
    responsive(theme, (breakpoint) => ({
      paddingLeft: `calc(${theme.grid.gutter[breakpoint]} / 2)`,
      paddingRight: `calc(${theme.grid.gutter[breakpoint]} / 2)`,
    })),
  );

function warnInvalidSize(
  theme: ResolvedGridTheme,
  breakpoint: Breakpoint,
  value: number,
  prop: "size" | "offset",
) {
  if (process.env.NODE_ENV === "production") {
    return;
  }

  const columns = theme.grid.columns[breakpoint];

  if (value < 0 || value > columns) {
    console.warn(
      `[emotion-grid-system] ${prop}.${breakpoint} = ${value} is out of range: the '${breakpoint}' breakpoint has ${columns} columns.`,
    );
  }
}

const size = (theme: ResolvedGridTheme, size: ColProps["size"]) => {
  if (size) {
    return cx(
      css({
        label: "grid-col--size",
      }),
      mediaOnly(theme, size, (breakpoint) => {
        const value = size[breakpoint];

        // `auto` sizes to the content, like Bootstrap's `col-auto`.
        if (value === "auto") {
          return {
            flex: "0 0 auto",
            width: "auto",
            maxWidth: "100%",
          };
        }

        warnInvalidSize(theme, breakpoint, value as number, "size");

        const width = `calc((${value} / ${theme.grid.columns[breakpoint]}) * 100%)`;

        // `max-width` clamps the flex item's automatic minimum size, otherwise
        // wide content (long words, images, tables) overflows the column.
        return {
          flex: `0 0 ${width}`,
          width,
          maxWidth: width,
        };
      }),
    );
  }
};

const offset = (theme: ResolvedGridTheme, offset: ColProps["offset"]) => {
  if (offset) {
    return cx(
      css({
        label: "grid-col--offset",
      }),
      mediaOnly(theme, offset, (breakpoint) => {
        const value = offset[breakpoint] as number;

        warnInvalidSize(theme, breakpoint, value, "offset");

        return {
          marginLeft: `calc((${value} / ${theme.grid.columns[breakpoint]}) * 100%)`,
        };
      }),
    );
  }
};

export default {
  initial,
  size,
  offset,
};