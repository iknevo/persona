import type { Pole } from "./questions";

export const traits: Record<Pole, { name: string; description: string }> = {
  E: {
    name: "Extraverted",
    description: "Recharges around people, thinks out loud, and says yes to company.",
  },
  I: {
    name: "Introverted",
    description: "Recharges alone, thinks before speaking, and prefers a few close people.",
  },
  S: {
    name: "Sensing",
    description: "Trusts what can be seen and tested, and pays attention to the details at hand.",
  },
  N: {
    name: "Intuitive",
    description: "Looks for patterns and meaning, and enjoys what could be as much as what is.",
  },
  T: {
    name: "Thinking",
    description: "Decides by weighing the logic, and values being consistent and direct.",
  },
  F: {
    name: "Feeling",
    description: "Decides by weighing the people involved, and values care and harmony.",
  },
  J: {
    name: "Judging",
    description: "Likes things settled: a plan, a finish line, and a tidy list behind it.",
  },
  P: {
    name: "Perceiving",
    description: "Likes things open: room to improvise, change course, and follow a mood.",
  },
};
