"""Generates the placeholder product images used by the gift shop frontend."""
from PIL import Image, ImageDraw, ImageFont
import os

OUT = os.path.join(os.path.dirname(__file__), "frontend", "public", "images")
os.makedirs(OUT, exist_ok=True)

ITEMS = [
    ("zebra-pen", "Zebra Print Pen", (60, 42, 130)),
    ("magazine", "Magazine Subscription", (183, 65, 14)),
    ("headphones", "Wireless Headphones", (22, 100, 99)),
    ("desk-plant", "Desk Plant", (46, 125, 50)),
    ("coffee-mug", "Coffee Mug", (146, 64, 14)),
    ("yoga-mat", "Yoga Mat", (128, 74, 25)),
    ("leather-journal", "Leather Journal", (90, 46, 30)),
    ("water-bottle", "Water Bottle", (26, 92, 140)),
    ("gift-card", "Gift Card", (170, 30, 60)),
    ("hand-cream", "Rose Hand Cream", (190, 80, 120)),
    ("facial-mist", "Facial Mist", (150, 90, 140)),
    ("camp-mug", "Camp Mug", (70, 100, 60)),
    ("earbuds", "Earbuds", (40, 60, 120)),
    ("candle", "Soy Candle", (150, 100, 40)),
    ("gardening-kit", "Gardening Kit", (50, 120, 70)),
    ("flask", "Travel Flask", (60, 100, 120)),
]

SIZE = 640
FONT_CANDIDATES = [
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/System/Library/Fonts/Helvetica.ttc",
    "/Library/Fonts/Arial.ttf",
]


def load_font(size):
    for path in FONT_CANDIDATES:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except OSError:
                continue
    return ImageFont.load_default()


def wrap(draw, text, font, max_width):
    words = text.split()
    lines, current = [], ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if draw.textlength(candidate, font=font) <= max_width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


for slug, label, colour in ITEMS:
    img = Image.new("RGB", (SIZE, SIZE), colour)
    draw = ImageDraw.Draw(img)

    # Soft diagonal banding for a little depth.
    for i in range(-SIZE, SIZE, 90):
        draw.line([(i, 0), (i + SIZE, SIZE)], fill=tuple(min(255, c + 14) for c in colour), width=34)

    draw.ellipse([SIZE / 2 - 150, 90, SIZE / 2 + 150, 390], fill=(255, 255, 255))
    draw.ellipse([SIZE / 2 - 130, 110, SIZE / 2 + 130, 370], fill=tuple(min(255, c + 40) for c in colour))

    title_font = load_font(44)
    lines = wrap(draw, label, title_font, SIZE - 120)
    line_height = 56
    y = SIZE / 2 - 130
    for line in lines:
        width = draw.textlength(line, font=title_font)
        draw.text(((SIZE - width) / 2, y), line, font=title_font, fill=(255, 255, 255))
        y += line_height

    path = os.path.join(OUT, f"{slug}.png")
    img.save(path, "PNG")
    print(f"wrote {path}")

print(f"generated {len(ITEMS)} images in {OUT}")
