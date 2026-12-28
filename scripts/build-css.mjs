import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const tailwindBin = join(rootDir, 'node_modules', '.bin', 'tailwindcss');
const inputCss = join(rootDir, 'tailwind', 'input.css');
const stylesDir = join(rootDir, 'screens', 'styles');

const SCREENS = [
  'official-premium-portfolio-final-polished',
  'project-onboarding',
  'premium-glassmorphic-portfolio-final',
  'premium-glassmorphic-portfolio-animated-functional',
  'premium-portfolio-debugged-optimized',
  'premium-portfolio-debugged-optimized-mobile',
];

const MAX_GZIP_BYTES = 20 * 1024;

if (!existsSync(stylesDir)) {
  mkdirSync(stylesDir, { recursive: true });
}

let hasError = false;

for (const screen of SCREENS) {
  const configPath = join(rootDir, 'tailwind', 'configs', `${screen}.config.js`);
  const outputPath = join(stylesDir, `${screen}.css`);

  execFileSync(
    tailwindBin,
    ['-c', configPath, '-i', inputCss, '-o', outputPath, '--minify'],
    { cwd: rootDir, stdio: 'inherit' }
  );

  const raw = readFileSync(outputPath);
  const gz = gzipSync(raw, { level: 9 });
  const rawKb = (raw.length / 1024).toFixed(2);
  const gzKb = (gz.length / 1024).toFixed(2);
  const ok = gz.length < MAX_GZIP_BYTES;
  console.log(
    `[${ok ? 'OK' : 'FAIL'}] ${screen}.css — raw: ${rawKb} KB, gzip: ${gzKb} KB (limit: 20 KB)`
  );
  if (!ok) {
    hasError = true;
  }
}

if (hasError) {
  console.error('One or more compiled stylesheets exceeded the 20 KB gzipped budget.');
  process.exit(1);
}
