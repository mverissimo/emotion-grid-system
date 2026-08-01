import { mockMatchMedia } from "../test-utils/match-media";
import { DEFAULT_THEME } from "../theme";
import { getBreakpoint } from "./get-breakpoint";

describe("getBreakpoint", () => {
  it("should return undefined when there is no matchMedia (SSR)", () => {
    // @ts-expect-error jsdom does not implement matchMedia
    window.matchMedia = undefined;

    expect(getBreakpoint(DEFAULT_THEME.grid.breakpoints)).toBeUndefined();
  });

  it.each([
    [320, "initial"],
    [640, "sm"],
    [768, "md"],
    [1024, "lg"],
    [1280, "xl"],
    [1536, "2xl"],
    [1920, "2xl"],
  ])("should return the largest match at %ipx", (width, expected) => {
    const media = mockMatchMedia(width);

    expect(getBreakpoint(DEFAULT_THEME.grid.breakpoints)).toBe(expected);

    media.restore();
  });

  it("should follow the BREAKPOINTS order, not the object key order", () => {
    const media = mockMatchMedia(1024);

    const shuffled = {
      "2xl": "96rem",
      md: "48rem",
      initial: "0",
      xl: "80rem",
      sm: "40rem",
      lg: "64rem",
    };

    expect(getBreakpoint(shuffled)).toBe("lg");

    media.restore();
  });
});