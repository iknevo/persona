import { describe, expect, it } from "vitest";
import { characters } from "@/lib/test/characters";
import { questions } from "@/lib/test/questions";
import { localePath, splitLocale } from "./config";
import { dictionaries } from "./dictionaries";
import { fill, formatDate, formatPercent } from "./format";

type Tree = { [key: string]: string | Tree };

/** Every string in a dictionary, keyed by its path. */
function flatten(tree: Tree, prefix = ""): Record<string, string> {
  return Object.assign(
    {},
    ...Object.entries(tree).map(([key, value]) =>
      typeof value === "string" ? { [prefix + key]: value } : flatten(value, `${prefix}${key}.`),
    ),
  );
}

const placeholders = (text: string) => [...new Set(text.match(/\{\w+\}/g))].sort();
const english = flatten(dictionaries.en as unknown as Tree);

describe.each(Object.entries(dictionaries))("%s", (locale, dictionary) => {
  it("has text for both sides of every question, and nothing extra", () => {
    expect(Object.keys(dictionary.questions).sort()).toEqual(questions.map((q) => q.id).sort());
    for (const { id, a, b } of questions) {
      expect(Object.keys(dictionary.questions[id]).sort()).toEqual([a, b, "prompt"].sort());
    }
  });

  it("names every character", () => {
    expect(Object.keys(dictionary.characters).sort()).toEqual(Object.keys(characters).sort());
  });

  it("has the same strings as English, none empty", () => {
    const strings = flatten(dictionary as unknown as Tree);
    expect(Object.keys(strings).sort()).toEqual(Object.keys(english).sort());
    for (const [key, text] of Object.entries(strings)) {
      expect(text.trim(), key).not.toBe("");
      // Arabic adds {pole} on purpose; see poleName.
      if (key !== "ui.common.pole") expect(placeholders(text), key).toEqual(placeholders(english[key]));
    }
  });

  it.skipIf(locale === "en")("has no English left in it", () => {
    for (const [key, text] of Object.entries(flatten(dictionary as unknown as Tree))) {
      const latin = text.replace(/\{\w+\}|Google|GitHub/g, "").match(/[A-Za-z]+/);
      expect(latin, `${key}: ${text}`).toBeNull();
    }
  });
});

describe("addresses", () => {
  it.each([
    ["en", "/", "/"],
    ["en", "/test", "/test"],
    ["ar", "/", "/ar"],
    ["arz", "/results/1", "/arz/results/1"],
  ] as const)("%s %s is %s", (locale, path, address) => {
    expect(localePath(locale, path)).toBe(address);
    expect(splitLocale(address).path).toBe(path);
  });

  it("does not mistake a page for a language", () => {
    expect(splitLocale("/art")).toEqual({ locale: null, path: "/art" });
    expect(splitLocale("/constructor")).toEqual({ locale: null, path: "/constructor" });
  });
});

it("formats dates, numbers and placeholders", () => {
  const date = Date.UTC(2026, 11, 29);
  expect(formatDate("en", date, "UTC")).toBe("Dec 29, 2026");
  expect(formatDate("arz", date, "UTC")).toBe("٢٩ ديسمبر ٢٠٢٦");
  expect(formatPercent("en", 54)).toBe("54%");
  expect(formatPercent("ar", 54)).toContain("٥٤");
  expect(fill("{a} of {b}", { a: "1", b: "2" })).toBe("1 of 2");
});
