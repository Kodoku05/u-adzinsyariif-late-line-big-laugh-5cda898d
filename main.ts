// Late line, big laugh: the shoe-and-tile excuse.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "I'm late because I fixed my shoe while wearing it and glued it to a kitchen tile. I'm bringing the tile as proof.";
const outputDir = process.env.OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
