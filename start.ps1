$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$port = 4173
$python = Get-Command py -ErrorAction SilentlyContinue
if ($python) {
    Write-Host "Meal Notes is running at http://127.0.0.1:$port"
    Write-Host 'Keep this window open while using the app. Press Ctrl+C to stop.'
    py -m http.server $port --bind 127.0.0.1
} else {
    $python = Get-Command python -ErrorAction SilentlyContinue
    if (-not $python) { throw 'Python 3 was not found. Install Python 3, then run start.ps1 again.' }
    Write-Host "Meal Notes is running at http://127.0.0.1:$port"
    Write-Host 'Keep this window open while using the app. Press Ctrl+C to stop.'
    python -m http.server $port --bind 127.0.0.1
}

