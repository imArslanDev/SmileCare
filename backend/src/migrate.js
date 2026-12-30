import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { pool } from "./db.js";
const dir = fileURLToPath(new URL("../migrations/", import.meta.url));
const c = await pool.connect();
try {
  await c.query(
    "CREATE TABLE IF NOT EXISTS schema_migrations(filename TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW())",
  );
  const done = new Set(
    (await c.query("SELECT filename FROM schema_migrations")).rows.map(
      (x) => x.filename,
    ),
  );
  for (const f of (await readdir(dir))
    .filter((x) => x.endsWith(".sql"))
    .sort()) {
    if (done.has(f)) continue;
    await c.query("BEGIN");
    try {
      await c.query(await readFile(path.join(dir, f), "utf8"));
      await c.query("INSERT INTO schema_migrations(filename) VALUES($1)", [f]);
      await c.query("COMMIT");
      console.log("Applied", f);
    } catch (e) {
      await c.query("ROLLBACK");
      throw e;
    }
  }
  console.log("Migrations complete");
} catch (e) {
  console.error(e);
  process.exitCode = 1;
} finally {
  c.release();
  await pool.end();
}
