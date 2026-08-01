import { cx } from "@emotion/css";
import type { HTMLAttributes } from "react";
import { useState } from "react";
import { useBreakpoint } from "../../hooks/use-breakpoint";
import { useTheme } from "../../hooks/use-theme";
import { Col } from "../grid/col";
import { Container } from "../grid/container";
import { Row } from "../grid/row";

import styles from "./devtools.styles";

export interface DevToolsProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Enable grid overlay
   */
  isVisible?: boolean;

  /**
   * Base `z-index` of the overlay. The toggle button sits one level above it.
   *
   * @default 50
   */
  zIndex?: number;
}

function DevTools(props: DevToolsProps) {
  const { isVisible, zIndex = 50, className, ...rest } = props;

  const theme = useTheme();
  const bp = useBreakpoint();
  const [enableGrid, setEnableGrid] = useState(isVisible);

  const toggleEnable = () => setEnableGrid((enabled) => !enabled);

  const columns = theme.grid.columns[bp];

  return (
    <>
      <div data-grid="overlay" className={cx(styles.grid(enableGrid, zIndex), className)} {...rest}>
        <Container>
          <Row>
            {Array.from({ length: columns }, (_, column) => (
              // Columns are positional and interchangeable, so the index is a
              // stable key — `crypto.randomUUID()` remounted the whole overlay
              // on every render.
              <Col key={column}>
                <div />
              </Col>
            ))}
          </Row>
        </Container>
      </div>
      <button
        type="button"
        className={styles.button(enableGrid, zIndex + 1)}
        onClick={toggleEnable}
      >
        {bp}
      </button>
    </>
  );
}

DevTools.displayName = "@Grid/DevTools";

export default DevTools;