#!/usr/bin/env python3
"""Generate RecallPath PWA icons: open book + recall arc."""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1] / "public"
TEAL = (29, 107, 99, 255)
CREAM = (246, 241, 232, 255)
INK = (26, 24, 20, 255)
GOLD = (212, 164, 92, 255)


def draw_mark(draw: ImageDraw.ImageDraw, size: int, inset: float) -> None:
    cx = size / 2
    cy = size / 2 + size * 0.02
    w = size * (0.52 - inset)
    h = size * (0.36 - inset * 0.4)
    left = cx - w / 2
    right = cx + w / 2
    top = cy - h / 2
    bottom = cy + h / 2
    mid = cx

    # Left page
    draw.polygon(
        [(left, top + h * 0.08), (mid - size * 0.012, top), (mid - size * 0.012, bottom), (left, bottom - h * 0.06)],
        fill=CREAM,
    )
    # Right page
    draw.polygon(
        [(right, top + h * 0.08), (mid + size * 0.012, top), (mid + size * 0.012, bottom), (right, bottom - h * 0.06)],
        fill=CREAM,
    )
    # Spine
    draw.rectangle([mid - size * 0.012, top, mid + size * 0.012, bottom], fill=GOLD)

    # Recall arc above the book
    r = size * (0.30 - inset * 0.3)
    bbox = [cx - r, cy - h * 0.55 - r * 0.55, cx + r, cy - h * 0.55 + r * 0.55]
    draw.arc(bbox, start=200, end=340, fill=GOLD, width=max(3, int(size * 0.035)))
    # Arrow head
    ax = cx + r * 0.78
    ay = cy - h * 0.55 - r * 0.18
    s = size * 0.045
    draw.polygon([(ax, ay - s), (ax + s * 1.1, ay + s * 0.2), (ax - s * 0.3, ay + s * 0.55)], fill=GOLD)

    # Text lines on pages
    line_w = max(2, int(size * 0.012))
    for i, yoff in enumerate((0.28, 0.46, 0.64)):
        y = top + h * yoff
        draw.line([(left + w * 0.12, y), (mid - w * 0.12, y)], fill=TEAL, width=line_w)
        if i < 2:
            draw.line([(mid + w * 0.12, y), (right - w * 0.12, y)], fill=TEAL, width=line_w)


def make_icon(size: int, maskable: bool = False) -> Image.Image:
    img = Image.new("RGBA", (size, size), TEAL)
    draw = ImageDraw.Draw(img)
    # Soft inner circle for depth
    pad = int(size * (0.18 if maskable else 0.08))
    draw.ellipse([pad, pad, size - pad, size - pad], fill=(24, 92, 86, 255))
    draw_mark(draw, size, inset=0.12 if maskable else 0.0)
    return img.convert("RGB")


def main() -> None:
    ROOT.mkdir(parents=True, exist_ok=True)
    icons = ROOT / "icons"
    icons.mkdir(exist_ok=True)
    make_icon(180).save(ROOT / "apple-touch-icon.png", "PNG")
    make_icon(192).save(icons / "icon-192.png", "PNG")
    make_icon(512).save(icons / "icon-512.png", "PNG")
    make_icon(512, maskable=True).save(icons / "icon-512-maskable.png", "PNG")
    make_icon(32).save(ROOT / "favicon-32.png", "PNG")
    print("wrote icons")


if __name__ == "__main__":
    main()
