/**
 * ESM entry point — used by bundlers and Node.js ESM via the
 * "module" / "exports.import" fields in package.json.
 *
 * The browser demo loads renderer.js directly as a classic <script>
 * and is completely unaffected by this file.
 */
import { createRequire } from 'module';
const _require = createRequire(import.meta.url);
const { setupMarked, renderChartBlock } = _require('./renderer.js');
export { setupMarked, renderChartBlock };
