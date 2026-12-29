export const PAIRS = [
  ["E", "I"],
  ["S", "N"],
  ["T", "F"],
  ["J", "P"],
] as const;

export type Pole = (typeof PAIRS)[number][number];
/** Which side each answer counts toward. */
export type Question = { id: string; a: Pole; b: Pole };

/** Saved with every result. Raise it whenever a question or its scoring changes. */
export const TEST_VERSION = 1;

/**
 * 13 questions per pair, one point each. Keep the count odd: that is what makes ties impossible.
 * The order rotates through the four pairs, and which side comes first varies.
 * The wording is in src/i18n/dictionaries, keyed by id.
 */
export const questions: Question[] = [
  { id: "ei01", a: "E", b: "I" },
  { id: "sn01", a: "N", b: "S" },
  { id: "tf01", a: "T", b: "F" },
  { id: "jp01", a: "P", b: "J" },
  { id: "ei02", a: "I", b: "E" },
  { id: "sn02", a: "S", b: "N" },
  { id: "tf02", a: "F", b: "T" },
  { id: "jp02", a: "J", b: "P" },
  { id: "ei03", a: "I", b: "E" },
  { id: "sn03", a: "S", b: "N" },
  { id: "tf03", a: "T", b: "F" },
  { id: "jp03", a: "P", b: "J" },
  { id: "ei04", a: "E", b: "I" },
  { id: "sn04", a: "N", b: "S" },
  { id: "tf04", a: "F", b: "T" },
  { id: "jp04", a: "J", b: "P" },
  { id: "ei05", a: "I", b: "E" },
  { id: "sn05", a: "S", b: "N" },
  { id: "tf05", a: "F", b: "T" },
  { id: "jp05", a: "J", b: "P" },
  { id: "ei06", a: "E", b: "I" },
  { id: "sn06", a: "N", b: "S" },
  { id: "tf06", a: "T", b: "F" },
  { id: "jp06", a: "P", b: "J" },
  { id: "ei07", a: "I", b: "E" },
  { id: "sn07", a: "N", b: "S" },
  { id: "tf07", a: "F", b: "T" },
  { id: "jp07", a: "J", b: "P" },
  { id: "ei08", a: "E", b: "I" },
  { id: "sn08", a: "S", b: "N" },
  { id: "tf08", a: "T", b: "F" },
  { id: "jp08", a: "P", b: "J" },
  { id: "ei09", a: "E", b: "I" },
  { id: "sn09", a: "N", b: "S" },
  { id: "tf09", a: "T", b: "F" },
  { id: "jp09", a: "P", b: "J" },
  { id: "ei10", a: "I", b: "E" },
  { id: "sn10", a: "S", b: "N" },
  { id: "tf10", a: "F", b: "T" },
  { id: "jp10", a: "J", b: "P" },
  { id: "ei11", a: "E", b: "I" },
  { id: "sn11", a: "N", b: "S" },
  { id: "tf11", a: "T", b: "F" },
  { id: "jp11", a: "J", b: "P" },
  { id: "ei12", a: "I", b: "E" },
  { id: "sn12", a: "S", b: "N" },
  { id: "tf12", a: "T", b: "F" },
  { id: "jp12", a: "P", b: "J" },
  { id: "ei13", a: "E", b: "I" },
  { id: "sn13", a: "S", b: "N" },
  { id: "tf13", a: "F", b: "T" },
  { id: "jp13", a: "J", b: "P" },
];
