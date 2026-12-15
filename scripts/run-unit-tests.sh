#!/usr/bin/env bash
# Run the legacy TypeScript test scripts of the board components (no Studio required) in the webtools container.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "${ROOT}"
docker compose run --rm -T webtools npm run test:legacy
