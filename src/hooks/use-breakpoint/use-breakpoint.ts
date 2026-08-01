import { useCallback, useSyncExternalStore } from "react";

import type { Breakpoint } from "../../theme";
import { BREAKPOINTS } from "../../theme";

import { getBreakpoint } from "../../utils/get-breakpoint";
import { useTheme } from "../use-theme";

function subscribeToMediaQuery(query: MediaQueryList, listener: () => void) {
  if (typeof query.addEventListener === "function") {
    query.addEventListener("change", listener);

    return () => query.removeEventListener("change", listener);
  }

  // Safari < 14
  query.addListener(listener);

  return () => query.removeListener(listener);
}

/**
 * Returns the current breakpoint.
 *
 * Backed by `useSyncExternalStore` so it is SSR safe (the server snapshot is
 * always `initial`, and React reconciles after hydration instead of warning
 * about a mismatch) and only re-renders when a breakpoint media query actually
 * changes — no resize storms, no debounce needed.
 */
function useBreakpoint(initial: Breakpoint = "initial") {
  const theme = useTheme();
  const { breakpoints } = theme.grid;

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        return () => {};
      }

      const unsubscribers = BREAKPOINTS.map((breakpoint) => breakpoints[breakpoint])
        .filter((value) => Boolean(value) && value !== "0")
        .map((value) =>
          subscribeToMediaQuery(window.matchMedia(`(min-width: ${value})`), onStoreChange),
        );

      return () => {
        for (const unsubscribe of unsubscribers) {
          unsubscribe();
        }
      };
    },
    [breakpoints],
  );

  const getSnapshot = useCallback(
    () => getBreakpoint(breakpoints) ?? initial,
    [breakpoints, initial],
  );

  const getServerSnapshot = useCallback(() => initial, [initial]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export default useBreakpoint;