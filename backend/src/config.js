import dotenv from "dotenv";
dotenv.config();

const isProduction = process.env.NODE_ENV === "production";
export const config = {
  port: Number(process.env.PORT || 4000),
  origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  databaseUrl: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === "true",
  mongoUri: process.env.MONGODB_URI,
  mongoDatabase:
    process.env.MONGODB_DATABASE ||
    (isProduction
      ? process.env.MONGODB_PROD_DATABASE || "dental_clinic_prod"
      : process.env.MONGODB_TEST_DATABASE || "dental_clinic_test"),
};
