#!/usr/bin/env bash
# Persona 5 Royal theme for Spicetify - Linux / macOS installer.
#
# Usage (from this folder):
#   ./install.sh            copy, configure and apply
#   ./install.sh --no-apply copy and configure only
#
# Applying the theme may restart Spotify.
set -euo pipefail

NO_APPLY=0
if [ "${1:-}" = "--no-apply" ]; then
  NO_APPLY=1
fi

if ! command -v spicetify >/dev/null 2>&1; then
  echo "Spicetify was not found. Install it first: https://spicetify.app" >&2
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC="$SCRIPT_DIR/Persona5"

for file in color.ini user.css theme.js assets/p5-bg-shibuya.svg assets/p5-bg-velvet.svg assets/p5-bg-heist.svg assets/p5-deal.svg; do
  if [ ! -f "$SRC/$file" ]; then
    echo "Theme files are incomplete: missing Persona5/$file" >&2
    exit 1
  fi
done

CONFIG_FILE="$(spicetify -c | tr -d '\r' | tail -n 1)"
if [ -z "$CONFIG_FILE" ] || [ ! -f "$CONFIG_FILE" ]; then
  echo "Spicetify config was not found. Run 'spicetify' once, then try again." >&2
  exit 1
fi

SPICE_DIR="$(dirname "$CONFIG_FILE")"
DEST="$SPICE_DIR/Themes/Persona5"

PREV_THEME="$(spicetify config current_theme 2>/dev/null | tr -d '\r' | tail -n 1 || true)"
PREV_SCHEME="$(spicetify config color_scheme 2>/dev/null | tr -d '\r' | tail -n 1 || true)"

STAMP="$(date +%Y%m%d-%H%M%S)"
BACKUP="$SPICE_DIR/config-xpui.persona5-backup-$STAMP.ini"
cp "$CONFIG_FILE" "$BACKUP"
echo "Backed up Spicetify config to $BACKUP"

mkdir -p "$SPICE_DIR/Themes"
rm -rf "$DEST"
cp -R "$SRC" "$DEST"
echo "Copied theme to $DEST"

spicetify config current_theme Persona5 color_scheme phantom
spicetify config inject_css 1 replace_colors 1 overwrite_assets 1 inject_theme_js 1

if [ "$NO_APPLY" -eq 1 ]; then
  echo "Theme copied and configured. Spotify was not touched (--no-apply)."
  echo "Run 'spicetify apply' (or 'spicetify backup apply' on first setup) to activate it."
else
  echo "Applying theme. Spotify may restart if it is open..."
  if ! spicetify apply; then
    echo "First apply failed, trying 'spicetify backup apply'..."
    spicetify backup apply
  fi
  echo "Done. Persona 5 Royal is active."
fi

echo
echo "Tip: click the Phantom Calendar in Spotify's top bar to cycle wallpapers,"
echo "or open your profile menu > Persona 5 Royal for all options."
if [ -n "$PREV_THEME" ] && [ "$PREV_THEME" != "Persona5" ]; then
  echo "To return to your previous theme: spicetify config current_theme $PREV_THEME${PREV_SCHEME:+ color_scheme $PREV_SCHEME}; spicetify apply"
fi
