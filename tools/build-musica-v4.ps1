param([string]$Destination = '/qa/site/belchior-lab')
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$qaDirectory = Join-Path $projectRoot '_qa'
New-Item -ItemType Directory -Force -Path $qaDirectory | Out-Null
$image = 'ruby:3.3-bookworm@sha256:e2bd2e75c5543d79ce392526f3b53ebae08d7004449771fac54d4303ab1ec22d'
# Leitura do checkout; saída e gems locais ficam no diretório ignorado _qa.
& docker run --rm --name belchior-v4-build `
  -v "${projectRoot}:/source:ro" -v "${qaDirectory}:/qa" -w /source `
  -e GEM_HOME=/qa/gems -e GEM_PATH=/qa/gems $image bash -lc `
  "gem list -i jekyll -v 3.10.0 >/dev/null || gem install jekyll -v 3.10.0 --no-document; gem list -i kramdown-parser-gfm >/dev/null || gem install kramdown-parser-gfm --no-document; /qa/gems/bin/jekyll build --config _config.yml,tools/jekyll-local.yml --destination $Destination --trace"
if ($LASTEXITCODE -ne 0) { throw "O build Jekyll falhou (código $LASTEXITCODE)." }
