"""Auditoria do HTML compilado e HTTP local; não publica nem altera conteúdo."""
import argparse
import concurrent.futures
import json
import re
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--site-dir', type=Path, default=ROOT / '_qa/site/belchior-lab')
parser.add_argument('--base-url', default='http://127.0.0.1:4177/belchior-lab/')
parser.add_argument('--output-dir', type=Path, default=ROOT / 'evidencias/revisao-site')
parser.add_argument('--skip-external', action='store_true')
args = parser.parse_args()
SITE = args.site_dir.resolve()
BASE = args.base_url.rstrip('/') + '/'
origin_parts = urlsplit(BASE)
ORIGIN = origin_parts.scheme + '://' + origin_parts.netloc

class Document(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []; self.urls = []; self.errors = []; self.h1 = 0
        self.lang = False; self.viewport = False; self.description = False
        self.title = False; self.anchor_depth = 0
        self.has_skip = False; self.body_class = ''

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a: self.ids.append(a['id'])
        if tag == 'html': self.lang = bool(a.get('lang'))
        if tag == 'body': self.body_class = a.get('class', '')
        if tag == 'title': self.title = True
        if tag == 'h1': self.h1 += 1
        if tag == 'meta':
            if a.get('name') == 'viewport': self.viewport = True
            if a.get('name') == 'description': self.description = bool(a.get('content'))
        if tag == 'img' and 'alt' not in a: self.errors.append('Imagem sem alt')
        if tag == 'iframe' and not a.get('title'): self.errors.append('Iframe sem título')
        if tag == 'a':
            if a.get('href') == '#conteudo': self.has_skip = True
            if self.anchor_depth: self.errors.append('Links aninhados')
            self.anchor_depth += 1
            if a.get('href') == '#': self.errors.append('Link sem destino (#)')
            if a.get('target') == '_blank' and 'noopener' not in a.get('rel', ''):
                self.errors.append('Nova aba sem noopener')
        if tag in ('a', 'link') and a.get('href'): self.urls.append(a['href'])
        if tag in ('img', 'script', 'iframe', 'source') and a.get('src'):
            self.urls.append(a['src'])

    def handle_endtag(self, tag):
        if tag == 'a': self.anchor_depth = max(0, self.anchor_depth - 1)

pages = {}; assets = set(); external = set(); issues = []; warnings = []
for file in SITE.rglob('*.html'):
    relative = file.relative_to(SITE).as_posix()
    if relative.startswith(('previews/', 'evidencias/', 'tools/', '_qa/')): continue
    route = relative[:-10] if relative.endswith('index.html') else relative
    url = urljoin(BASE, route)
    content = file.read_text(encoding='utf-8-sig')
    doc = Document(); doc.feed(content)
    if re.search(r'(<a\b[^>]*>[^<]*</a>)\s*\1', content):
        warnings.append({'page': '/' + route, 'warning': 'Item de navegação duplicado; correção depende de autorização.'})
    for field in ('lang', 'viewport', 'description', 'title'):
        if not getattr(doc, field): doc.errors.append('Ausente: ' + field)
    if doc.h1 != 1: doc.errors.append('Quantidade de H1: ' + str(doc.h1))
    if not doc.has_skip: doc.errors.append('Atalho para o conteúdo ausente')
    for key, count in Counter(doc.ids).items():
        if count > 1: doc.errors.append('ID duplicado: ' + key)
    if '{%' in content or '{{' in content: doc.errors.append('Liquid não processado')
    pages[url] = {'route': '/' + route, 'document': doc}
    issues.extend({'page': '/' + route, 'error': error} for error in doc.errors)

for url, item in pages.items():
    for raw in item['document'].urls:
        target = urljoin(url, raw); parsed = urlsplit(target)
        if parsed.scheme not in ('http', 'https'): continue
        if parsed.netloc != urlsplit(BASE).netloc:
            external.add(target); continue
        assets.add(target.split('#')[0])
        if parsed.fragment:
            page = pages.get(target.split('#')[0])
            if page and unquote(parsed.fragment) not in page['document'].ids:
                issues.append({'page': item['route'], 'error': 'Âncora ausente: ' + target})

def fetch(url):
    try:
        with urlopen(Request(url, headers={'User-Agent': 'BelchiorLab-local-QA/1.0'}), timeout=15) as r:
            data = r.read()
            return {'url': url, 'status': r.status, 'bytes': len(data), 'content': data}
    except Exception as e:
        return {'url': url, 'status': None, 'error': str(e)}

checked = {}; pending = assets | set(pages)
while pending:
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(fetch, sorted(pending)))
    pending = set()
    for result in results:
        url = result['url']; data = result.pop('content', b''); checked[url] = result
        if result['status'] != 200:
            issues.append({'page': url, 'error': 'Falha HTTP: ' + str(result)})
        if urlsplit(url).path.endswith('.css'):
            for raw in re.findall(r'url\(\s*[\"\']?([^\)\"\']+)', data.decode('utf-8-sig')):
                target = urljoin(url, raw)
                if target.startswith(ORIGIN) and target not in checked: pending.add(target)

external_results = []
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
    for result in pool.map(fetch, [] if args.skip_external else sorted(external)):
        result.pop('content', None); external_results.append(result)

report = {'pages': [v['route'] for v in pages.values()], 'pageCount': len(pages),
          'pageThemes': [{'route': v['route'], 'bodyClass': v['document'].body_class,
                         'skipLink': v['document'].has_skip} for v in pages.values()],
          'localResources': list(checked.values()), 'external': external_results,
          'issues': issues, 'warnings': warnings, 'visualAudit': 'Este script verifica HTML e HTTP. A revisão visual e os comportamentos observados no Chrome são registrados separadamente em revisao-browser.json.'}
destination = args.output_dir
destination.mkdir(parents=True, exist_ok=True)
(destination / 'auditoria.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps({'pages': len(pages), 'resources': len(checked), 'issues': issues, 'warnings': warnings,
                  'external': external_results}, ensure_ascii=False, indent=2))
raise SystemExit(1 if issues else 0)
