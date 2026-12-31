import "server-only";
import { zValidator } from "@hono/zod-validator";
import { Hono, type Context } from "hono";
import { bodyLimit } from "hono/body-limit";
import { csrf } from "hono/csrf";
import { HTTPException } from "hono/http-exception";
import { answersSchema } from "@/lib/test/scoring";
import * as z from "zod";
import { eraseAccount, restoreAccount, softDeleteAccount } from "./account";
import { saveAttempt } from "./attempts";
import { auth } from "./auth";
import { connectMongo } from "./db";
import { getSession } from "./get-session";

export const api = new Hono().basePath("/api");

// Before every route, including Better Auth's. A failure is logged and answered with a 500 below.
api.use(async (_, next) => {
  await connectMongo();
  await next();
});

api.all("/auth/*", (c) => auth.handler(c.req.raw));

api.post(
  "/attempts",
  bodyLimit({ maxSize: 16 * 1024 }),
  zValidator("json", z.object({ answers: answersSchema }), (result, c) => {
    if (!result.success) return c.json({ error: "Answer every question before submitting." }, 400);
  }),
  async (c) => {
    const session = await getSession();
    if (!session || session.user.deletedAt) {
      return c.json({ error: "Sign in to save your result." }, 401);
    }

    const attempt = await saveAttempt(session.user.id, c.req.valid("json").answers);
    return c.json({ id: attempt.id, type: attempt.type }, 201);
  },
);

api.use("/account/*", csrf());

/** The account's sessions are gone from the database; this clears the cookie from the browser. */
async function clearSessionCookie(c: Context) {
  const signedOut = await auth.api.signOut({ headers: c.req.raw.headers, asResponse: true });
  for (const cookie of signedOut.headers.getSetCookie()) {
    c.header("Set-Cookie", cookie, { append: true });
  }
}

api.post("/account/delete", async (c) => {
  const session = await getSession();
  if (!session) return c.json({ error: "Sign in first." }, 401);

  if (!session.user.deletedAt) await softDeleteAccount(session.user.id);
  await clearSessionCookie(c);
  return c.json({ deleted: true });
});

api.post("/account/erase", async (c) => {
  const session = await getSession();
  if (!session) return c.json({ error: "Sign in first." }, 401);

  await eraseAccount(session.user.id);
  await clearSessionCookie(c);
  return c.json({ erased: true });
});

api.post("/account/restore", async (c) => {
  const session = await getSession();
  if (!session) return c.json({ error: "Sign in first." }, 401);

  if (session.user.deletedAt) await restoreAccount(session.user.id);
  return c.json({ restored: true });
});

api.notFound((c) => c.json({ error: "Not found" }, 404));
api.onError((error, c) => {
  // Thrown on purpose by middleware, with the right status already set.
  if (error instanceof HTTPException) return error.getResponse();
  console.error(error);
  return c.json({ error: "Something went wrong." }, 500);
});
