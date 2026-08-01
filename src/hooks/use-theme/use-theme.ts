import { useTheme } from "@emotion/react";
import { useMemo } from "react";

import { mergeGridTheme } from "../../theme";

/**
 * Returns the Emotion theme deep merged with `DEFAULT_THEME`, so every grid
 * scale is fully resolved for the style functions.
 */
function useMergedTheme() {
  const theme = useTheme();

  return useMemo(() => mergeGridTheme(theme), [theme]);
}

export default useMergedTheme;