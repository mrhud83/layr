"""Turn open map data for one place into the small file the world study draws from.

    python3 tools/prep.py <folder of .geojson> <lng> <lat> <out.json> [half-size in metres] [aerial picture]

The folder holds what tools/fetch.py wrote: building, segment, water, land, land_use and
land_cover. Everything is moved into metres around the given point (x east, y north),
clipped to a square, and tidied: touching houses become rows that share a roof, roads become
ribbons, and trees are planted wherever the data says there is woodland, plus a scatter in
the gardens between houses. Nothing here is drawn; that is world.js.

If an aerial picture of exactly the same square is given (north up), trees go where the
picture is dark green instead: a simple colour rule, no AI, and the trees land where they
really are. Needs: pip install shapely pillow
"""
import json, math, random, sys
from shapely.geometry import shape, box, Point, Polygon, MultiPolygon, LineString
from shapely.ops import unary_union
from shapely.prepared import prep
from shapely import affinity

src, lng0, lat0, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
HALF = float(sys.argv[5]) if len(sys.argv) > 5 else 400.0
AERIAL = sys.argv[6] if len(sys.argv) > 6 else None
KX = 111320.0 * math.cos(math.radians(lat0))
KY = 110540.0
rnd = random.Random(7)


def local(g):
    return affinity.affine_transform(g, [KX, 0, 0, KY, -lng0 * KX, -lat0 * KY])


def load(name):
    try:
        feats = json.load(open(f"{src}/{name}.geojson"))["features"]
    except FileNotFoundError:
        return []
    out = []
    for f in feats:
        g = local(shape(f["geometry"]))
        if not g.is_valid:
            g = g.buffer(0)
        out.append((g, f["properties"]))
    return out


frame = box(-HALF, -HALF, HALF, HALF)


def polys(g):
    """Every polygon in a geometry, as lists of rings."""
    if g.is_empty:
        return []
    parts = g.geoms if isinstance(g, MultiPolygon) or g.geom_type == "GeometryCollection" else [g]
    res = []
    for p in parts:
        if p.geom_type != "Polygon" or p.area < 1:
            continue
        res.append([[[round(x, 2), round(y, 2)] for x, y in ring.coords] for ring in [p.exterior, *p.interiors]])
    return res


# ---- roads and paths -------------------------------------------------------------------------
WIDTH = {"motorway": 16, "trunk": 14, "primary": 13, "secondary": 10, "tertiary": 8.5, "residential": 6.5,
         "unclassified": 6, "living_street": 5.5, "service": 3.8, "footway": 1.7, "path": 1.5, "cycleway": 2.2,
         "steps": 1.7, "pedestrian": 3, "track": 2.6}
MAIN = {"motorway", "trunk", "primary", "secondary", "tertiary"}
TRAIL = {"footway", "path", "cycleway", "steps", "pedestrian", "track"}
lines = []
ribbons = {"main": [], "road": [], "trail": []}
for g, p in load("segment"):
    if p.get("subtype") != "road" or g.geom_type != "LineString":
        continue
    cls = p.get("class") or "residential"
    kind = "main" if cls in MAIN else "trail" if cls in TRAIL else "road"
    w = WIDTH.get(cls, 6)
    ribbons[kind].append(g.buffer(w / 2, cap_style=1, join_style=1))
    c = g.intersection(frame)
    for part in (c.geoms if hasattr(c, "geoms") else [c]):
        if part.geom_type == "LineString" and part.length > 4:
            lines.append({"k": kind, "w": w, "p": [[round(x, 2), round(y, 2)] for x, y in part.simplify(0.4).coords]})
road_main = unary_union(ribbons["main"]).intersection(frame)
road_all = unary_union(ribbons["main"] + ribbons["road"]).intersection(frame)
road_minor = road_all.difference(road_main)
trails = unary_union(ribbons["trail"]).intersection(frame).difference(road_all.buffer(0.3))

# ---- water -----------------------------------------------------------------------------------
wet, pools = [], []
for g, p in load("water"):
    if p.get("class") == "swimming_pool":
        pools.append(g)
    elif g.geom_type in ("LineString", "MultiLineString"):
        wet.append(g.buffer(3.2 if p.get("class") == "river" else 2.2, cap_style=1))
    elif g.geom_type in ("Polygon", "MultiPolygon"):
        wet.append(g)
water = unary_union(wet).intersection(frame) if wet else Polygon()

# ---- buildings -------------------------------------------------------------------------------
SMALL = {"shed", "carport", "garage", "roof", "hut"}
units = []
for g, p in load("building"):
    if g.geom_type == "MultiPolygon":
        g = max(g.geoms, key=lambda q: q.area)
    if g.geom_type != "Polygon" or g.area < 6 or not g.intersects(frame):
        continue
    g = Polygon(g.exterior).simplify(0.25)
    units.append({"g": g, "cls": p.get("class") or "", "sub": p.get("subtype") or "", "h": p.get("height")})
footprint = unary_union([u["g"] for u in units]) if units else Polygon()


def rect(g):
    """The tightest rectangle round a shape: centre, long direction, half length, half width."""
    r = g.minimum_rotated_rectangle
    c = list(r.exterior.coords)[:4]
    e1 = (c[1][0] - c[0][0], c[1][1] - c[0][1])
    e2 = (c[2][0] - c[1][0], c[2][1] - c[1][1])
    l1, l2 = math.hypot(*e1), math.hypot(*e2)
    if l1 < l2:
        e1, e2, l1, l2 = e2, e1, l2, l1
    if l1 < 0.5 or l2 < 0.5:
        return None
    cx, cy = r.centroid.x, r.centroid.y
    return {"c": [round(cx, 2), round(cy, 2)], "u": [round(e1[0] / l1, 4), round(e1[1] / l1, 4)],
            "a": round(l1 / 2, 2), "b": round(l2 / 2, 2), "fill": g.area / max(1.0, r.area)}


# Houses that touch are one row under one roof, as terraces really are.
groups = unary_union([u["g"].buffer(0.2, join_style=2) for u in units])
groups = list(groups.geoms) if hasattr(groups, "geoms") else [groups]
walls, roofs, flats = [], [], []
for gi, grp in enumerate(groups):
    if grp.is_empty:
        continue
    pg = prep(grp)
    mine = [u for u in units if pg.contains(u["g"].representative_point())]
    if not mine:
        continue
    known = sorted(u["h"] for u in mine if u["h"])
    small = all(u["cls"] in SMALL for u in mine)
    big = any(u["sub"] in ("commercial", "industrial", "education", "civic") for u in mine)
    total = known[len(known) // 2] if known else (2.6 if small else 9.5 if big else 6.4 + rnd.random() * 1.6)
    tone = rnd.random()
    r = rect(grp.buffer(-0.2, join_style=2)) if not big else None
    row = r is not None and r["fill"] > 0.72 and r["b"] < 9
    if row:
        rise = min(4.2, max(1.2, r["b"] * 0.62))
        eave = max(2.2, total - rise * 0.55)
    for ui, u in enumerate(mine):
        ur = None if row or big else rect(u["g"])
        own = ur is not None and ur["fill"] > 0.7 and ur["b"] < 9
        h = eave if row else total
        gid = gi * 64 + ui % 64
        if row:
            # Each house in a row keeps its own stretch of the roof, a little higher or lower
            # than its neighbours, so a terrace reads as houses and not as one long barn.
            ss = [(x - r["c"][0]) * r["u"][0] + (y - r["c"][1]) * r["u"][1] for x, y in u["g"].exterior.coords]
            s0, s1 = max(-r["a"], min(ss)), min(r["a"], max(ss))
            if s1 - s0 > 1:
                mid = (s0 + s1) / 2
                h = eave + (rnd.random() - 0.5) * 1.1
                ut = tone if rnd.random() < 0.8 else rnd.random()
                roofs.append({"c": [round(r["c"][0] + r["u"][0] * mid, 2), round(r["c"][1] + r["u"][1] * mid, 2)], "u": r["u"],
                              "a": round((s1 - s0) / 2, 2), "b": r["b"], "h": round(h, 2), "r": round(rise * (0.9 + rnd.random() * 0.25), 2),
                              "t": round(ut, 3), "g": gid, "row": 1})
        if own:
            rise = min(4.2, max(1.0, ur["b"] * 0.62))
            h = max(2.2, total - rise * 0.55)
            roofs.append({**{k: ur[k] for k in "cuab"}, "h": round(h, 2), "r": round(rise, 2), "t": round(tone, 3), "g": gid})
        ring = [[round(x, 2), round(y, 2)] for x, y in u["g"].exterior.coords]
        walls.append({"p": ring, "h": round(h, 2), "t": round((tone + rnd.random() * 0.25) % 1, 3), "s": 1 if small else 0, "g": gid})
        if not row and not own:
            flats.append({"p": ring, "h": round(h, 2), "t": round(tone, 3), "g": gi})

# ---- green -----------------------------------------------------------------------------------
woods, leafy, lawns = [], [], []
for g, p in load("land"):
    if p.get("subtype") in ("forest", "shrub") and g.geom_type in ("Polygon", "MultiPolygon"):
        woods.append(g)
# Land cover comes from satellite pictures at ten metres a dot: too coarse to be a wood's edge,
# but a fair sign of where the gardens are full of trees.
for g, p in load("land_cover"):
    if p.get("subtype") in ("forest", "shrub", "mangrove") and g.geom_type in ("Polygon", "MultiPolygon"):
        leafy.append(g)
for g, p in load("land_use"):
    if g.geom_type not in ("Polygon", "MultiPolygon"):
        continue
    if p.get("class") in ("pitch", "playground", "dog_park", "grass", "park", "golf_course", "garden", "cemetery"):
        lawns.append((g, "pitch" if p.get("class") == "pitch" else "play" if p.get("class") == "playground" else "lawn"))
hard = unary_union([road_all.buffer(2.0), footprint.buffer(3.2), water.buffer(0.8), *[g for g, k in lawns if k != "lawn"]])
wood = unary_union(woods).intersection(frame).difference(hard) if woods else Polygon()
wood = wood.buffer(-1).buffer(1)
pitch = [(g.intersection(frame), k) for g, k in lawns]

# ---- trees -----------------------------------------------------------------------------------
trees = []
canopy = None
if AERIAL:
    from PIL import Image, ImageFilter
    pic = Image.open(AERIAL).convert("RGB").filter(ImageFilter.GaussianBlur(2))
    PW, PH = pic.size
    px = pic.load()

    def canopy(x, y):
        """Is the picture tree-coloured here? Dark and clearly greener than it is red or blue."""
        i, j = int((x + HALF) / (2 * HALF) * PW), int((HALF - y) / (2 * HALF) * PH)
        if not (0 <= i < PW and 0 <= j < PH):
            return False
        r_, g_, b_ = px[i, j]
        return 2 * g_ - r_ - b_ > 22 and 0.3 * r_ + 0.59 * g_ + 0.11 * b_ < 112
pw, ph = prep(wood), prep(unary_union([hard, trails.buffer(0.6), *pools]))
pl = prep(unary_union(leafy).intersection(frame)) if leafy else None
step = 6.5
n = int(2 * HALF / step)
for i in range(n):
    for j in range(n):
        x = -HALF + (i + 0.5 + (rnd.random() - 0.5) * 0.9) * step
        y = -HALF + (j + 0.5 + (rnd.random() - 0.5) * 0.9) * step
        pt = Point(x, y)
        if canopy is not None:
            if canopy(x, y) and rnd.random() < 0.9 and not ph.contains(pt):
                deep = pw.contains(pt)
                trees.append([round(x, 1), round(y, 1), round((5.5 if deep else 4.5) + rnd.random() * 4.5, 1), 0 if deep else 1])
        elif pw.contains(pt):
            if rnd.random() < 0.86 and not ph.contains(pt):
                trees.append([round(x, 1), round(y, 1), round(5.5 + rnd.random() * 4.5, 1), 0])
        elif rnd.random() < (0.2 if pl is not None and pl.contains(pt) else 0.06) and not ph.contains(pt):
            # A garden or verge tree: smaller, and never on a road, a roof or a pitch.
            trees.append([round(x, 1), round(y, 1), round(4.0 + rnd.random() * 3.5, 1), 1])

scene = {
    "half": HALF,
    "walls": walls, "roofs": roofs, "flats": flats,
    "roads": {"main": polys(road_main), "road": polys(road_minor), "trail": polys(trails)},
    "lines": lines,
    "water": polys(water), "pools": [p for g in pools for p in polys(g.intersection(frame))],
    "wood": polys(wood),
    "lawns": [{"k": k, "p": p} for g, k in pitch for p in polys(g)],
    "trees": trees,
}
json.dump(scene, open(out, "w"), separators=(",", ":"))
print(f"{out}: {len(walls)} houses in {len(roofs)} roofs and {len(flats)} flat tops, {len(lines)} road lines, {len(trees)} trees, "
      f"{len(scene['water'])} waters, {len(scene['wood'])} woods, {len(scene['lawns'])} lawns")
