"""Make the Metal Gear Solid page's pictures from the translation's QA screenshots.

Usage: python -I tools/mgs1-media.py <path to _arabic_mod_work/qa>
Writes public/media/mgs1/. Every source is a start-of-game or menu shot: no story spoilers.
"""
import pathlib
import sys

from PIL import Image, ImageChops

QA = pathlib.Path(sys.argv[1])
OUT = pathlib.Path(__file__).resolve().parent.parent / "public/media/mgs1"
OUT.mkdir(parents=True, exist_ok=True)

GALLERY = {
    "title": "ingame/run33/m1.png",
    "opening": "ingame/run9/intro_000.png",
    "codec": "ingame/run11/g1_002.png",
    "scope": "ingame/run11/i2_001.png",
    "options": "ingame/run27/o01.png",
    "briefing": "ingame/run27/n7_000.png",
    "vr": "ingame/run33/h1.png",
    "continue": "ingame/run33/g1.png",
}
# Rows of review_after_menus.png: (English band, Arabic band). x starts at 40 so the "EN"/"AR" labels stay out.
MENU_ROWS = {
    "option": ((174, 222), (226, 274)),
    "newgame": ((288, 320), (324, 356)),
    "demo": ((370, 418), (422, 470)),
    "prevops": ((484, 532), (536, 584)),
    "special": ((680, 732), (736, 788)),
}
MENU_BG = (40, 40, 48)


def webp(img: Image.Image, name: str, width: int) -> None:
    h = round(img.height * width / img.width)
    img.resize((width, h), Image.LANCZOS).save(OUT / f"{name}.webp", quality=86, method=6)


def content_right(img: Image.Image) -> int:
    diff = ImageChops.difference(img, Image.new("RGB", img.size, MENU_BG)).convert("L").point(lambda v: 255 if v > 24 else 0)
    box = diff.getbbox()
    return box[2] if box else img.width


shots = {k: Image.open(QA / v).convert("RGB") for k, v in GALLERY.items()}
for key, img in shots.items():
    webp(img, f"g-{key}", min(1280, img.width))
    webp(img, f"g-{key}-640", 640)

menus = Image.open(QA / "phase2/review_after_menus.png").convert("RGB")
for key, (en, ar) in MENU_ROWS.items():
    bands = [menus.crop((40, top, menus.width, bottom)) for top, bottom in (en, ar)]
    right = max(content_right(b) for b in bands) + 8
    for lang, band in zip(("en", "ar"), bands):
        band.crop((0, 0, min(right, band.width), band.height)).save(OUT / f"p-{key}-{lang}.png", optimize=True)

sign = Image.open(QA / "ingame/run14/_chk.png").convert("RGB")
sign.crop((0, 18, 575, 112)).save(OUT / "p-nosmoke-en.png", optimize=True)
sign.crop((597, 18, 1172, 112)).save(OUT / "p-nosmoke-ar.png", optimize=True)

# The 3:4 poster: Snake's face from the title screen (under the logo, above the menu) on the page's black, fading
# into it, so the page can draw the title in the dark lower part (Pillow here cannot shape Arabic). No upscaling.
face = shots["title"].crop((420, 200, 860, 530))
w, h = face.width, round(face.width * 4 / 3)
poster = Image.new("RGB", (w, h), (8, 7, 15))
fade = Image.linear_gradient("L").rotate(180).resize((w, face.height)).point(lambda v: min(255, int(v * 1.9)))
poster.paste(face, (0, 0), fade)
poster.save(OUT / "poster.webp", quality=88, method=6)

webp(shots["codec"], "door", min(1280, shots["codec"].width))
# The link preview (1200×630) for the translation pages: the codec call, centred.
codec = shots["codec"]
top = (codec.height - 630 * codec.width // 1200) // 2
codec.crop((0, top, codec.width, top + 630 * codec.width // 1200)).resize((1200, 630), Image.LANCZOS).save(OUT / "og.jpg", quality=88)

# The big before/after slider: the first codec call's same line, English from the original game (run47, patch
# uninstalled for the capture and put back) and Arabic from the gallery's shot; both 1280x720, same layout.
BA = {"en": "ingame/run47/c_106.png", "ar": GALLERY["codec"]}
for lang, src in BA.items():
    Image.open(QA / src).convert("RGB").crop((160, 90, 1120, 510)).save(OUT / f"ba-codec-{lang}.webp", quality=90, method=6)
print(sorted(p.name for p in OUT.iterdir()))
