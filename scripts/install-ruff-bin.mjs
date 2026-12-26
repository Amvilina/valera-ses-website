#!/usr/bin/env node
/** Puts `ruff` in node_modules/.bin for Cursor check.py (fmt/lint). */
import { mkdir, writeFile, chmod } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const binDir = path.join(root, "node_modules", ".bin");
const ruffPath = path.join(binDir, "ruff");

const body = `#!/usr/bin/env sh
set -e
if command -v ruff >/dev/null 2>&1; then
  exec ruff "$@"
fi
exec python3 -m ruff "$@"
`;

await mkdir(binDir, { recursive: true });
await writeFile(ruffPath, body, { mode: 0o755 });
await chmod(ruffPath, 0o755);
console.log("ruff wrapper:", ruffPath);