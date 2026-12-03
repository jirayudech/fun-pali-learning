import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const root = pathToFileURL(resolve(process.argv[2] || 'dist') + '/');
const visited = new Set();
async function visit(url, importer) {
  if (!url.href.startsWith(root.href)) throw new Error(`Module outside site: ${url.href}`);
  const path = fileURLToPath(url);
  if (visited.has(path)) return;
  visited.add(path);
  let source;
  try { source = await readFile(path, 'utf8'); }
  catch (cause) { throw new Error(`Missing published file: ${url.pathname} (referenced by ${importer})`, {cause}); }
  const refs = url.pathname.endsWith('.html')
    ? [...source.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/g)]
    : [...source.matchAll(/\b(?:import|export)\s+(?:(?:(?!;)[\s\S])*?\bfrom\s+)?["'](\.\.?\/[^"']+)["']|\bimport\(\s*["'](\.\.?\/[^"']+)["']\s*\)/g)];
  for (const match of refs) {
    const ref = match[1] || match[2];
    if (ref.startsWith('.')) await visit(new URL(ref, url), url.pathname);
  }
}
await visit(new URL('index.html', root), 'entry point');
if (visited.size < 2) throw new Error('Published index has no local entry script');
console.log(`Verified ${visited.size} published HTML and JavaScript files`);
