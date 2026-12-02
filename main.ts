import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "I'm late because I fixed my shoe with superglue while wearing it. I'm bringing a kitchen tile as proof.";
const outputDir = process.env.OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
