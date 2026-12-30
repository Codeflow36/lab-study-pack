"""Rebuild sw.js after any change, so phones notice the new version.

Run from the project folder: python3 tools/build.py
"""
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PATTERNS = ["index.html", "manifest.webmanifest", "css/*.css", "js/*.js", "fonts/*.woff2", "icons/*.png"]

files = sorted(p for pattern in PATTERNS for p in ROOT.glob(pattern))
template = (ROOT / "tools/sw.template.js").read_text()
digest = hashlib.sha256(template.encode())
for path in files:
    digest.update(path.relative_to(ROOT).as_posix().encode() + path.read_bytes())
version = digest.hexdigest()[:10]

# "./" is the start page. index.html itself is not listed twice.
urls = ["./"] + [p.relative_to(ROOT).as_posix() for p in files if p.name != "index.html"]
(ROOT / "sw.js").write_text(template.replace("__VERSION__", version).replace("__FILES__", json.dumps(urls, indent=2)))
print(f"Version {version}, {len(urls)} files saved for offline use")
