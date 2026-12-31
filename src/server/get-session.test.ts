import { beforeEach, expect, it, vi } from "vitest";

const { connectMongo, readSession, requestHeaders } = vi.hoisted(() => ({
  connectMongo: vi.fn(),
  readSession: vi.fn(),
  requestHeaders: new Headers({ cookie: "session=abc" }),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({ headers: async () => requestHeaders }));
vi.mock("./db", () => ({ connectMongo }));
vi.mock("./auth", () => ({ auth: { api: { getSession: readSession } } }));

import { getSession } from "./get-session";

beforeEach(() => {
  connectMongo.mockReset();
  readSession.mockReset();
});

it("waits for the database before reading the session", async () => {
  const connecting = Promise.withResolvers<void>();
  connectMongo.mockReturnValue(connecting.promise);
  readSession.mockResolvedValue({ user: { id: "1" } });

  const session = getSession();
  await vi.waitFor(() => expect(connectMongo).toHaveBeenCalledOnce());
  // Give a missing `await` the chance to show itself.
  await new Promise((resolve) => setTimeout(resolve));
  expect(readSession).not.toHaveBeenCalled();

  connecting.resolve();
  expect(await session).toEqual({ user: { id: "1" } });
  expect(readSession).toHaveBeenCalledExactlyOnceWith({ headers: requestHeaders });
});

it("reports a failed connection instead of treating the visitor as signed out", async () => {
  connectMongo.mockRejectedValue(new Error("down"));
  await expect(getSession()).rejects.toThrow("down");
  expect(readSession).not.toHaveBeenCalled();
});
