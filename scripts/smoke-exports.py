#!/usr/bin/env python3
from pathlib import Path
import sys

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root / "node_modules/@quadriviumpress/myst-tools"))
from smoke_exports import main

if __name__ == "__main__":
    main(root)
