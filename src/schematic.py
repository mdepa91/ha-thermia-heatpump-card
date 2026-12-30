"""Generate each topology at build time, keeping layout decisions out of card.js."""

from pathlib import Path
import sys
import xml.etree.ElementTree as ET

from components import render
from landscape import landscape
from portrait import portrait


def generate(layout, path):
    for buffered in (False, True):
        svg = render(layout, buffered)
        ids = [node.get("id") for node in ET.fromstring(svg).iter() if node.get("id")]
        if len(set(ids)) != len(ids):
            raise ValueError(f"Duplicate SVG id in {path}")
        output = path.with_stem(path.stem + "-buffer") if buffered else path
        output.write_text(svg)


if __name__ == "__main__":
    generate(landscape, Path(sys.argv[1]))
    if len(sys.argv) > 2:
        generate(portrait, Path(sys.argv[2]))
