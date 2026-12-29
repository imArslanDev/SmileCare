import pg from "pg";
import { config } from "./config.js";
const { Pool } = pg;
export const pool = new Pool(
  config.databaseUrl
    ? {
        connectionString: config.databaseUrl,
        ssl: config.ssl ? { rejectUnauthorized: false } : false,
      }
    : {
        host: process.env.PGHOST || "localhost",
        port: Number(process.env.PGPORT || 5432),
        database: process.env.PGDATABASE || "dental_clinic",
        user: process.env.PGUSER || "postgres",
        password: process.env.PGPASSWORD || "",
      },
);
