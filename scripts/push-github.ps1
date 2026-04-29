# Collega origin e push su GitHub.
# Uso:
#   .\scripts\push-github.ps1 -Url "https://github.com/TUO_UTENTE/consulenteenergeticodigitale.git"
# oppure:
#   $env:GITHUB_REPO_URL = "https://github.com/TUO_UTENTE/consulenteenergeticodigitale.git"
#   .\scripts\push-github.ps1

param(
  [string] $Url = $env:GITHUB_REPO_URL
)

$ErrorActionPreference = "Stop"
Set-Location (Split-Path -Parent $PSScriptRoot)

if (-not $Url) {
  Write-Error "Passa -Url o imposta GITHUB_REPO_URL (HTTPS o SSH GitHub)."
}
$isHttps = $Url -match "^https://github\.com/"
$isSsh = $Url -match "^git@github\.com:"
if (-not $isHttps -and -not $isSsh) {
  Write-Error "URL non valido. Usa https://github.com/... oppure git@github.com:..."
}

git remote remove origin 2>$null
git remote add origin $Url.TrimEnd("/")
Write-Host "remote origin -> $Url"
git push -u origin main
