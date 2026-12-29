import mongoose from "mongoose";
import { config } from "./config.js";

export async function connectMongo() {
  if (!config.mongoUri) throw new Error("MONGODB_URI is required.");
  await mongoose.connect(config.mongoUri, {
    dbName: config.mongoDatabase,
    serverSelectionTimeoutMS: 10000,
  });
  console.log(`MongoDB connected (${config.mongoDatabase})`);
  console.log("Environment:", process.env.NODE_ENV);
  console.log("Database in use:", mongoose.connection.name);
  return mongoose.connection;
}

export async function disconnectMongo() {
  if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
}
