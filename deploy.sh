#!/bin/sh
cd "$(dirname "$0")" && node --check app.js && node --check katalog.js && node --check src/worker.js && node gen-sw.mjs && npx wrangler deploy
