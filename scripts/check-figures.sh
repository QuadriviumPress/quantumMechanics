#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
exec bash node_modules/@quadriviumpress/myst-tools/check-figures.sh scripts/generate_figures.py scripts/generate_figures_05_12.py
