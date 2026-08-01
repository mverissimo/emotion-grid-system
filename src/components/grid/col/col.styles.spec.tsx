import { ThemeProvider } from "@emotion/react";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { Container } from "../container";
import { Row } from "../row";
import { Col } from ".";

function allStyles() {
  return Array.from(document.getElementsByTagName("style"))
    .map((style) => style.textContent ?? "")
    .join("\n");
}

function stylesFor(element: Element) {
  return Array.from(document.getElementsByTagName("style"))
    .map((style) => style.textContent ?? "")
    .filter((sheet) => element.className.split(" ").some((name) => sheet.includes(name)))
    .join("\n");
}

describe("@Grid/Col styles", () => {
  it("should clamp a sized column with max-width", () => {
    const { getByTestId } = render(
      <Col data-testid="col" size={{ initial: 2 }}>
        Col
      </Col>,
    );

    expect(stylesFor(getByTestId("col"))).toContain("max-width:calc((2 / 4) * 100%)");
  });

  it("should size to the content when size is auto", () => {
    const { getByTestId } = render(
      <Col data-testid="col" size={{ initial: "auto" }}>
        Col
      </Col>,
    );

    const styles = stylesFor(getByTestId("col"));

    expect(styles).toContain("flex:0 0 auto");
    expect(styles).toContain("width:auto");
  });

  it("should ignore unknown breakpoints instead of throwing", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    expect(() => render(<Col size={{ xs: 4, md: 6 } as never}>Col</Col>)).not.toThrow();

    expect(warn).toHaveBeenCalledWith(expect.stringContaining("Unknown breakpoint 'xs'"));

    warn.mockRestore();
  });

  it("should warn when size is larger than the breakpoint columns", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    render(<Col size={{ initial: 12 }}>Col</Col>);

    expect(warn).toHaveBeenCalledWith(expect.stringContaining("size.initial = 12 is out of range"));

    warn.mockRestore();
  });

  it("should render with a partial theme without emitting undefined", () => {
    const wrapper = (props: { children: ReactNode }) => (
      <ThemeProvider theme={{ grid: { gutter: { md: "1rem" } } }}>{props.children}</ThemeProvider>
    );

    const { getByTestId } = render(
      <Container data-testid="container">
        <Row>
          <Col size={{ initial: 2 }}>Col</Col>
        </Row>
      </Container>,
      { wrapper },
    );

    const sheets = allStyles();

    expect(getByTestId("container").dataset.grid).toBe("container");
    expect(sheets).not.toContain("undefined");
    expect(sheets).toContain("calc(1rem / 2)");
  });
});