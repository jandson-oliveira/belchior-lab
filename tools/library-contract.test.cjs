/* Exercícios de comportamento com DOM simulado; não substituem revisão no navegador. */
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('assets/music-library.js', 'utf8');
function setup(titles) {
  const element = () => ({hidden:false,disabled:false,textContent:'',value:'',events:{},
    addEventListener(name, callback) {this.events[name]=callback;}});
  const cards = titles.map(textContent => ({textContent,hidden:false}));
  const list = {querySelectorAll:()=>cards};
  const ids = {'library-post-list':list};
  for (const id of ['library-search','library-no-results','library-prev','library-next']) ids[id]=element();
  const nav=element(), label=element();
  vm.runInNewContext(source, {document:{getElementById:id=>ids[id],
    querySelector:selector=>selector==='.library-pagination'?nav:label}});
  return {cards,ids,nav,label,search(value){ids['library-search'].value=value;ids['library-search'].events.input();},
    next(){ids['library-next'].events.click();},previous(){ids['library-prev'].events.click();}};
}
test('busca ignora acentos e caixa e informa ausência de resultados',()=>{
  const s=setup(['Canção brasileira','Cartola em Mangueira','Discos de cabeceira']);
  s.search('CANCAO');
  assert.deepEqual(s.cards.map(c=>c.hidden),[false,true,true]);
  s.search('inexistente');
  assert(s.cards.every(c=>c.hidden));
  assert.equal(s.ids['library-no-results'].hidden,false);
  s.search('');
  assert(s.cards.every(c=>!c.hidden));
});
test('paginação percorre 17 artigos e busca volta à primeira página',()=>{
  const s=setup(Array.from({length:17},(_,i)=>'Artigo '+(i+1)));
  assert.equal(s.cards.filter(c=>!c.hidden).length,8);
  assert.equal(s.ids['library-prev'].disabled,true);
  s.next();assert.equal(s.cards[8].hidden,false);assert.equal(s.cards[0].hidden,true);
  s.next();assert.equal(s.cards.filter(c=>!c.hidden).length,1);assert.equal(s.ids['library-next'].disabled,true);
  s.previous();assert.equal(s.cards[8].hidden,false);
  s.search('Artigo 1');assert.equal(s.ids['library-prev'].disabled,true);
  assert.equal(s.nav.hidden,false);assert.equal(s.cards[0].hidden,false);
  assert.equal(s.cards.filter(c=>!c.hidden).length,8);
  assert.match(s.label.textContent,/Página 1 de 2/);
});
test('pasta vazia conserva busca e paginação sem resultados artificiais',()=>{
  const s=setup([]);s.search('Cartola');
  assert.equal(s.nav.hidden,true);
  assert.equal(s.ids['library-no-results'].hidden,true);
});
