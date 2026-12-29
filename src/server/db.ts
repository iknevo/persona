import "server-only";
import { MongoClient } from "mongodb";
import { env } from "@/env";

// Reuse one client across hot reloads in development.
const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };

export const client = globalForMongo.mongoClient ?? new MongoClient(env.MONGODB_URI);
if (process.env.NODE_ENV !== "production") globalForMongo.mongoClient = client;

export const db = client.db(env.MONGODB_DB);

// Transactions need a replica set. Atlas always is one; a plain local server is not.
export const supportsTransactions =
  env.MONGODB_URI.startsWith("mongodb+srv://") || env.MONGODB_URI.includes("replicaSet=");
