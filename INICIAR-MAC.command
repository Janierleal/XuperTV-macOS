#!/bin/bash
set -e
cd "$(dirname "$0")"
if ! command -v npm >/dev/null; then
  echo 'Instala Node.js LTS ARM64 desde https://nodejs.org/ y vuelve a ejecutar.'
  exit 1
fi
if [ "$(node -p 'process.arch')" != arm64 ]; then echo 'Se requiere Node.js ARM64.'; exit 1; fi
npm install --no-audit --no-fund
npm start
