import { vi } from "vitest";

type Listener = (event: MediaQueryListEvent) => void;

type MockedQuery = {
  query: string;
  min: number;
  listeners: Set<Listener>;
  list: MediaQueryList;
};

const ROOT_FONT_SIZE = 16;

function toPixels(value: string) {
  const [, size = "0", unit = "px"] = /^([\d.]+)(px|rem|em)?$/.exec(value.trim()) ?? [];

  return unit === "px" ? Number(size) : Number(size) * ROOT_FONT_SIZE;
}

/**
 * Minimal `window.matchMedia` mock for `(min-width: …)` queries, with a
 * `setViewport` helper that emits `change` events like a real browser.
 */
export function mockMatchMedia(initialWidth: number) {
  let width = initialWidth;

  const queries = new Map<string, MockedQuery>();

  const create = (query: string): MockedQuery => {
    const [, value = "0"] = /min-width:\s*([^)]+)\)/.exec(query) ?? [];

    const mocked: MockedQuery = {
      query,
      min: toPixels(value),
      listeners: new Set(),
      list: {} as MediaQueryList,
    };

    mocked.list = {
      get matches() {
        return width >= mocked.min;
      },
      media: query,
      onchange: null,
      addEventListener: (_: string, listener: Listener) => mocked.listeners.add(listener),
      removeEventListener: (_: string, listener: Listener) => mocked.listeners.delete(listener),
      addListener: (listener: Listener) => mocked.listeners.add(listener),
      removeListener: (listener: Listener) => mocked.listeners.delete(listener),
      dispatchEvent: () => true,
    } as unknown as MediaQueryList;

    return mocked;
  };

  const matchMedia = vi.fn((query: string) => {
    const mocked = queries.get(query) ?? create(query);

    queries.set(query, mocked);

    return mocked.list;
  });

  window.matchMedia = matchMedia as unknown as typeof window.matchMedia;

  return {
    matchMedia,
    setViewport(next: number) {
      const previous = width;
      width = next;

      for (const mocked of queries.values()) {
        const changed = previous >= mocked.min !== next >= mocked.min ? mocked : undefined;

        if (changed) {
          for (const listener of changed.listeners) {
            listener({ matches: next >= changed.min } as MediaQueryListEvent);
          }
        }
      }
    },
    restore() {
      // @ts-expect-error jsdom does not implement matchMedia
      window.matchMedia = undefined;
    },
  };
}