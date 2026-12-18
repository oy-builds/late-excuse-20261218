import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final listing: benefit first, concrete features, one showcase excuse.
const listing = [
  "LateAgain turns a panicked morning into a boss-ready excuse in one tap.",
  "• 300+ excuses sorted by boss and believability, from 'traffic' to 'goat-related incident'",
  "• A used-excuse tracker, so you never repeat one to the same manager",
  "• One-tap copy for chat, email, or the dreaded standup",
  "Today's favorite: \"Sorry I'm late — my alarm filed for PTO and HR approved it.\"",
  "Download LateAgain: arrive late, but legendary.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), listing + "\n", "utf8");
console.log(listing);
console.log(`chars=${listing.length}`);
