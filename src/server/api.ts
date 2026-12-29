import "server-only";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { answersSchema } from "@/lib/test/scoring";
import * as z from "zod";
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
    if (!session) return c.json({ error: "Sign in to save your result." }, 401);

    const attempt = await saveAttempt(session.user.id, c.req.valid("json").answers);
    return c.json({ id: attempt.id, type: attempt.type }, 201);
  },
);

api.notFound((c) => c.json({ error: "Not found" }, 404));
api.onError((error, c) => {
  console.error(error);
  return c.json({ error: "Something went wrong." }, 500);
});
