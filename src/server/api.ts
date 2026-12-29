import "server-only";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { csrf } from "hono/csrf";
import { HTTPException } from "hono/http-exception";
import { answersSchema } from "@/lib/test/scoring";
import * as z from "zod";
import { restoreAccount, softDeleteAccount } from "./account";
import { saveAttempt } from "./attempts";
import { auth } from "./auth";

export const api = new Hono().basePath("/api");

api.all("/auth/*", (c) => auth.handler(c.req.raw));

api.post(
  "/attempts",
  bodyLimit({ maxSize: 16 * 1024 }),
  zValidator("json", z.object({ answers: answersSchema }), (result, c) => {
    if (!result.success) return c.json({ error: "Answer every question before submitting." }, 400);
  }),
  async (c) => {
    const session = await auth.api.getSession({ headers: c.req.raw.headers });
    if (!session || session.user.deletedAt) {
      return c.json({ error: "Sign in to save your result." }, 401);
    }

    const attempt = await saveAttempt(session.user.id, c.req.valid("json").answers);
    return c.json({ id: attempt.id, type: attempt.type }, 201);
  },
);

api.use("/account/*", csrf());

api.post("/account/delete", async (c) => {
  const { headers } = c.req.raw;
  const session = await auth.api.getSession({ headers });
  if (!session) return c.json({ error: "Sign in first." }, 401);

  if (!session.user.deletedAt) await softDeleteAccount(session.user.id);

  // The session is gone from the database; this also clears its cookie from the browser.
  const signedOut = await auth.api.signOut({ headers, asResponse: true });
  for (const cookie of signedOut.headers.getSetCookie()) {
    c.header("Set-Cookie", cookie, { append: true });
  }
  return c.json({ deleted: true });
});

api.post("/account/restore", async (c) => {
  const session = await auth.api.getSession({ headers: c.req.raw.headers });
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
