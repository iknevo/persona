import "server-only";
import { attachDatabasePool } from "@vercel/functions";
import { MongoClient } from "mongodb";
import { env } from "@/env";

function createClient() {
  const client = new MongoClient(env.MONGODB_URI, {
    maxIdleTimeMS: 5000,
    serverSelectionTimeoutMS: 10_000,
  });
  // Keeps a Vercel instance awake until its idle connections have closed.
  attachDatabasePool(client);
  return client;
}

// Reuse one client across hot reloads in development.
const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };

export const client = globalForMongo.mongoClient ?? createClient();
if (process.env.NODE_ENV !== "production") globalForMongo.mongoClient = client;

export const db = client.db(env.MONGODB_DB);

/**
 * Await this before every query. The driver never reopens a client whose connection attempt failed,
 * which happens when Vercel freezes an instance mid-connect; this does, and costs nothing while
 * connected. Do not store the promise: a stored failure would break the instance for good.
 */
export const connectMongo = () => client.connect();

// Transactions need a replica set. Atlas always is one; a plain local server is not.
export const supportsTransactions =
  env.MONGODB_URI.startsWith("mongodb+srv://") || env.MONGODB_URI.includes("replicaSet=");
