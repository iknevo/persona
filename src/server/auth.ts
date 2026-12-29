import "server-only";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { env } from "@/env";
import { site } from "@/lib/site";
import { client, db, supportsTransactions } from "./db";

export const auth = betterAuth({
  appName: site.name,
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, supportsTransactions ? { client } : undefined),
  user: {
    additionalFields: {
      // Set when the account is soft-deleted; see account.ts. `input: false` keeps clients from
      // changing it through Better Auth's own endpoints.
      deletedAt: { type: "date", required: false, input: false },
    },
  },
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  socialProviders: {
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    },
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
  },
  // Shared across server instances, unlike the default in-memory counter.
  rateLimit: { storage: "database" },
});
