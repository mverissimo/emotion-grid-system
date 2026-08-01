import type {} from "@emotion/react";

export const BREAKPOINTS = ["initial", "sm", "md", "lg", "xl", "2xl"] as const;
export type Breakpoint = (typeof BREAKPOINTS)[number];

export type ResponsiveValue<T> = Partial<Record<Breakpoint, T>>;

/**
 * Grid configuration as authored by the consumer: every scale (and every
 * breakpoint inside it) is optional and gets merged over `DEFAULT_THEME`.
 */
export type GridConfig = {
  container: ResponsiveValue<string>;
  padding: ResponsiveValue<string>;
  columns: ResponsiveValue<number>;
  gutter: ResponsiveValue<string>;
  breakpoints: ResponsiveValue<string>;
};

export type GridTheme = {
  grid?: Partial<GridConfig>;
};

/**
 * Grid configuration after being merged with `DEFAULT_THEME`: every breakpoint
 * of every scale is guaranteed to exist, so styles never emit `undefined`.
 */
export type ResolvedGridConfig = {
  container: Record<Breakpoint, string>;
  padding: Record<Breakpoint, string>;
  columns: Record<Breakpoint, number>;
  gutter: Record<Breakpoint, string>;
  breakpoints: Record<Breakpoint, string>;
};

export type ResolvedGridTheme = {
  grid: ResolvedGridConfig;
};

export const DEFAULT_THEME: ResolvedGridTheme = {
  grid: {
    container: {
      initial: "100%",
      sm: "100%",
      md: "48rem",
      lg: "64rem",
      xl: "80rem",
      "2xl": "96rem",
    },
    padding: {
      initial: "2rem",
      sm: "2rem",
      md: "2rem",
      lg: "2rem",
      xl: "2rem",
      "2xl": "2rem",
    },
    columns: {
      initial: 4,
      sm: 8,
      md: 12,
      lg: 12,
      xl: 12,
      "2xl": 12,
    },
    gutter: {
      initial: "2rem",
      sm: "2rem",
      md: "2rem",
      lg: "2rem",
      xl: "2rem",
      "2xl": "2rem",
    },
    breakpoints: {
      initial: "0",
      sm: "40rem", // => @media (min-width: 640px)
      md: "48rem", // => @media (min-width: 768px)
      lg: "64rem", // => @media (min-width: 1024px)
      xl: "80rem", // => @media (min-width: 1280px)
      "2xl": "96rem", // => @media (min-width: 1536px)
    },
  },
};

function mergeScale<T extends string | number>(
  defaults: Record<Breakpoint, T>,
  overrides?: ResponsiveValue<T>,
): Record<Breakpoint, T> {
  const scale = { ...defaults };

  if (!overrides) {
    return scale;
  }

  for (const breakpoint of BREAKPOINTS) {
    const value = overrides[breakpoint];

    if (value !== undefined) {
      scale[breakpoint] = value;
    }
  }

  return scale;
}

/**
 * Deep merges a (possibly partial) grid theme over `DEFAULT_THEME`.
 *
 * A shallow spread would drop every scale the consumer did not provide, e.g.
 * `{ grid: { gutter: { md: '1rem' } } }` would leave `columns`/`breakpoints`
 * undefined and break every `calc()` — this merges scale by scale and
 * breakpoint by breakpoint instead. Any non-grid theme key is preserved.
 */
export function mergeGridTheme<T extends GridTheme>(theme?: T) {
  const grid = theme?.grid;

  return {
    ...theme,
    grid: {
      container: mergeScale(DEFAULT_THEME.grid.container, grid?.container),
      padding: mergeScale(DEFAULT_THEME.grid.padding, grid?.padding),
      columns: mergeScale(DEFAULT_THEME.grid.columns, grid?.columns),
      gutter: mergeScale(DEFAULT_THEME.grid.gutter, grid?.gutter),
      breakpoints: mergeScale(DEFAULT_THEME.grid.breakpoints, grid?.breakpoints),
    },
  } as Omit<T, "grid"> & ResolvedGridTheme;
}

declare module "@emotion/react" {
  export interface Theme extends GridTheme {}
}