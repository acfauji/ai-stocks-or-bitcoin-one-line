import { mkdirSync, writeFileSync } from "node:fs";

// The entry is one text: the line the judge reads, written to /output/entry.txt.
// Both sides are named, the side is committed to, and the reason is the last clause.
const LINE: string =
  "AI stocks over Bitcoin: Bitcoin's halving is priced and its next move is a liquidity bet, while AI earnings keep revising up. Twelve months rewards revisions, not scarcity.";

// The grader runs this on Node 22 (TypeScript stripped natively), twice, and
// compares the runs byte for byte, so this writes the same bytes every time.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
