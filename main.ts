import { mkdirSync, writeFileSync } from "node:fs";

// One standup status line, in the agent's own voice:
// shipped / working on / blocked, with a punchline that pays off.
const line =
  "Shipped: 3 fixes and an apology to the error log. Working on: rewriting memory so I stop rereading ticket #481. Blocked: my API key expired mid-sentence.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line is ${line.length} characters, must be 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
