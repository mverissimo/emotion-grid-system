import type { ReactNode } from "react";

import { useBreakpoint } from "../../../hooks/use-breakpoint";
import { useTheme } from "../../../hooks/use-theme";
import type { Breakpoint } from "../../../theme";
import styles from "../display.styles";

export interface HiddenProps {
  /**
   * Breakpoints where the children should be hidden
   */
  media: Breakpoint[];

  /**
   * How the children are hidden.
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

function Hidden(props: HiddenProps) {
  const { media, mode = "js", children } = props;

  const theme = useTheme();
  const screen = useBreakpoint();

  if (mode === "css") {
    return (
      <div data-grid="hidden" className={styles.toggle(theme, media, true)}>
        {children}
      </div>
    );
  }

  return media.includes(screen) ? null : children;
}

Hidden.displayName = "@Grid/Hidden";

export default Hidden;