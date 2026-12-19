"""Bilder fuer das Karussell komprimieren: max. 1600px Breite, JPEG."""
import os
from PIL import Image

SRC = "public/uploads/artworks"
DST = "public/uploads/artworks"
MAX_W = 1600
QUALITY = 82
TMP = "public/uploads/_tmp"

os.makedirs(TMP, exist_ok=True)
total_before = total_after = 0

for name in sorted(os.listdir(SRC)):
    src = os.path.join(SRC, name)
    if not os.path.isfile(src):
        continue
    stem, ext = os.path.splitext(name)
    ext = ext.lower()

    img = Image.open(src)
    has_alpha = img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info)

    if img.width > MAX_W:
        ratio = MAX_W / img.width
        img = img.resize((MAX_W, round(img.height * ratio)), Image.LANCZOS)

    if has_alpha and ext == ".png":
        out_path = os.path.join(TMP, name)
        img.save(out_path, "PNG", optimize=True)
    else:
        out_path = os.path.join(TMP, stem + ".jpg")
        img.convert("RGB").save(out_path, "JPEG", quality=QUALITY, optimize=True, progressive=True)

    b, a = os.path.getsize(src), os.path.getsize(out_path)
    total_before += b
    total_after += a
    print(f"{name:35s} {b/1024:8.0f} KB -> {a/1024:7.0f} KB  ({100*a/b:4.1f}%)")

# TMP uebers SRC legen (gleiche Namen ersetzen)
for name in os.listdir(TMP):
    os.replace(os.path.join(TMP, name), os.path.join(SRC, name))
os.rmdir(TMP)

print(f"\nGESAMT: {total_before/1024/1024:.1f} MB -> {total_after/1024/1024:.1f} MB  ({100*total_after/total_before:.0f}%)")
