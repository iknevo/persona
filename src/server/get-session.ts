import "server-only";
import { headers } from "next/headers";
import { cache } from "react";
import { auth } from "./auth";
import { connectMongo } from "./db";

/** The only place that reads the session, so that it never runs on a closed connection. */
export const getSession = cache(async () => {
  const requestHeaders = await headers();
  await connectMongo();
  return auth.api.getSession({ headers: requestHeaders });
});
