@echo off
setlocal
set "DADA_SOURCE=%~dp0"
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $desk=[Environment]::GetFolderPath('DesktopDirectory'); if(!$desk){throw 'Desktop folder unavailable'}; $dest=Join-Path $desk 'WEBDEV PROJECT\Dada-Perfume'; if(Test-Path -LiteralPath $dest){Write-Host 'Folder already exists. No files changed.'; Invoke-Item -LiteralPath $dest; exit 0}; $source=$env:DADA_SOURCE; if(!(Test-Path -LiteralPath (Join-Path $source 'dist\index.html'))){throw 'Extract the whole ZIP first.'}; New-Item -Path $dest -ItemType Directory | Out-Null; Copy-Item -LiteralPath (Join-Path $source 'dist') -Destination $dest -Recurse; Copy-Item -LiteralPath (Join-Path $source 'README.md') -Destination $dest; Invoke-Item -LiteralPath $dest; Invoke-Item -LiteralPath (Join-Path $dest 'dist\index.html')"
if errorlevel 1 pause
