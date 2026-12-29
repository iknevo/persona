import "server-only";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { env } from "@/env";
import { site } from "@/lib/site";
import { client, db, supportsTransactions } from "./db";
import { sendExistingAccountEmail, sendVerificationEmail } from "./email";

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
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    requireEmailVerification: true,
    onExistingUserSignUp: ({ user }, request) =>
      sendExistingAccountEmail(user.email, request?.headers.get("referer")),
  },
  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    expiresIn: 60 * 60,
    sendVerificationEmail: ({ user, url }) => sendVerificationEmail(user.email, url),
  },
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
  rateLimit: {
    storage: "database",
    // These send emails, and Gmail limits how many go out per day.
    customRules: {
      "/sign-up/email": { window: 60, max: 3 },
      "/send-verification-email": { window: 60, max: 3 },
    },
  },
});
