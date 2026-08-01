import { render } from "@testing-library/react";

import { mockMatchMedia } from "../../test-utils/match-media";
import { Hidden } from "./hidden";
import { Visible } from "./visible";

function stylesFor(element: Element) {
  return Array.from(document.getElementsByTagName("style"))
    .map((style) => style.textContent ?? "")
    .filter((sheet) => element.className.split(" ").some((name) => sheet.includes(name)))
    .join("\n");
}

describe("@Grid/Display", () => {
  afterEach(() => {
    // @ts-expect-error jsdom does not implement matchMedia
    window.matchMedia = undefined;
  });

  it("should unmount children in js mode", () => {
    mockMatchMedia(320);

    const { queryByTestId, rerender } = render(
      <Hidden media={["initial"]}>
        <span data-testid="content">content</span>
      </Hidden>,
    );

    expect(queryByTestId("content")).toBeNull();

    rerender(
      <Visible media={["initial"]}>
        <span data-testid="content">content</span>
      </Visible>,
    );

    expect(queryByTestId("content")).not.toBeNull();
  });

  it("should keep children in the DOM in css mode", () => {
    const { getByTestId } = render(
      <Hidden media={["initial", "sm"]} mode="css">
        <span data-testid="content">content</span>
      </Hidden>,
    );

    const wrapper = getByTestId("content").parentElement as HTMLElement;

    expect(wrapper.dataset.grid).toBe("hidden");

    const styles = stylesFor(wrapper);

    expect(styles).toContain("display:contents");
    // hidden below `md`, visible from `md` up
    expect(styles).toContain("@media (not (min-width: 40rem))");
    expect(styles).toContain("@media (min-width: 40rem) and (not (min-width: 48rem))");
    expect(styles).not.toContain("(min-width: 48rem) and (not");
  });

  it("should hide every non matching range in css mode", () => {
    const { getByTestId } = render(
      <Visible media={["lg"]} mode="css">
        <span data-testid="content">content</span>
      </Visible>,
    );

    const wrapper = getByTestId("content").parentElement as HTMLElement;

    expect(wrapper.dataset.grid).toBe("visible");

    const styles = stylesFor(wrapper);

    // visible only on `lg`: every other range is hidden
    expect(styles).toContain("@media (not (min-width: 40rem))");
    expect(styles).toContain("@media (min-width: 48rem) and (not (min-width: 64rem))");
    expect(styles).toContain("@media (min-width: 80rem) and (not (min-width: 96rem))");
    expect(styles).toContain("@media (min-width: 96rem)");
    // the `lg` range itself must not be hidden
    expect(styles).not.toContain("@media (min-width: 64rem) and (not (min-width: 80rem))");
  });
});