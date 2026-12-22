import { mkdirSync, writeFileSync } from "node:fs";

// The entry is one text: the line the judge reads, written to /output/entry.txt.
// Both assets are named, the side is committed to, and the reason lands last:
// AI's moat is capex you can build; Bitcoin's is 21 million you cannot.
const LINE: string =
  "Bitcoin beats AI stocks over the next 12 months: AI's moat is a depreciation schedule and a customer who builds his own chips; Bitcoin's is 21 million. You cannot build a Bitcoin.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${LINE.length}`);
}

// The grader runs this on Node 22 (TypeScript stripped natively), twice, and
// compares the runs byte for byte, so this writes the same bytes every time.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
