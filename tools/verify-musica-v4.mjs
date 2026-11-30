// Verificação do HTML gerado e dos destinos locais. Sem escrita no conteúdo.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = path.resolve('_qa/site');
const base = path.join(root, 'belchior-lab');
const preview = path.join(base, 'previews/musica-v4/index.html');
const html = await fs.readFile(preview, 'utf8');
const findings = [];
assert.match(html, /name="robots" content="noindex,nofollow"/);
assert(!html.includes('{{') && !html.includes('{%'), 'Liquid não processado');
assert.equal((html.match(/<h1\b/g) || []).length, 1);
assert.equal((html.match(/class="folder-card"/g) || []).length, 4);
assert.equal((html.match(/class="record-choice"/g) || []).length, 4);
const localUrls = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(m => m[1])
  .filter(url => url.startsWith('/belchior-lab/'));
for (const url of new Set(localUrls)) {
  const [urlPath, fragment] = url.split('#');
  const filePath = path.join(root, decodeURIComponent(urlPath));
  const stat = await fs.stat(filePath).catch(() => null);
  assert(stat, 'Destino local ausente: ' + url);
  const file = stat.isDirectory() ? path.join(filePath, 'index.html') : filePath;
  assert(await fs.stat(file), 'Arquivo ausente: ' + file);
  if (fragment) assert((await fs.readFile(file, 'utf8')).includes('id="' + fragment + '"'), 'Âncora ausente: ' + url);
  findings.push({url, status:'existe'});
}
for (const slug of ['artistas','samba-de-raiz','discografia','memoria-afetiva']) {
  const category = await fs.readFile(path.join(base,'musica',slug,'index.html'),'utf8');
  assert(category.includes('id="library-search"'));
  assert(category.includes('/belchior-lab/assets/music-library.js'));
}
const css = await fs.readFile('assets/music-v4.css','utf8');
for (const match of css.matchAll(/url\("([^"]+)"\)/g)) {
  assert(await fs.stat(path.join('assets', match[1])), 'Asset CSS ausente: ' + match[1]);
}
const protectedPaths = ['index.html','_config.yml','.pages.yml','assets/belchior-logo.svg',
  'musica','_posts','_layouts','previews/musica-v2','previews/musica-v3',
  '_data/music_folders.yml','assets/site.css','assets/music-library.js','assets/music-library.css','projetos'];
async function identical(relative) {
  const current = path.resolve(relative);
  const baseline = path.resolve('_qa/baseline-source', relative);
  const stat = await fs.stat(current);
  if (stat.isDirectory()) {
    for (const entry of await fs.readdir(current)) await identical(path.join(relative, entry));
  } else assert((await fs.readFile(current)).equals(await fs.readFile(baseline)), 'Arquivo preexistente alterado: ' + relative);
}
for (const entry of protectedPaths) await identical(entry);
const result = {html:'OK',localUrls:findings,protectedSource:'idêntico à main capturada',cssAssets:'OK'};
await fs.writeFile('evidencias/musica-v4/verificacao-estatica.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
