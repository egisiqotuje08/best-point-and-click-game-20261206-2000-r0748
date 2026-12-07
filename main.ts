// Entrypoint for The Museum of Unsent Things.
//
// Running this file assembles the submission dossier: it mirrors the game
// sources and the screenshots into the output folder, then writes a single
// dossier.json describing everything the judges need — the full source text
// plus the screenshot images encoded inline.

import { createHash } from 'node:crypto';
import { cp, mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(repoRoot, 'out');

// Extensions treated as readable source; anything else under game/ is an asset.
const sourceKinds = new Map([
  ['.html', 'html'],
  ['.css', 'css'],
  ['.js', 'js'],
  ['.mjs', 'js'],
  ['.ts', 'ts'],
  ['.json', 'json'],
  ['.md', 'md'],
  ['.txt', 'text'],
]);

const imageKinds = new Map([
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.png', 'image/png'],
  ['.webp', 'image/webp'],
  ['.gif', 'image/gif'],
]);

function toPosix(pathText) {
  return pathText.split(sep).join('/');
}

async function walkTree(dir) {
  const found = { files: [], directories: 0 };
  const entries = await readdir(dir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      found.directories += 1;
      const deeper = await walkTree(full);
      found.files.push(...deeper.files);
      found.directories += deeper.directories;
    } else if (entry.isFile()) {
      found.files.push(full);
    }
  }
  return found;
}

function countLines(text) {
  if (text.length === 0) return 0;
  const parts = text.split('\n');
  return parts[parts.length - 1] === '' ? parts.length - 1 : parts.length;
}

// Order sources the way a reader meets them: the page first, then its entry
// script, then the modules that script imports (in import order), then the
// stylesheet, then anything left over alphabetically.
function readingOrder(relPaths, entryScriptText) {
  const rank = new Map();
  const claim = (path, slot) => {
    if (relPaths.includes(path) && !rank.has(path)) rank.set(path, slot);
  };
  claim('game/index.html', 0);
  claim('game/js/main.js', 1);
  let slot = 2;
  for (const match of entryScriptText.matchAll(/from\s+['"]\.\/([\w.-]+)['"]/g)) {
    claim(`game/js/${match[1]}`, slot);
    slot += 1;
  }
  claim('game/style.css', 900);
  return [...relPaths].sort((a, b) => {
    const ra = rank.get(a) ?? 500;
    const rb = rank.get(b) ?? 500;
    return ra === rb ? a.localeCompare(b) : ra - rb;
  });
}

async function buildSourceText(gameFiles, directoryCount) {
  const relOf = (full) => toPosix(relative(repoRoot, full));
  const sources = [];
  const assets = [];
  for (const full of gameFiles) {
    const rel = relOf(full);
    if (sourceKinds.has(extname(rel).toLowerCase())) sources.push(rel);
    else assets.push(rel);
  }
  let entryText = '';
  if (sources.includes('game/js/main.js')) {
    entryText = await readFile(join(repoRoot, 'game/js/main.js'), 'utf8');
  }
  const ordered = readingOrder(sources, entryText);

  let totalBytes = 0;
  const blocks = [];
  for (const rel of ordered) {
    const body = await readFile(join(repoRoot, rel), 'utf8');
    const bytes = Buffer.byteLength(body, 'utf8');
    totalBytes += bytes;
    const fence = sourceKinds.get(extname(rel).toLowerCase()) ?? 'text';
    blocks.push(`### ${rel} (${countLines(body)} lines, ${bytes} bytes)\n\n\`\`\`${fence}\n${body.endsWith('\n') ? body : `${body}\n`}\`\`\`\n`);
  }

  const assetNote = assets.length === 0 ? 'Assets: none' : `Assets: ${assets.join(', ')}`;
  return {
    text: [
      '## Game',
      '',
      `Source files: ${ordered.length} (${totalBytes} bytes)`,
      'Vendored files: 0 (0 bytes)',
      assetNote,
      `Totals: ${ordered.length + assets.length + directoryCount} files and directories (${totalBytes} bytes)`,
      '',
      '## Sources',
      '',
      blocks.join('\n'),
    ].join('\n'),
    sourceCount: ordered.length,
    sourceBytes: totalBytes,
  };
}

async function gatherImages(shotsDir) {
  const names = (await readdir(shotsDir)).sort((a, b) => a.localeCompare(b));
  const images = [];
  for (const name of names) {
    const mediaType = imageKinds.get(extname(name).toLowerCase());
    if (!mediaType) continue;
    const raw = await readFile(join(shotsDir, name));
    images.push({
      base64: raw.toString('base64'),
      media_type: mediaType,
      name,
      sha256: createHash('sha256').update(raw).digest('hex'),
    });
  }
  return images;
}

async function main() {
  const gameDir = join(repoRoot, 'game');
  const shotsDir = join(repoRoot, 'screenshots');
  await mkdir(outputDir, { recursive: true });
  await cp(gameDir, join(outputDir, 'game'), { recursive: true });
  await cp(shotsDir, join(outputDir, 'screenshots'), { recursive: true });

  const { files, directories } = await walkTree(gameDir);
  const sources = await buildSourceText(files, directories);
  const images = await gatherImages(shotsDir);

  const dossier = {
    cover: 0,
    images,
    schema: 'makefun/dossier/v1',
    text: sources.text,
  };
  const dossierPath = join(outputDir, 'dossier.json');
  await writeFile(dossierPath, `${JSON.stringify(dossier, null, 2)}\n`, 'utf8');

  const dossierSize = (await stat(dossierPath)).size;
  console.log(`dossier written: ${toPosix(relative(repoRoot, dossierPath))} (${dossierSize} bytes)`);
  console.log(`source files: ${sources.sourceCount} (${sources.sourceBytes} bytes)`);
  console.log(`screenshots: ${images.length} (${images.map((img) => img.name).join(', ')})`);
}

await main();
