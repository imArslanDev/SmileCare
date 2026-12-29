import dotenv from "dotenv";
dotenv.config();
export const config = {
  port: Number(process.env.PORT || 4000),
  origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  databaseUrl: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === "true",
};
