import { ThemeProvider } from "@emotion/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { mockMatchMedia } from "../../test-utils/match-media";
import { useBreakpoint } from ".";

function Screen() {
  return <span>{useBreakpoint()}</span>;
}

describe("@hook/useBreakpoint", () => {
  afterEach(() => {
    // @ts-expect-error jsdom does not implement matchMedia
    window.matchMedia = undefined;
  });

  it("should return the current breakpoint", () => {
    mockMatchMedia(1024);

    const { result } = renderHook(() => useBreakpoint());

    expect(result.current).toBe("lg");
  });

  it("should update when a breakpoint media query changes", () => {
    const media = mockMatchMedia(320);

    const { result } = renderHook(() => useBreakpoint());

    expect(result.current).toBe("initial");

    act(() => media.setViewport(1280));
    expect(result.current).toBe("xl");

    act(() => media.setViewport(700));
    expect(result.current).toBe("sm");
  });

  it("should fall back to the initial breakpoint without matchMedia (SSR)", () => {
    expect(renderToString(<Screen />)).toContain("initial");
  });

  it("should accept a custom server breakpoint", () => {
    function CustomScreen() {
      return <span>{useBreakpoint("md")}</span>;
    }

    expect(renderToString(<CustomScreen />)).toContain("md");
  });

  it("should hydrate without a mismatch and settle on the client breakpoint", async () => {
    const html = renderToString(<Screen />);

    const container = document.createElement("div");
    container.innerHTML = html;
    document.body.appendChild(container);

    mockMatchMedia(1024);

    const errors = vi.spyOn(console, "error").mockImplementation(() => {});

    await act(async () => {
      hydrateRoot(container, <Screen />);
    });

    expect(errors).not.toHaveBeenCalled();
    expect(container.textContent).toBe("lg");

    errors.mockRestore();
    container.remove();
  });

  it("should follow a custom breakpoints theme", () => {
    const media = mockMatchMedia(900);

    const wrapper = (props: { children: ReactNode }) => (
      <ThemeProvider theme={{ grid: { breakpoints: { md: "50rem" } } }}>
        {props.children}
      </ThemeProvider>
    );

    const { result } = renderHook(() => useBreakpoint(), { wrapper });

    // 900px < 64rem (lg) and >= 50rem (custom md)
    expect(result.current).toBe("md");

    act(() => media.setViewport(700));
    expect(result.current).toBe("sm");
  });
});