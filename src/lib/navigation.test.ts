import { expect, it } from "vitest";
import { safeReturnPath } from "./navigation";

it.each(["/test", "/results/abc?x=1"])("keeps %s", (path) => {
  expect(safeReturnPath(path, "/dashboard")).toBe(path);
});

it.each([undefined, ["/a"], "", "test", "https://evil.test", "//evil.test", "/\\evil.test", "/\t/evil.test"])(
  "replaces %j",
  (path) => {
    expect(safeReturnPath(path, "/dashboard")).toBe("/dashboard");
  },
);
