const fs = require('fs');
const path = require('path');

// Extract the exact slugify implementation from the repo's own test so the
// check cannot drift from the mirrored VitePress slugify.
const testSrc = fs.readFileSync(
  'd:/igem/fudan/wiki/.vitepress/theme/garden/__tests__/interactionRegistry.test.ts',
  'utf8',
);
const fnMatch = testSrc.match(/const slugify = ([\s\S]*?\.toLowerScore\(\))/);
const srcMatch = testSrc.match(/const slugify = ([\s\S]*?\.toLowerCase\(\))/);
if (!srcMatch) {
  console.error('could not extract slugify from interactionRegistry.test.ts');
  process.exit(1);
}
const slugify = eval('(' + srcMatch[1].replace('(str: string)', '(str)') + ')');

const dir = 'd:/igem/fudan/wiki/pages';
// Static element ids rendered by local Vue components are also valid hash targets.
const componentIds = new Set();
for (const f of fs.readdirSync('d:/igem/fudan/wiki/.vitepress/components')) {
  if (!f.endsWith('.vue')) continue;
  const src = fs.readFileSync(path.join('d:/igem/fudan/wiki/.vitepress/components', f), 'utf8');
  for (const m of src.matchAll(/id="([a-zA-Z0-9_-]+)"/g)) componentIds.add(m[1]);
}
let bad = 0;
let total = 0;
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const md = fs.readFileSync(path.join(dir, f), 'utf8');
  const headings = new Set(
    [...md.matchAll(/^#{2,6}\s+(.+)$/gm)].map((m) => slugify(m[1].trim())),
  );
  for (const m of md.matchAll(/\]\(#([^)]+)\)/g)) {
    total += 1;
    if (!headings.has(m[1]) && !componentIds.has(m[1])) {
      console.log('BROKEN', f, '#' + m[1]);
      bad += 1;
    }
  }
}
console.log(total + ' intra-page anchors checked, ' + bad + ' broken');
