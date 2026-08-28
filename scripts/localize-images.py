"""wayfinder ticket 04 — download every live image into public/images and rewrite
all src/ references from the app-area.radianbd.com CDN to local /images paths.

Run:  python3 scripts/localize-images.py
Idempotent: already-downloaded files are skipped; source rewrites are no-ops
once every URL is local.
"""

import json
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
MANIFEST = SRC / "data" / "_image-manifest.json"
PUBLIC = ROOT / "public"

URL_RE = re.compile(r"https://app-area\.radianbd\.com/[^\s\"']+")


def slugify(s: str) -> str:
    s = re.sub(r"%[0-9A-Fa-f]{2}", " ", s)
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower()
    return s or "img"


def ext_of(url: str) -> str:
    m = re.search(r"\.([a-zA-Z0-9]{3,4})(?:\?|$)", url)
    return (m.group(1).lower() if m else "jpg").replace("jpeg", "jpg")


def extra_dest(url: str) -> str:
    """Local path (relative to public/) for a URL not covered by the manifest."""
    path = url.split("app-area.radianbd.com/", 1)[1]
    if path.startswith("company_logo/"):
        name = path.split("/", 1)[1]
        if name.startswith("gMVbz") or ext_of(url) == "webp":
            return f"images/company/logo.{ext_of(url)}"
        return f"images/company/payment-methods.{ext_of(url)}"
    if path.startswith("storage/photos/"):
        base = path.rsplit("/", 1)[1]
        base = re.sub(r"_?400x400", "", base)
        return f"images/cards/{slugify(base)}.{ext_of(url)}"
    return f"images/misc/{slugify(path)}.{ext_of(url)}"


def main() -> int:
    manifest: dict[str, str] = json.loads(MANIFEST.read_text())

    # manifest values are "src/assets/images/..." — retarget to "public/images/..."
    url_to_rel: dict[str, str] = {}
    for url, old in manifest.items():
        rel = old.replace("src/assets/images/", "images/", 1).replace(
            "public/images/", "images/", 1
        )
        url_to_rel[url] = rel

    files = [p for p in SRC.rglob("*") if p.suffix in (".ts", ".tsx")]
    referenced: set[str] = set()
    for p in files:
        referenced.update(URL_RE.findall(p.read_text()))

    for url in sorted(referenced):
        if not url.startswith("https://app-area.radianbd.com/"):
            continue
        if url not in url_to_rel:
            url_to_rel[url] = extra_dest(url)

    # ---- download -------------------------------------------------------
    downloaded = skipped = failed = 0
    for url in sorted(set(url_to_rel) | referenced):
        rel = url_to_rel.get(url)
        if not rel:
            continue
        dest = PUBLIC / rel
        if dest.exists() and dest.stat().st_size > 0:
            skipped += 1
            continue
        dest.parent.mkdir(parents=True, exist_ok=True)
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                data = r.read()
            dest.write_bytes(data)
            downloaded += 1
            if downloaded % 50 == 0:
                print(f"  downloaded {downloaded}...")
        except Exception as e:  # noqa: BLE001
            print(f"  FAIL {url} -> {e}")
            failed += 1

    # ---- rewrite sources ----------------------------------------------
    changed = 0
    for p in files:
        text = original = p.read_text()

        def repl(m: re.Match) -> str:
            u = m.group(0)
            rel = url_to_rel.get(u)
            return "/" + rel if rel else u

        text = URL_RE.sub(repl, text)
        if text != original:
            p.write_text(text)
            changed += 1

    # ---- rewrite manifest -------------------------------------------------
    new_manifest = {u: "public/" + r for u, r in sorted(url_to_rel.items())}
    MANIFEST.write_text(json.dumps(new_manifest, indent=2) + "\n")

    total_bytes = sum(
        f.stat().st_size for f in (PUBLIC / "images").rglob("*") if f.is_file()
    )
    count = sum(1 for f in (PUBLIC / "images").rglob("*") if f.is_file())
    print(
        f"\ndownloaded={downloaded} skipped={skipped} failed={failed} "
        f"sources_rewritten={changed}"
    )
    print(f"public/images: {count} files, {total_bytes / 1024 / 1024:.1f} MB")

    leftover = []
    for p in files:
        if URL_RE.search(p.read_text()):
            leftover.append(p)
    if leftover:
        print("REMAINING CDN URLS:", [str(x) for x in leftover])
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
