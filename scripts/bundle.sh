#!/bin/sh
# Rebuilds src/static/book.js. Needs three@0.170.0 and esbuild; set NODE_PATH if they are installed elsewhere.
esbuild src/three/book.js --bundle --minify --format=esm --legal-comments=eof --outfile=src/static/book.js
