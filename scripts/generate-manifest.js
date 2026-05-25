const fs = require('fs');
const path = require('path');

const EXCLUDE = new Set(['.github', 'docs', 'scripts', 'node_modules']);
const AUDIO_EXT = new Set(['.wav', '.mp3']);

const root = path.resolve(__dirname, '..');
const entries = fs.readdirSync(root, { withFileTypes: true });

const manifest = {};

for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  if (EXCLUDE.has(entry.name)) continue;
  if (entry.name.startsWith('.')) continue;

  const dirPath = path.join(root, entry.name);
  const files = fs.readdirSync(dirPath)
    .filter(f => AUDIO_EXT.has(path.extname(f).toLowerCase()))
    .sort();

  if (files.length > 0) {
    manifest[entry.name] = files;
  }
}

const sorted = Object.fromEntries(
  Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b))
);

fs.writeFileSync(
  path.join(root, 'sounds.json'),
  JSON.stringify(sorted, null, 2) + '\n'
);

console.log(
  'sounds.json updated:',
  Object.keys(sorted).map(k => `${k} (${sorted[k].length})`).join(', ')
);
