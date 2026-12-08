#!/usr/bin/env bash
# Static export that works from any sub-folder (e.g. a Claude artifact): relative asset paths, no "_" folders.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf out
STATIC_EXPORT=1 npx next build
cd out
rm -rf 404 _not-found 404.html _not-found.html __next.*.txt index.txt file.svg globe.svg next.svg vercel.svg window.svg
mv _next nx
grep -rl "_next/static" --include=*.js --include=*.html --include=*.css . | xargs sed -i 's#_next/static#nx/static#g'
sed -i 's#"\./_next/"#"./nx/"#g' nx/static/chunks/*.js
sed -i 's#"/images/#"images/#g; s#`/images/#`images/#g; s#(/images/#(images/#g' index.html nx/static/chunks/*.js
sed -i 's#href="/favicon.ico#href="favicon.ico#g; s#\\"/favicon.ico#\\"favicon.ico#g' index.html
echo "static site in ./out"
