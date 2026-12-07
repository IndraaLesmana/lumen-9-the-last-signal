import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const PROJECT_ROOT = fileURLToPath(new URL('.', import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const REQUIRED_GAME_FILES = [
  'index.html',
  'styles.css',
  'src/main.js',
  'src/state.js',
  'src/audio.js',
  'src/artwork.js',
  'src/dialogue.js',
  'src/puzzle.js',
];

const DOSSIER_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function verifyGameDeliverables(gameDir: string): void {
  for (const rel of REQUIRED_GAME_FILES) {
    const fullPath = join(gameDir, rel);
    if (!existsSync(fullPath) || !lstatSync(fullPath).isFile()) {
      throw new Error(`Missing required game file: game/${rel}`);
    }
    const text = readFileSync(fullPath, 'utf8').replaceAll('http://www.w3.org/2000/svg', '');
    if (/\bhttps?:\/\//i.test(text)) {
      throw new Error(`External network URL detected in game/${rel}`);
    }
  }
}

function verifyScreenshots(screenshotsDir: string): void {
  if (!existsSync(screenshotsDir)) {
    throw new Error('Missing screenshots/ directory');
  }
  const files = readdirSync(screenshotsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
    .filter((entry) => ['.png', '.jpg', '.jpeg'].includes(extname(entry.name).toLowerCase()));
  if (files.length < 3 || files.length > 4) {
    throw new Error(`Expected 3 or 4 screenshots, found ${files.length}`);
  }
}

function main(): void {
  const gameDir = join(PROJECT_ROOT, 'game');
  const screenshotsDir = join(PROJECT_ROOT, 'screenshots');
  verifyGameDeliverables(gameDir);
  verifyScreenshots(screenshotsDir);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  cpSync(gameDir, join(OUTPUT_DIR, 'game'), { recursive: true });
  mkdirSync(join(OUTPUT_DIR, 'screenshots'), { recursive: true });
  cpSync(screenshotsDir, join(OUTPUT_DIR, 'screenshots'), { recursive: true });

  try {
    const dossierJson = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
    writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossierJson, 'utf8');
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`Dossier validation failed: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
}

main();
