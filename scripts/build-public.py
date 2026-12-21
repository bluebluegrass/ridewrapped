"""Export the approved Ride Wrapped webpage and its static assets."""
import argparse
import shutil
from pathlib import Path

SOURCE = Path(__file__).resolve().parents[1]
ASSETS = (
    "kit-bivo-trio.png",
    "kit-coros-dura-2.png",
    "kit-hori-1300.png",
    "kit-seemee-400.png",
    "kit-share-photos.js",
    "kit-shimano-cues.webp",
    "kit-specialized-allez.webp",
    "longest-ride-map.webp",
    "passport-map.webp",
    "speed-bear.webp",
    "speed-cheetah.webp",
    "speed-chicken.webp",
    "speed-greyhound.webp",
    "speed-penguin.webp",
    "speed-wombat.webp",
    "tour-2026-pogacar.webp",
)


def build(output):
    html = (SOURCE / "preview.html").read_text()
    if any(name in html for name in (".coros-2026", "file:///Users/")):
        raise SystemExit("The public HTML references a local path or a raw COROS directory.")
    for asset in ASSETS:
        if not (SOURCE / asset).is_file():
            raise SystemExit(f"Missing approved website asset: {asset}")
    output.mkdir(parents=True, exist_ok=False)
    (output / "index.html").write_text(html)
    for asset in ASSETS:
        shutil.copyfile(SOURCE / asset, output / asset)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    build(parser.parse_args().output)
