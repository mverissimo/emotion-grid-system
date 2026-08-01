import { createSerializer } from "@emotion/jest";

/**
 * Vitest resolves `test.snapshotSerializers` entries as module paths and uses
 * the default export, so the serializer has to live in its own file instead of
 * being built inline inside `vite.config.ts`.
 */
export default createSerializer({
  includeStyles: true,
});