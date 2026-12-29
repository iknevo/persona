import { writeLocal } from "@/lib/local-store";
import { TEST_VERSION } from "./questions";

const PREFIX = "persona:draft:";

/** Where the browser keeps a test that is not finished yet. */
export function draftKey(userId: string): string {
  return `${PREFIX}${TEST_VERSION}:${userId}`;
}

export function clearDraft(userId: string) {
  writeLocal(draftKey(userId), null);
}
