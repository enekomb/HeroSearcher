#!/bin/sh
# Prepares the database and the key of the sessions the first time, and starts the server.
set -eu

KEY_FILE=/data/session.key

if [ ! -s "$KEY_FILE" ]; then
    (umask 077 && node -e 'process.stdout.write(crypto.randomBytes(32).toString("hex"))' > "$KEY_FILE")
fi
JWT_SECRET=$(cat "$KEY_FILE")
export JWT_SECRET

npx prisma db push --skip-generate
exec node source/server.js
