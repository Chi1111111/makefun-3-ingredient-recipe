// Three cheap ingredients; the trick is the starchy pasta water, not a fourth ingredient.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Spaghetti, garlic, olive oil: slice garlic paper-thin, warm it low, finish pasta in the pan with starchy water — glossy sauce, restaurant manners.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${recipe}\n`, "utf8");

// Read the recipe back from disk and confirm the sauce stayed glossy on paper too.
const readBack = readFileSync(outputPath, "utf8").trim();
if (readBack !== recipe) {
  throw new Error("Read-back mismatch: recipe was not written correctly.");
}

console.log(readBack);
console.log(`Verified ${readBack.length} characters written to ${outputPath}`);
