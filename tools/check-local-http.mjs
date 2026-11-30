import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const origin='http://127.0.0.1:4176';
const html=await fs.readFile('_qa/site/belchior-lab/previews/musica-v4/index.html','utf8');
const css=await fs.readFile('assets/music-v4.css','utf8');
const urls=new Set([...html.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)]
  .map(x=>x[1]).filter(x=>x.startsWith('/belchior-lab/')).map(x=>x.split('#')[0]));
for(const match of css.matchAll(/url\("([^"]+)"\)/g)) urls.add('/belchior-lab/assets/'+match[1]);
const results=await Promise.all([...urls].map(async url=>{
  const response=await fetch(origin+url);
  await response.arrayBuffer();
  return {url,status:response.status};
}));
await fs.writeFile('evidencias/musica-v4/http-local.json',JSON.stringify(results,null,2)+'\n');
assert(results.every(x=>x.status===200),'Foi encontrado um destino local com erro HTTP');
console.log(`${results.length} URLs locais: HTTP 200`);
