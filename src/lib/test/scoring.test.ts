import { describe, expect, it } from "vitest";
import { PAIRS, questions, type Pole } from "./questions";
import { answersSchema, score, share, type Answers } from "./scoring";
import { characters } from "./characters";

/** Answers every question toward the given poles. */
function answerFor(poles: string): Answers {
  return Object.fromEntries(
    questions.map((q) => [q.id, poles.includes(q.a.pole) ? "a" : "b"]),
  );
}

const allTypes = PAIRS.reduce<string[]>(
  (types, pair) => types.flatMap((t) => pair.map((pole) => t + pole)),
  [""],
);

describe("questions", () => {
  it("has unique ids", () => {
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
  });

  it.each(PAIRS)("has 13 questions for %s/%s, each offering both sides", (left, right) => {
    const inPair = questions.filter((q) => ([left, right] as Pole[]).includes(q.a.pole));
    expect(inPair).toHaveLength(13);
    for (const q of inPair) expect([q.a.pole, q.b.pole].sort()).toEqual([left, right].sort());
  });
});

describe("score", () => {
  it.each(allTypes)("scores a full set of %s answers", (type) => {
    const result = score(answerFor(type));
    expect(result.type).toBe(type);
    for (const pole of type) expect(result.totals[pole as Pole]).toBe(13);
  });

  it.each(PAIRS)("decides %s/%s by a single point", (left, right) => {
    const answers = answerFor("ESTJ");
    const inPair = questions.filter((q) => q.a.pole === left || q.b.pole === left);
    const pick = (q: (typeof inPair)[number], pole: Pole) => (q.a.pole === pole ? "a" : "b");
    inPair.forEach((q, i) => (answers[q.id] = pick(q, i < 7 ? left : right)));
    expect(score(answers).type).toContain(left);
    answers[inPair[0].id] = pick(inPair[0], right);
    expect(score(answers).type).toContain(right);
  });

  it("puts the share above 50 exactly for the winning side", () => {
    const { totals } = score(answerFor("INFP"));
    expect(share(totals, "I")).toBe(100);
    expect(share(totals, "E")).toBe(0);
    expect(share({ ...totals, E: 7, I: 6 }, "E")).toBe(54);
    expect(share({ ...totals, E: 7, I: 6 }, "I")).toBe(46);
  });
});

describe("answersSchema", () => {
  const complete = answerFor("ENTP");

  it("accepts a complete set", () => {
    expect(answersSchema.safeParse(complete).success).toBe(true);
  });

  it("rejects missing, unknown and invalid answers", () => {
    const missing = { ...complete };
    delete missing[questions[0].id];
    expect(answersSchema.safeParse(missing).success).toBe(false);
    expect(answersSchema.safeParse({ ...complete, extra: "a" }).success).toBe(false);
    expect(answersSchema.safeParse({ ...complete, [questions[0].id]: "c" }).success).toBe(false);
  });
});

describe("characters", () => {
  it("has one for each of the 16 types", () => {
    expect(Object.keys(characters).sort()).toEqual([...allTypes].sort());
  });

  it.each(Object.entries(characters))("%s has a well-formed sprite", (_, character) => {
    for (const row of character.overlay) expect(row).toMatch(/^[.KHSCDAWR]{16}$/);
  });
});
