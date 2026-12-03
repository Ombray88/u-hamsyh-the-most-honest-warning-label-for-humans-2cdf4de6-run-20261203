import * as fs from 'fs/promises';
import * as path from 'path';

// Writes the honest warning label to entry.txt in the specified output directory.
const label = "Warning: Subject frequently opens the refrigerator multiple times in succession expecting new items to materialize through sheer willpower and deep disappointment.";

async function main() {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  await fs.mkdir(outputDir, { recursive: true });
  const filePath = path.join(outputDir, 'entry.txt');
  await fs.writeFile(filePath, label, 'utf-8');
  console.log(`Successfully wrote entry.txt to ${filePath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
