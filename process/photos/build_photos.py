"""Aktiv! photo pipeline (round 3b).

One source list, one crop per market, one grade for all of them, so twenty stock photos
read as one art direction instead of a collage.

The Night Danfo grade:
  - blacks settle into the page colour (#0A0A09) instead of grey,
  - a gentle S-curve for depth,
  - colour pulled back 12% so no photo out-shouts the yellow,
  - highlights warmed a touch toward sodium streetlight,
  - a fine film grain, so mixed cameras share one texture.

Run from this folder:  python build_photos.py
Sources: Unsplash (Unsplash License). Photo pages are listed in site/lib/media.ts.
"""
from pathlib import Path
import numpy as np
from PIL import Image

SRC = Path(__file__).parent / "src"
OUT = Path(__file__).parents[2] / "site" / "public" / "img" / "m"
OUT.mkdir(parents=True, exist_ok=True)

# id -> (source, focal x, focal y for the 16:10 crop, focal y for the square thumb[, zoom])
PHOTOS = {
    "naira-1450":     ("1678693362793-e2fffac536d0", .60, .50, .50),
    "naira-dec12":    ("1678693361607-2b7b66dce8f3", .50, .50, .50),
    "arsenal-mufc":   ("1629217855633-79a6925d6c47", .50, .55, .55),
    "btc-6pm":        ("1654125992205-d1e026455938", .55, .30, .32),
    "btc-120k":       ("1623227413711-25ee4388dae3", .55, .45, .45),
    "detty-december": ("1761585501103-94949ce68281", .50, .40, .40),
    "petrol-1100":    ("1734254807102-fbf62b0cc513", .45, .45, .40),
    "grammy-ng":      ("1527735095040-147bffb4cede", .55, .32, .25),
    "inflation-15":   ("1734255026082-82fdc81991f0", .50, .62, .62),
    "fintech-100m":   ("1648023200201-8fcede127835", .50, .48, .48, 1.7),
    "nye-rain":       ("1566727986888-69504367c992", .50, .50, .50),
    "danfo":          ("1648023199223-25d3622bcb13", .50, .50, .50),
    # round 6: twenty more markets
    "election-2027":  ("1633116937591-f312921e99b9", .45, .45, .45),
    "cbn-mpc":        ("1733122051092-c19022119205", .50, .35, .35),
    "naira-jan29":    ("1623118176012-9b0c6fa0712d", .45, .45, .45),
    "afcon-2027":     ("1769708046949-108aa733f753", .50, .45, .45),
    "epl-2027":       ("1574629810360-7efbbe195018", .60, .55, .55),
    "album-2027":     ("1470229722913-7c0e2dbbafd3", .50, .45, .45),
    "davido-wizkid":  ("1506157786151-b8491531f063", .50, .45, .45),
    "lagos-heat":     ("1569706971306-de5d78f6418e", .50, .50, .50),
    "third-mainland": ("1745725427994-30530297f537", .50, .55, .55),
    "blue-line-nye":  ("1598881298757-0724dc0f905a", .50, .50, .50),
    "mtn-data":       ("1758473788117-f86982a32b37", .50, .45, .45),
    "eth-5k":         ("1622790698141-94e30457ef12", .50, .45, .45),
    "usdt-1500":      ("1716279083559-ffc3a863c457", .50, .50, .50),
    "nollywood-1bn":  ("1485095329183-d0797cdc5676", .50, .45, .45),
    "dangote-900":    ("1794097546231-2011af367c5c", .50, .55, .55),
    "gdp-q4":         ("1707008797390-38f13ea40163", .50, .50, .50),
    "starlink-price": ("1572224104782-91a08d296390", .50, .50, .50),
    "flutterwave-ipo":("1651341050677-24dba59ce0fd", .50, .50, .50),
    "grid-jan":       ("1610028290816-5d937a395a49", .50, .50, .50),
    "osimhen-goal":   ("1618787113620-fc01359c1c78", .50, .40, .40),
}


def crop(im: Image.Image, ar: float, fx: float, fy: float) -> Image.Image:
    w, h = im.size
    if w / h > ar:
        nw = int(h * ar)
        x = int(min(max(fx * w - nw / 2, 0), w - nw))
        return im.crop((x, 0, x + nw, h))
    nh = int(w / ar)
    y = int(min(max(fy * h - nh / 2, 0), h - nh))
    return im.crop((0, y, w, y + nh))


def grade(im: Image.Image, seed: int) -> Image.Image:
    a = np.asarray(im.convert("RGB"), dtype=np.float32) / 255.0
    luma = a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    a = a * 0.88 + luma[..., None] * 0.12                      # colour back 12%
    a = a + 0.10 * (a - 0.5) * (1 - np.abs(2 * a - 1))         # soft S-curve
    night = np.array([10, 10, 9], dtype=np.float32) / 255.0
    a = night + a * (1 - night)                                 # blacks sit on the page colour
    warm = np.array([1.0, 0.965, 0.88], dtype=np.float32)
    hi = np.clip((luma[..., None] - 0.55) / 0.45, 0, 1) * 0.10
    a = a * (1 - hi) + (a * warm) * hi                          # sodium-light highlights
    rng = np.random.default_rng(seed)
    a = a + rng.normal(0, 0.012, a.shape[:2])[..., None]        # one grain for every camera
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))


for i, (key, spec) in enumerate(PHOTOS.items()):
    src, fx, fy, fsq, *rest = spec
    im = Image.open(SRC / f"hi-{src}.jpg").convert("RGB")
    if rest:  # zoom in on the focal point first, for subjects that sit small in the frame
        z = rest[0]; w, h = im.size; cw, ch = int(w / z), int(h / z)
        x = int(min(max(fx * w - cw / 2, 0), w - cw)); y = int(min(max(fy * h - ch / 2, 0), h - ch))
        im = im.crop((x, y, x + cw, y + ch)); fx = fy = fsq = .5
    wide = crop(im, 1.6, fx, fy)
    wide.thumbnail((1600, 1000), Image.LANCZOS)
    grade(wide, i).save(OUT / f"{key}.jpg", quality=82, optimize=True, progressive=True)
    sq = crop(im, 1.0, fx, fsq).resize((240, 240), Image.LANCZOS)
    grade(sq, i + 100).save(OUT / f"{key}-sq.jpg", quality=84, optimize=True)
    print("ok", key)
