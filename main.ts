// Grated Frozen Garlic Butter — Dec 25 23:57 scan.
// Cookable in one line: broth built and timed, tare measured,
// noodles timed, toppings named, and the memorable trick last —
// frozen garlic butter grated over the bowl so it melts in ribbons.
import { mkdirSync as ensureDir, writeFileSync as saveLine } from "node:fs";
import { dirname as folderOf, join as pathJoin } from "node:path";

const ramenLine =
  "Simmer 1L chicken stock 15m with ginger, shiitake; whisk in 2T miso, 1T soy, 1t sesame oil; boil fresh ramen 90s in it, top jammy egg, spring onion, nori, chili crisp, grated frozen garlic butter.";

const lineRules: Record<string, boolean> = {
  fitsGate: ramenLine.length <= 200,
  singleLine: !ramenLine.includes("\n"),
  brothTimed: ramenLine.includes("1L chicken stock 15m"),
  tareMeasured: ramenLine.includes("2T miso, 1T soy, 1t sesame oil"),
  noodlesTimed: ramenLine.includes("fresh ramen 90s"),
  trickLast: ramenLine.endsWith("grated frozen garlic butter."),
};
for (const [ruleName, ruleOk] of Object.entries(lineRules)) {
  if (!ruleOk) throw new Error(`ramen line failed ${ruleName}`);
}

const lineTarget = process.env.ENTRY_OUT
  ?? pathJoin(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
ensureDir(folderOf(lineTarget), { recursive: true });
saveLine(lineTarget, ramenLine + "\n", "utf8");
console.log(ramenLine, ramenLine.length);
