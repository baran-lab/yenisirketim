#!/bin/sh
# yenisirketim-prod's Git build command is `bash -x build.sh`.
# The site is plain static files; this only stages them for the output directory.
set -eu
rm -rf dist
mkdir -p dist
tar --exclude=./dist --exclude=./.git -cf - . | (cd dist && tar -xf -)
echo "Static site staged in dist/"
