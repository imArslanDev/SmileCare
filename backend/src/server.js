import app from "./app.js";
import { pool } from "./db.js";
import { config } from "./config.js";
try {
  await pool.query("SELECT 1");
  console.log("PostgreSQL connected");
  const server = app.listen(config.port, () =>
    console.log(
      `Dental Clinic API listening on http://localhost:${config.port}`,
    ),
  );
  const stop = () =>
    server.close(async () => {
      await pool.end();
      process.exit(0);
    });
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
} catch (e) {
  console.error("PostgreSQL connection failed:", e.message);
  await pool.end();
  process.exit(1);
}
