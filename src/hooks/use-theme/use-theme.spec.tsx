import { ThemeProvider } from "@emotion/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { DEFAULT_THEME } from "../../theme";
import { useTheme } from ".";

const withTheme = (theme: object) => (props: { children: ReactNode }) => (
  <ThemeProvider theme={theme}>{props.children}</ThemeProvider>
);

describe("@hook/useTheme", () => {
  it("should render with default theme", () => {
    const { result } = renderHook(() => useTheme());

    expect(result.current).toMatchObject(DEFAULT_THEME);
  });

  it("should deep merge a partial grid theme", () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: withTheme({ grid: { gutter: { md: "1rem" } } }),
    });

    expect(result.current.grid.gutter.md).toBe("1rem");
    expect(result.current.grid.gutter.initial).toBe("2rem");
    expect(result.current.grid.columns).toEqual(DEFAULT_THEME.grid.columns);
    expect(result.current.grid.breakpoints).toEqual(DEFAULT_THEME.grid.breakpoints);
  });

  it("should keep custom theme keys", () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: withTheme({ color: "blue" }),
    });

    expect(result.current).toMatchObject({ color: "blue" });
  });

  it("should return a stable reference across re-renders", () => {
    const { result, rerender } = renderHook(() => useTheme(), {
      wrapper: withTheme({ grid: { gutter: { md: "1rem" } } }),
    });

    const first = result.current;

    rerender();

    expect(result.current).toBe(first);
  });
});