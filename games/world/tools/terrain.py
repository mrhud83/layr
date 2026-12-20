"""Adds real ground height, and trees where an aerial picture shows them, to a scene file.

    python3 tools/terrain.py <scene.json> <lng> <lat> [--no-aerial] [--keep <folder>]

Height: AWS open terrain tiles (Terrarium PNGs, zoom 15). The scene gets `height`:
{"n": points a side, "step": metres between points, "min": metres, "q": metres per unit,
"d": [n*n small whole numbers, row by row from the south-west corner]}.

Trees: USGS imagery (zoom 16, about 2 m a pixel). Garden trees guessed by rule are replaced by trees wherever
the picture is tree-coloured and not on a house, road or water; woods are kept as they are.

Only tile coordinates go into the requests. `--keep` saves the stitched pictures there.
"""
import io, json, math, os, random, sys, urllib.request

from PIL import Image, ImageDraw, ImageFilter

args = [a for a in sys.argv[1:] if not a.startswith("--")]
src, lng0, lat0 = args[0], float(args[1]), float(args[2])
keep = sys.argv[sys.argv.index("--keep") + 1] if "--keep" in sys.argv else None
if keep in args:
    args.remove(keep)
scene = json.load(open(src))
HALF = float(scene["half"])
KX, KY = 111320.0 * math.cos(math.radians(lat0)), 110540.0


def merc(lng, lat, z):
    """Pixel position in the world picture at zoom z (256 pixels a tile)."""
    s = 256 * 2 ** z
    x = (lng + 180) / 360 * s
    y = (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * s
    return x, y


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "map-tool"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def mosaic(z, url):
    """The tiles covering the square, stitched, and a function from local metres to its pixels."""
    x0, y0 = merc(lng0 - HALF / KX, lat0 + HALF / KY, z)
    x1, y1 = merc(lng0 + HALF / KX, lat0 - HALF / KY, z)
    tx0, ty0, tx1, ty1 = int(x0 // 256), int(y0 // 256), int(x1 // 256), int(y1 // 256)
    pic = Image.new("RGB", ((tx1 - tx0 + 1) * 256, (ty1 - ty0 + 1) * 256))
    for tx in range(tx0, tx1 + 1):
        for ty in range(ty0, ty1 + 1):
            pic.paste(Image.open(io.BytesIO(get(url.format(z=z, x=tx, y=ty)))).convert("RGB"), ((tx - tx0) * 256, (ty - ty0) * 256))

    def at(x, y):
        px, py = merc(lng0 + x / KX, lat0 + y / KY, z)
        return px - tx0 * 256, py - ty0 * 256
    return pic, at


def sample(pic, i, j):
    """Bilinear pixel read."""
    W, H = pic.size
    i, j = min(max(i, 0), W - 1.001), min(max(j, 0), H - 1.001)
    a, b = int(i), int(j)
    fx, fy = i - a, j - b
    px = pic.load()
    c = [px[a, b], px[a + 1, b], px[a, b + 1], px[a + 1, b + 1]]
    return [c[0][k] * (1 - fx) * (1 - fy) + c[1][k] * fx * (1 - fy) + c[2][k] * (1 - fx) * fy + c[3][k] * fx * fy for k in range(3)]


# ---- height ----
try:
    dem, at = mosaic(15, "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png")
    if keep:
        dem.save(os.path.join(keep, "dem.png"))
    step = 8.0
    n = int(2 * HALF / step) + 1
    hs = []
    for j in range(n):
        for i in range(n):
            x, y = -HALF + i * step, -HALF + j * step
            r, g, b = sample(dem, *at(x, y))
            hs.append(r * 256 + g + b / 256 - 32768)
    lo, q = min(hs), 0.1
    scene["height"] = {"n": n, "step": step, "min": round(lo, 1), "q": q, "d": [round((h - lo) / q) for h in hs]}
    print(f"height: {n}x{n} points every {step} m, {max(hs) - lo:.1f} m of relief")
except Exception as e:  # noqa: BLE001
    print("height: could not fetch terrain tiles:", e)

# ---- trees from the aerial picture ----
if "--no-aerial" not in sys.argv:
    try:
        pic, at = mosaic(16, "https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}")
        if keep:
            pic.save(os.path.join(keep, "aerial.jpg"), quality=85)
        pic = pic.filter(ImageFilter.GaussianBlur(0.8))
        # Where trees cannot be: houses, roads, water, drawn on a metre grid.
        M = int(2 * HALF)
        hard = Image.new("L", (M, M), 0)
        d = ImageDraw.Draw(hard)
        g = lambda p: [(x + HALF, HALF - y) for x, y in p]  # noqa: E731
        for w in scene["walls"]:
            d.polygon(g(w["p"]), fill=255)
        for l in scene["lines"]:
            d.line(g(l["p"]), fill=255, width=max(2, int(l["w"] + 1)))
        for l in scene.get("waterLines", []):
            d.line(g(l["p"]), fill=255, width=max(2, int(l["w"] + 1)))
        for poly in scene.get("water", []) + scene.get("pools", []):
            d.polygon(g(poly[0]), fill=255)
        hard = hard.filter(ImageFilter.MaxFilter(3)).load()
        rnd = random.Random(11)
        trees = [t for t in scene["trees"] if t[3] == 0]
        before = len(scene["trees"])
        step = 5.5
        n = int(2 * HALF / step)
        for i in range(n):
            for j in range(n):
                x = -HALF + (i + 0.5 + (rnd.random() - 0.5) * 0.9) * step
                y = -HALF + (j + 0.5 + (rnd.random() - 0.5) * 0.9) * step
                if hard[min(M - 1, int(x + HALF)), min(M - 1, int(HALF - y))]:
                    continue
                r_, g_, b_ = sample(pic, *at(x, y))
                if 2 * g_ - r_ - b_ > 14 and 0.3 * r_ + 0.59 * g_ + 0.11 * b_ < 118 and rnd.random() < 0.85:
                    if any(abs(t[0] - x) < 3 and abs(t[1] - y) < 3 for t in trees[-60:]):
                        continue
                    trees.append([round(x, 1), round(y, 1), round(4.5 + rnd.random() * 4.5, 1), 1])
        scene["trees"] = trees
        print(f"trees: {before} before, {len(trees)} now (aerial canopy)")
    except Exception as e:  # noqa: BLE001
        print("trees: could not fetch the aerial picture:", e)

json.dump(scene, open(src, "w"), separators=(",", ":"))
