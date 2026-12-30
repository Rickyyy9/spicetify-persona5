# Persona 5 Royal theme for Spicetify - Windows installer.
#
# Usage (from this folder):
#   powershell -ExecutionPolicy Bypass -File .\install.ps1
#   powershell -ExecutionPolicy Bypass -File .\install.ps1 -NoApply
#
# Requires Spicetify (https://spicetify.app) and the Spotify desktop app
# downloaded from spotify.com (the Microsoft Store build cannot be patched).
# Applying the theme may restart Spotify.
param(
    [switch]$NoApply
)

$ErrorActionPreference = "Stop"

function Find-Spicetify {
    $cmd = Get-Command spicetify -ErrorAction SilentlyContinue
    if ($cmd) { return $cmd.Source }

    $local = Join-Path $env:LOCALAPPDATA "spicetify\spicetify.exe"
    if (Test-Path $local) { return $local }

    return $null
}

$spicetify = Find-Spicetify
if (-not $spicetify) {
    Write-Host "Spicetify was not found." -ForegroundColor Red
    Write-Host "Install it first from a normal PowerShell window (not Administrator):"
    Write-Host "  iwr -useb https://raw.githubusercontent.com/spicetify/cli/main/install.ps1 | iex"
    exit 1
}

$src = Join-Path $PSScriptRoot "Persona5"
$required = @("color.ini", "user.css", "theme.js", "assets\p5-bg-shibuya.svg", "assets\p5-bg-velvet.svg", "assets\p5-bg-heist.svg", "assets\p5-deal.svg")
foreach ($file in $required) {
    if (-not (Test-Path (Join-Path $src $file))) {
        Write-Host "Theme files are incomplete: missing Persona5\$file" -ForegroundColor Red
        Write-Host "Run this script from the spicetify-persona5 project folder."
        exit 1
    }
}

$configFile = (& $spicetify -c | Out-String).Trim()
if (-not $configFile -or -not (Test-Path $configFile)) {
    Write-Host "Spicetify config was not found. Run 'spicetify' once, then try again." -ForegroundColor Red
    exit 1
}
$spiceDir = Split-Path -Parent $configFile
$themesDir = Join-Path $spiceDir "Themes"
$dest = Join-Path $themesDir "Persona5"

# Remember the current setup so the user can switch back later.
$previousTheme = ""
$previousScheme = ""
try {
    $previousTheme = (& $spicetify config current_theme | Out-String).Trim()
    $previousScheme = (& $spicetify config color_scheme | Out-String).Trim()
} catch { }

$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backup = Join-Path $spiceDir "config-xpui.persona5-backup-$stamp.ini"
Copy-Item -LiteralPath $configFile -Destination $backup -Force
Write-Host "Backed up Spicetify config to $backup"

New-Item -ItemType Directory -Path $themesDir -Force | Out-Null
if (Test-Path $dest) { Remove-Item -LiteralPath $dest -Recurse -Force }
Copy-Item -LiteralPath $src -Destination $dest -Recurse -Force
Write-Host "Copied theme to $dest"

& $spicetify config current_theme Persona5 color_scheme phantom
& $spicetify config inject_css 1 replace_colors 1 overwrite_assets 1 inject_theme_js 1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Could not update Spicetify config." -ForegroundColor Red
    exit 1
}

if ($NoApply) {
    Write-Host ""
    Write-Host "Theme copied and configured. Spotify was not touched (-NoApply)."
    Write-Host "Run 'spicetify apply' (or 'spicetify backup apply' on first setup) to activate it."
} else {
    Write-Host "Applying theme. Spotify may restart if it is open..."
    & $spicetify apply
    if ($LASTEXITCODE -ne 0) {
        Write-Host "First apply failed, trying 'spicetify backup apply'..."
        & $spicetify backup apply
    }
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Spicetify could not apply the theme. Your config backup is: $backup" -ForegroundColor Red
        Write-Host "Close Spotify, make sure it is the spotify.com build, then run: spicetify backup apply"
        exit 1
    }
    Write-Host ""
    Write-Host "Done. Persona 5 Royal is active." -ForegroundColor Green
}

Write-Host ""
Write-Host "Tip: click the Phantom Calendar in Spotify's top bar to cycle wallpapers,"
Write-Host "or open your profile menu > Persona 5 Royal for all options."
if ($previousTheme -and $previousTheme -ne "Persona5") {
    $restore = "spicetify config current_theme $previousTheme"
    if ($previousScheme -and $previousScheme -notmatch "^\s*$") { $restore += " color_scheme $previousScheme" }
    $restore += "; spicetify apply"
    Write-Host "To return to your previous theme: $restore"
}
