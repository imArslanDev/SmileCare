import app from "./app.js";
import { pool } from "./db.js";
import { config } from "./config.js";
import { connectMongo, disconnectMongo } from "./mongo.js";

let server;
try {
  await pool.query("SELECT 1");
  console.log("PostgreSQL connected");
  await connectMongo();
  server = app.listen(config.port, () =>
    console.log(
      `Dental Clinic API listening on http://localhost:${config.port}`,
    ),
  );
} catch (e) {
  console.error("Database connection failed:", e.message);
  await Promise.allSettled([pool.end(), disconnectMongo()]);
  process.exit(1);
}

let stopping = false;
const stop = () => {
  if (stopping) return;
  stopping = true;
  server.close(async () => {
    await Promise.allSettled([pool.end(), disconnectMongo()]);
    process.exit(0);
  });
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
