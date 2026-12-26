import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const PUBLIC_DIR = join(ROOT, 'public');

const ROOT_FILES = ['index.html', 'favicon.png', '.nojekyll'];
const ROOT_DIRS = ['.well-known'];

const REQUIRED_PRODUCT_FILES = {
  tabbymark: [
    'icon-256.png',
    'fonts/mono.css',
    'fonts/jetbrains-mono.woff2',
    'fonts/JetBrainsMono-OFL.txt',
    'showcase/hero-workflow.webp',
    'showcase/theme-studio.webp',
    'showcase/workspace-illustrated.webp',
    'showcase/export-gallery.webp',
  ],
};

function fail(message) {
  console.error(`[sync-dist] ERROR: ${message}`);
  process.exit(1);
}

function listFilesRecursive(dir) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listFilesRecursive(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

function assertIdentical(srcPath, destPath, label) {
  if (!existsSync(destPath)) {
    fail(`Missing output file: ${label} (${destPath})`);
  }
  const srcBuf = readFileSync(srcPath);
  const destBuf = readFileSync(destPath);
  if (!srcBuf.equals(destBuf)) {
    fail(`Checksum mismatch for ${label}: dist copy differs from source`);
  }
}

function assertRelativeProductHtml(htmlPath, slug) {
  const html = readFileSync(htmlPath, 'utf8');
  const rootRelativePattern = /(?:src|href)\s*=\s*["']\/(?!\/)[^"']*["']/gi;
  const matches = html.match(rootRelativePattern) ?? [];
  if (matches.length > 0) {
    fail(
      `dist/${slug}/index.html contains root-relative asset/link reference(s) that break subdomain hosting: ${matches.join(', ')}`,
    );
  }
  if (/\/_astro\//i.test(html)) {
    fail(`dist/${slug}/index.html references /_astro/, breaking self-contained subdomain hosting`);
  }
}

if (!existsSync(DIST)) {
  mkdirSync(DIST, { recursive: true });
}

// 1. Copy root static files without touching dist/<product>/
for (const file of ROOT_FILES) {
  const src = join(ROOT, file);
  const dest = join(DIST, file);
  if (!existsSync(src)) {
    fail(`Missing required root source file: ${file}`);
  }
  cpSync(src, dest, { force: true });
  assertIdentical(src, dest, file);
}

// 2. Copy root metadata directories (e.g. .well-known/)
for (const dir of ROOT_DIRS) {
  const src = join(ROOT, dir);
  const dest = join(DIST, dir);
  if (!existsSync(src) || !statSync(src).isDirectory()) {
    fail(`Missing required root source directory: ${dir}`);
  }
  cpSync(src, dest, { recursive: true, force: true });
  for (const srcFile of listFilesRecursive(src)) {
    const rel = relative(src, srcFile);
    assertIdentical(srcFile, join(dest, rel), `${dir}/${rel}`);
  }
}

// 3. Explicitly verify .well-known/atproto-did exists and matches
assertIdentical(
  join(ROOT, '.well-known', 'atproto-did'),
  join(DIST, '.well-known', 'atproto-did'),
  '.well-known/atproto-did',
);

// 4. Verify every product directory under public/ is mirrored into dist/
const productSlugs = new Set(Object.keys(REQUIRED_PRODUCT_FILES));
if (existsSync(PUBLIC_DIR)) {
  for (const entry of readdirSync(PUBLIC_DIR, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      productSlugs.add(entry.name);
    }
  }
}

let verifiedProducts = 0;
let verifiedPages = 0;

for (const slug of productSlugs) {
  const distProductDir = join(DIST, slug);
  if (!existsSync(distProductDir) || !statSync(distProductDir).isDirectory()) {
    fail(`Missing dist/${slug}/ directory`);
  }

  const requiredFiles = REQUIRED_PRODUCT_FILES[slug] ?? [];
  for (const rel of requiredFiles) {
    const filePath = join(distProductDir, rel);
    if (!existsSync(filePath) || !statSync(filePath).isFile()) {
      fail(`Missing required product asset: dist/${slug}/${rel}`);
    }
  }

  const publicProductDir = join(PUBLIC_DIR, slug);
  if (existsSync(publicProductDir)) {
    for (const srcFile of listFilesRecursive(publicProductDir)) {
      const rel = relative(publicProductDir, srcFile);
      const destFile = join(distProductDir, rel);
      if (!existsSync(destFile)) {
        fail(`Public asset not synced to dist: dist/${slug}/${rel}`);
      }
    }
  }

  const htmlPath = join(distProductDir, 'index.html');
  if (existsSync(htmlPath)) {
    assertRelativeProductHtml(htmlPath, slug);
    verifiedPages += 1;
  }

  verifiedProducts += 1;
}

console.log(
  `[sync-dist] OK: synced root files (.well-known/atproto-did verified), checked ${verifiedProducts} product asset dir(s) and ${verifiedPages} product HTML page(s).`,
);
