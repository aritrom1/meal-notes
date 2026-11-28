const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const webDir = path.join(root, 'www');
const webFiles = [
  'index.html',
  'styles.css',
  'app.js',
  'manifest.webmanifest',
  'icon.svg',
  'sw.js',
];

fs.mkdirSync(webDir, { recursive: true });
for (const file of webFiles) {
  fs.copyFileSync(path.join(root, file), path.join(webDir, file));
}

console.log(`Copied ${webFiles.length} web files to www/.`);
