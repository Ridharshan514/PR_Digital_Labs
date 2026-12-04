import { cp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const outputDir = 'dist';
const staticPaths = [
  'index.html',
  '404.html',
  'privacy.html',
  'terms.html',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'favicon.png',
  'css',
  'js',
  'sections',
  'images',
];

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });

for (const path of staticPaths) {
  if (!existsSync(path)) {
    throw new Error(`Required build input is missing: ${path}`);
  }

  await cp(path, `${outputDir}/${path}`, { recursive: true });
}

console.log(`Built static site into ${outputDir}/`);