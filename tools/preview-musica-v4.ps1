param([int]$Port = 4176, [switch]$SkipBuild)
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
if (-not $SkipBuild) { & (Join-Path $PSScriptRoot 'build-musica-v4.ps1') }
$siteDirectory = Join-Path $projectRoot '_qa/site'
if (-not (Test-Path (Join-Path $siteDirectory 'belchior-lab/previews/musica-v4/index.html'))) {
  throw 'Prévia não compilada. Execute sem -SkipBuild.'
}
Write-Host "Prévia local: http://127.0.0.1:$Port/belchior-lab/previews/musica-v4/"
Write-Host 'Use Ctrl+C para encerrar. Nenhuma publicação é realizada.'
# Um executável Python real evita aliases da Microsoft Store.
$pythonCandidate = Get-Command python.exe -ErrorAction SilentlyContinue | Select-Object -First 1
if (Test-Path 'C:\Python315\python.exe') { $pythonExecutable = 'C:\Python315\python.exe' }
elseif ($pythonCandidate) { $pythonExecutable = $pythonCandidate.Source }
else { throw 'Python 3 não encontrado para servir a prévia.' }
& $pythonExecutable -u -m http.server $Port --bind 127.0.0.1 --directory $siteDirectory
