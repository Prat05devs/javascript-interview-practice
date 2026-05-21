'use strict';

const fs = require('node:fs');
const path = require('node:path');

const targetArg = process.argv[2];

if (!targetArg) {
  console.error('Usage: npm run new -- <topic-folder/problem-name>');
  process.exit(1);
}

const repoRoot = path.resolve(__dirname, '..');
const templateDir = path.join(repoRoot, '.templates', 'problem');
const targetDir = path.resolve(repoRoot, targetArg);

if (!targetDir.startsWith(repoRoot + path.sep)) {
  console.error('Please create problem folders inside this repository.');
  process.exit(1);
}

if (fs.existsSync(targetDir)) {
  console.error(`Folder already exists: ${path.relative(repoRoot, targetDir)}`);
  process.exit(1);
}

fs.mkdirSync(targetDir, { recursive: true });

for (const fileName of fs.readdirSync(templateDir)) {
  const source = path.join(templateDir, fileName);
  const destination = path.join(targetDir, fileName);
  fs.copyFileSync(source, destination);
}

console.log(`Created ${path.relative(repoRoot, targetDir)}`);

