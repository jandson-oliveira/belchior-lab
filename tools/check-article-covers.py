"""Verifica capas explícitas, existentes e exclusivas entre artigos do diário."""
from pathlib import Path
import argparse, hashlib, re

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--source', type=Path, default=Path(__file__).resolve().parents[1])
args = parser.parse_args()
source = args.source.resolve()
seen = {}
errors = []
posts = list((source / '_posts').glob('*.md'))
for post in posts:
    text = post.read_text(encoding='utf-8-sig')
    match = re.match(r'\A---\r?\n(.*?)\r?\n---', text, re.S)
    cover = re.search(r'^cover:\s*(.+?)\s*$', match[1] if match else '', re.M)
    if not cover:
        errors.append(f'{post.name}: capa explícita ausente')
        continue
    value = cover[1].strip('"\'')
    asset = (source / value.lstrip('/')).resolve()
    if not asset.is_relative_to(source) or not asset.is_file():
        errors.append(f'{post.name}: capa local ausente ou inválida: {value}')
        continue
    fingerprint = hashlib.sha256(asset.read_bytes()).hexdigest()
    if fingerprint in seen:
        errors.append(f'{post.name}: capa repetida de {seen[fingerprint]} ({value})')
    else:
        seen[fingerprint] = post.name
if errors:
    print('\n'.join(errors))
    raise SystemExit(1)
print(f'{len(posts)} artigos com capas locais exclusivas: caminhos e SHA-256 verificados.')
