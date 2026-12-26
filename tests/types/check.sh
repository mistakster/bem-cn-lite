#!/bin/sh
# compiles the typings the way different consumer projects would
set -e
cd "$(dirname "$0")"
flags="--noEmit --strict --target es2015"

tsc $flags --module commonjs --esModuleInterop true cjs-default.ts cjs-require.ts
tsc $flags --module commonjs --esModuleInterop false cjs-default.ts cjs-require.ts
tsc $flags --module nodenext cjs-default.ts cjs-require.ts esm.mts
tsc $flags --module esnext --moduleResolution bundler cjs-default.ts esm.mts
