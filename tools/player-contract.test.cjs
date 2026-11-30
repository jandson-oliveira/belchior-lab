/* Contrato da aplicação com uma API simulada. Não substitui testes reais de áudio. */
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('assets/music-v4-player.js','utf8');
const html = fs.readFileSync('_qa/site/belchior-lab/previews/musica-v4/index.html','utf8');
const albums = JSON.parse(html.match(/id="album-data">([\s\S]*?)<\/script>/)[1]);
class Element {
  constructor() { this.listeners={}; this.attributes={}; this.classes=new Set(); this.dataset={}; this.disabled=false; this.hidden=true; this.textContent=''; this.lastChild={textContent:''}; this.children=[];
    this.classList={toggle:(name,value)=>value?this.classes.add(name):this.classes.delete(name)}; }
  addEventListener(name,fn) { this.listeners[name]=fn; }
  click() { this.listeners.click?.(); }
  setAttribute(name,value) { this.attributes[name]=value; }
  querySelector(selector) { return selector==='iframe'?this.children.find(x=>x.tag==='iframe')||null:this.action; }
  replaceChildren(...children) { this.children=children; }
  scrollIntoView(options) { this.scrollOptions=options; }
  scrollBy(options) { this.lastScroll=options; }
}
function setup(reduced=false) {
  const ids={};
  for (const id of ['album-data','spotify-player','spotify-embed','toggle-play','playback-status','vinyl-disc','turntable-led','trackbar','disc-track','shelf-prev','shelf-next','record-state','player-label','player-current','player-duration','player-progress','album-title','album-meta','album-note','spotify-open','previous-disc','next-disc']) ids[id]=new Element();
  ids['album-data'].textContent=JSON.stringify(albums);
  ids['toggle-play'].disabled=true;
  Object.assign(ids['disc-track'],{scrollWidth:1200,clientWidth:900,scrollLeft:0});
  const choices=albums.map((album,i)=>{const el=new Element();el.dataset.disc=String(i);el.action=new Element();return el;});
  const state={ids,choices,events:{},calls:[],script:null,timer:null};
  const controller={addListener:(name,fn)=>{state.events[name]=fn;},play:()=>state.calls.push('play'),pause:()=>state.calls.push('pause'),loadEntity:url=>state.calls.push(['load',url]),destroy:()=>state.calls.push('destroy')};
  const win={setTimeout:fn=>{state.timer=fn;return 1;},clearTimeout:()=>{},addEventListener:()=>{}};
  const doc={getElementById:id=>ids[id],querySelectorAll:()=>choices,createElement:tag=>Object.assign(new Element(),{tag}),head:{appendChild:el=>{state.script=el;}}};
  vm.runInNewContext(source,{document:doc,window:win,matchMedia:()=>({matches:reduced}),ResizeObserver:class {observe() {}}});
  state.api=()=>win.onSpotifyIframeApiReady({createController:(holder,options,callback)=>{state.options=options;const frame=Object.assign(new Element(),{tag:'iframe'});ids['spotify-player'].children=[frame];callback(controller);}});
  return Object.assign(state,{win,controller});
}
test('clique envia comando, somente estado explícito inicia o vinil',()=>{
  const s=setup();s.api();s.events.ready();s.ids['toggle-play'].click();
  assert(s.calls.includes('play'));
  assert(!s.ids['vinyl-disc'].classes.has('playing'));
  s.events.playback_update({data:{isPaused:false,duration:29000,position:6000}});
  assert(!s.ids['vinyl-disc'].classes.has('playing'),'estado incompleto deve ser ignorado');
  s.events.playback_update({data:{isPaused:false,isBuffering:false,duration:29000,position:6000}});
  assert(s.ids['vinyl-disc'].classes.has('playing'));
  assert.equal(s.ids['player-current'].textContent,'0:06');
  assert.equal(s.ids['player-duration'].textContent,'0:29');
  assert.equal(s.ids.trackbar.hidden,false);
  s.events.playback_update({data:{isPaused:false,isBuffering:true}});
  assert(!s.ids['vinyl-disc'].classes.has('playing'));
  assert.equal(s.ids.trackbar.hidden,true);
  s.events.playback_update({data:{isPaused:true,isBuffering:false,duration:29000,position:6000}});
  assert(!s.ids['vinyl-disc'].classes.has('playing'));
});
test('seleção pausa, carrega álbum e limpa progresso sem reproduzir',()=>{
  const s=setup();s.api();s.events.ready();
  s.events.playback_update({data:{isPaused:false,isBuffering:false,duration:29000,position:6000}});
  s.choices[1].click();
  assert.equal(s.calls[0],'pause');
  assert.equal(s.calls[1][0],'load');
  assert(s.calls[1][1].endsWith(albums[1].id));
  assert(!s.calls.includes('play'));
  assert.equal(s.ids.trackbar.hidden,true);
  assert(!s.ids['vinyl-disc'].classes.has('playing'));
  assert.deepEqual(s.choices.map(c=>c.attributes['aria-pressed']),['false','true','false','false']);
});
test('falha de rede mantém iframe e link oficial sem rotação ou controle falso',()=>{
  const s=setup();s.script.onerror();s.api();
  assert.equal(s.ids['toggle-play'].disabled,true);
  assert(!s.ids['vinyl-disc'].classes.has('playing'));
  assert.equal(s.ids['spotify-player'].children[0].tag,'iframe');
  s.choices[3].click();
  assert(s.ids['spotify-player'].children[0].src.includes(albums[3].id));
  assert(s.ids['spotify-open'].href.endsWith(albums[3].id));
  assert.equal(s.calls.length,0);
});
test('timeout descarta controlador incompleto e ignora ready tardio',()=>{
  const s=setup();s.api();s.timer();s.events.ready();
  assert(s.calls.includes('destroy'));
  assert.equal(s.ids['toggle-play'].disabled,true);
  assert(!s.ids['vinyl-disc'].classes.has('playing'));
});
test('estante só rola; seleção por teclado usa caminho sem movimento suave',()=>{
  const s=setup(true);s.ids['shelf-next'].click();
  assert(s.ids['disc-track'].lastScroll.left>0);
  assert.equal(s.ids['disc-track'].lastScroll.behavior,'instant');
  assert.equal(s.calls.length,0);
  s.choices[2].click();
  assert.equal(s.choices[2].scrollOptions.behavior,'instant');
  const css=fs.readFileSync('assets/music-v4.css','utf8');
  assert.match(css,/@media\(prefers-reduced-motion:reduce\)[\s\S]*?\.vinyl-rotor\{animation:none!important\}/);
});
