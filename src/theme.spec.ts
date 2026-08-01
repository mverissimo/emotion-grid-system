import { BREAKPOINTS, DEFAULT_THEME, mergeGridTheme } from "./theme";

describe("mergeGridTheme", () => {
  it("should return the default theme when nothing is provided", () => {
    expect(mergeGridTheme()).toEqual(DEFAULT_THEME);
    expect(mergeGridTheme({})).toEqual(DEFAULT_THEME);
  });

  it("should keep every scale when a single scale is overridden", () => {
    const theme = mergeGridTheme({ grid: { gutter: { md: "1rem" } } });

    expect(theme.grid.container).toEqual(DEFAULT_THEME.grid.container);
    expect(theme.grid.columns).toEqual(DEFAULT_THEME.grid.columns);
    expect(theme.grid.padding).toEqual(DEFAULT_THEME.grid.padding);
    expect(theme.grid.breakpoints).toEqual(DEFAULT_THEME.grid.breakpoints);
  });

  it("should keep every breakpoint when a single breakpoint is overridden", () => {
    const theme = mergeGridTheme({ grid: { gutter: { md: "1rem" } } });

    expect(theme.grid.gutter.md).toBe("1rem");

    for (const breakpoint of BREAKPOINTS) {
      expect(theme.grid.gutter[breakpoint]).toBeDefined();
    }

    expect(theme.grid.gutter.initial).toBe(DEFAULT_THEME.grid.gutter.initial);
  });

  it("should never produce undefined values for a partial theme", () => {
    const theme = mergeGridTheme({ grid: { columns: { initial: 6 } } });

    const values = Object.values(theme.grid).flatMap((scale) => Object.values(scale));

    expect(values.every((value) => value !== undefined)).toBe(true);
    expect(theme.grid.columns.initial).toBe(6);
    expect(theme.grid.columns.md).toBe(DEFAULT_THEME.grid.columns.md);
  });

  it("should preserve non-grid theme keys", () => {
    const theme = mergeGridTheme({ colors: { primary: "blue" } } as never);

    expect(theme).toMatchObject({ colors: { primary: "blue" } });
    expect(theme.grid).toEqual(DEFAULT_THEME.grid);
  });

  it("should not mutate the default theme", () => {
    mergeGridTheme({ grid: { gutter: { md: "1rem" } } });

    expect(DEFAULT_THEME.grid.gutter.md).toBe("2rem");
  });
});