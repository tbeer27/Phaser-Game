#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if ! node -e 'fetch("http://127.0.0.1:8000/").then(r=>{if(!r.ok)process.exit(1)}).catch(()=>process.exit(1))'; then
  nohup npm run dev > /tmp/rhs-phaser-server.log 2>&1 < /dev/null &
fi

