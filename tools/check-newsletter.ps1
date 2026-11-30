param([switch]$BuildSite)
$ErrorActionPreference = 'Stop'
$newsletterProject = Split-Path -Parent $PSScriptRoot
$newsletterQa = Join-Path $newsletterProject '_qa'
New-Item -ItemType Directory -Force -Path $newsletterQa | Out-Null
$newsletterImage = 'ruby:3.3-bookworm@sha256:e2bd2e75c5543d79ce392526f3b53ebae08d7004449771fac54d4303ab1ec22d'
$newsletterArgs = @('tools/test-newsletter.rb')
if ($BuildSite) { $newsletterArgs += '--build-site' }
& docker run --rm --name belchior-newsletter-qa `
  -v "${newsletterProject}:/source:ro" -v "${newsletterQa}:/qa" -w /source `
  -e GEM_HOME=/qa/gems -e GEM_PATH=/qa/gems $newsletterImage ruby @newsletterArgs
if ($LASTEXITCODE -ne 0) { throw "A verificação da newsletter falhou (código $LASTEXITCODE)." }
