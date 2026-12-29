import { createEnv } from "@t3-oss/env-nextjs";
import * as z from "zod";

export const env = createEnv({
  server: {
    MONGODB_URI: z
      .string()
      .regex(/^mongodb(\+srv)?:\/\//, "must start with mongodb:// or mongodb+srv://"),
    MONGODB_DB: z.string().min(1),
    BETTER_AUTH_SECRET: z.string().min(32),
    BETTER_AUTH_URL: z.url(),
    GOOGLE_CLIENT_ID: z.string().min(1),
    GOOGLE_CLIENT_SECRET: z.string().min(1),
    GITHUB_CLIENT_ID: z.string().min(1),
    GITHUB_CLIENT_SECRET: z.string().min(1),
    GMAIL_USER: z.email(),
    GMAIL_APP_PASSWORD: z.string().min(1),
    CONTACT_EMAIL: z.email().optional(),
  },
  experimental__runtimeEnv: {},
  // `KEY=` in .env counts as missing, not as an empty value.
  emptyStringAsUndefined: true,
});
