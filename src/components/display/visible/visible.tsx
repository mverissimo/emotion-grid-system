import type { ReactNode } from "react";

import { useBreakpoint } from "../../../hooks/use-breakpoint";
import { useTheme } from "../../../hooks/use-theme";
import type { Breakpoint } from "../../../theme";
import styles from "../display.styles";

export interface VisibleProps {
  /**
   * Breakpoints where the children should be visible
   */
  media: Breakpoint[];

  /**
   * How the children are hidden on the remaining breakpoints.
   *
   * - `js`: children are unmounted (nothing is rendered on the server).
   * - `css`: children stay in the DOM and are hidden with media queries —
   *   SSR friendly and free of the flash caused by the client-only check.
   *   Renders a `display: contents` wrapper element.
   *
   * @default 'js'
   */
  mode?: "js" | "css";

  children: ReactNode;
}

function Visible(props: VisibleProps) {
  const { media, mode = "js", children } = props;

  const theme = useTheme();
  const screen = useBreakpoint();

  if (mode === "css") {
    return (
      <div data-grid="visible" className={styles.toggle(theme, media, false)}>
        {children}
      </div>
    );
  }

  return media.includes(screen) ? children : null;
}

Visible.displayName = "@Grid/Visible";

export default Visible;