// Bounty: One-Star Earth: An Alien Verdict
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your moon is lovely, but nobody warned me that crossing the street is a contact sport played against honking metal boxes. One star; next time I'll orbit a quieter rock.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Signed, a disappointed visitor from a quieter orbit.
// Revision: verified 168 characters, two sentences, against the 1-250 gate.
