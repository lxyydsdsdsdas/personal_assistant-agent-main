param(
    [string]$Python = "$PSScriptRoot\..\.venv\Scripts\python.exe",
    [switch]$SkipInstall
)

$ErrorActionPreference = "Stop"
$Root = (Resolve-Path "$PSScriptRoot\..").Path

if (-not (Test-Path $Python)) {
    throw "Python not found: $Python"
}

Push-Location $Root
try {
    if (-not $SkipInstall) {
        & $Python -m pip install -r requirements.txt -r requirements-packaging.txt
        if ($LASTEXITCODE -ne 0) { throw "Failed to install Python packaging dependencies." }
        cmd /c npm --prefix webui install
        if ($LASTEXITCODE -ne 0) { throw "Failed to install WebUI dependencies." }
        cmd /c npm --prefix electron-webui install
        if ($LASTEXITCODE -ne 0) { throw "Failed to install Electron dependencies." }
    }

    cmd /c npm --prefix webui run build
    if ($LASTEXITCODE -ne 0) { throw "Failed to build WebUI." }
    & $Python -m PyInstaller `
        --noconfirm `
        --clean `
        --onedir `
        --name personal-assistant-agent-backend `
        --distpath dist/backend `
        --workpath build/pyinstaller `
        --specpath build/pyinstaller `
        --add-data "$Root\templates\agent\compact_prompt.md;templates/agent" `
        --hidden-import agent.providers.anthropic_provider `
        --hidden-import agent.providers.bedrock_provider `
        --hidden-import agent.providers.openai_compat `
        packaging/backend_entry.py
    if ($LASTEXITCODE -ne 0) { throw "Failed to build frozen Python backend." }
    cmd /c npm --prefix electron-webui run test
    if ($LASTEXITCODE -ne 0) { throw "Electron launcher tests failed." }

    $WindowsDist = [IO.Path]::GetFullPath((Join-Path $Root "dist\windows"))
    $ExpectedDistRoot = [IO.Path]::GetFullPath((Join-Path $Root "dist")) + [IO.Path]::DirectorySeparatorChar
    if (-not $WindowsDist.StartsWith($ExpectedDistRoot, [StringComparison]::OrdinalIgnoreCase)) {
        throw "Refusing to clean Electron staging outside dist: $WindowsDist"
    }
    if (Test-Path -LiteralPath $WindowsDist) {
        Remove-Item -LiteralPath $WindowsDist -Recurse -Force
    }

    # electron-builder can fail while renaming its staging directory under non-ASCII paths.
    $TempRoot = [IO.Path]::GetFullPath($env:TEMP) + [IO.Path]::DirectorySeparatorChar
    $ElectronStage = [IO.Path]::GetFullPath((Join-Path $env:TEMP "personal-assistant-agent-electron-build"))
    if (-not $ElectronStage.StartsWith($TempRoot, [StringComparison]::OrdinalIgnoreCase)) {
        throw "Refusing to clean Electron staging outside TEMP: $ElectronStage"
    }
    if (Test-Path -LiteralPath $ElectronStage) {
        Remove-Item -LiteralPath $ElectronStage -Recurse -Force
    }

    cmd /c npm --prefix electron-webui run dist:win -- --config.directories.output=$ElectronStage
    if ($LASTEXITCODE -ne 0) { throw "Failed to build Windows desktop packages." }
    Copy-Item -LiteralPath $ElectronStage -Destination $WindowsDist -Recurse
} finally {
    Pop-Location
}

Write-Host "Windows packages: $Root\dist\windows"
