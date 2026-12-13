// Lanternfin Lake — Trophy Angler: entry hand-in program (Node 22, standard library only).
// Copies game/ and screenshots/ into the output directory and writes dossier.json
// with the kit's buildDossier, exactly as the make.fun game bounty requires.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
const dossierBytes = Buffer.byteLength(dossier, 'utf8');
if (dossierBytes > 1572864) throw new Error('dossier exceeds 1.5 MiB: ' + dossierBytes + ' bytes');
console.log('Lanternfin Lake dossier written: ' + dossierBytes + ' bytes to ' + outputDir);
