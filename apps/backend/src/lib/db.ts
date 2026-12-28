import mongoose from "mongoose";
import { env } from "@/config/env";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalForMongoose = globalThis as typeof globalThis & {
  __intelligateMongoose?: MongooseCache;
};

const cached = globalForMongoose.__intelligateMongoose ?? {
  conn: null,
  promise: null,
};
globalForMongoose.__intelligateMongoose = cached;

export const connectDB = async () => {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (mongoose.connection.readyState !== 1) {
    cached.conn = null;
  }

  if (!env.mongoUri) {
    throw new Error("MONGO_URI environment variable is not set");
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(env.mongoUri)
      .then((m) => {
        console.log("MongoDB Connected");
        return m;
      })
      .catch((error) => {
        cached.promise = null;
        console.error("MongoDB Error:", error);
        throw error;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};