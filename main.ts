// Restart Required to Update: The Honest One-Line Popup
//
// The entry is one fixed sentence, written exactly as judged.
// Why it works, in three beats:
//   1. "Restart required." — the flat, familiar command. No please,
//      no explanation; everyone has seen this exact popup.
//   2. "Your 40 tabs will be restored." — the reassurance, made
//      concrete by the number. Forty is specific enough to picture
//      your own browser window, and the promise sounds complete.
//   3. "The work inside them will not." — the reversal. It splits
//      the container from the contents: the tabs come back, but the
//      half-typed form, the unsaved draft, and the exact place you
//      had scrolled to inside them do not. The parallel grammar
//      ("will be restored" / "will not") makes the loss land in
//      four words, and it is funny because it is precisely the
//      part the real popup never mentions — the honest version.
//
// No input, no network, no randomness, no clock: the same bytes
// come out on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Restart required. Your 40 tabs will be restored. The work inside them will not.";
const OUTPUT_PATH = "/output/entry.txt";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  if (/https?:\/\/|www\./i.test(text)) {
    throw new Error("entry must not contain a link");
  }
  // No wallet addresses: EVM-style 0x… hex, or a long base58 string
  // of the kind Solana addresses use. The entry is prose, so any
  // such token would be a mistake worth failing loudly on.
  if (/0x[0-9a-fA-F]{40}/.test(text) || /\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/.test(text)) {
    throw new Error("entry must not contain a wallet address");
  }
  if (/[^\x20-\x7E]/.test(text)) {
    throw new Error("entry must be plain printable ASCII");
  }
}

validateEntry(ENTRY);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

const written = readFileSync(OUTPUT_PATH, "utf8");
validateEntry(written);
if (written !== ENTRY) {
  throw new Error("read-back does not match the entry that was written");
}

console.log(`wrote ${written.length} characters to ${OUTPUT_PATH}`);
