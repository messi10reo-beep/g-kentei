#!/bin/bash
# Rebuild the single-file bundle and refresh G検Trainer.app and G検Trainer.html
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
cp dist/index.html "G検Trainer.app/Contents/Resources/app.html"
cp dist/index.html "G検Trainer.html"
codesign --force -s - "G検Trainer.app"
echo "Packaged: G検Trainer.app / G検Trainer.html"
