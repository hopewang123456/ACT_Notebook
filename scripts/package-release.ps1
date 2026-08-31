# 打包 GitHub Release 附件到 dist/，并生成 checksums.json
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Dist = Join-Path $Root "dist"
$Files = @("main.js", "manifest.json", "styles.css")

New-Item -ItemType Directory -Force -Path $Dist | Out-Null

$checksums = @{}
foreach ($name in $Files) {
    $src = Join-Path $Root $name
    if (-not (Test-Path $src)) {
        throw "Missing $src — run build or copy plugin files first."
    }
    Copy-Item $src (Join-Path $Dist $name) -Force
    $hash = (Get-FileHash -Path $src -Algorithm SHA256).Hash.ToLower()
    $checksums[$name] = $hash
}

$checksums | ConvertTo-Json | Set-Content (Join-Path $Dist "checksums.json") -Encoding utf8
Write-Host "Release files ready in $Dist"
Get-ChildItem $Dist | Format-Table Name, Length
