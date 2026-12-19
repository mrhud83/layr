"""Fetch open map data (Overture Maps, which carries OpenStreetMap) for a square round a point.

    python3 tools/fetch.py <folder to write> <lng> <lat> [half-size in degrees, default 0.005]

Writes one .geojson per kind of thing. Nothing about the place is sent anywhere: the files are
public, and only the parts that cover the square are read. Needs: pip install pyarrow shapely
"""
import os, sys, time, json
import pyarrow.dataset as ds, pyarrow.compute as pc, pyarrow.fs as pafs
from shapely import wkb
from shapely.geometry import mapping, box

OUT, LNG, LAT = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
D = float(sys.argv[4]) if len(sys.argv) > 4 else 0.005
W, S, E, N = LNG - D * 1.3, LAT - D, LNG + D * 1.3, LAT + D
REL = os.environ.get("OVERTURE_RELEASE", "2026-12-16.0")
KINDS = ["buildings:building:height,num_floors,subtype,class", "base:water:subtype,class", "base:land:subtype,class",
         "base:land_use:subtype,class", "base:land_cover:subtype", "transportation:segment:subtype,class"]
os.makedirs(OUT, exist_ok=True)
proxy = os.environ.get("HTTPS_PROXY")
fs = pafs.S3FileSystem(anonymous=True, region="us-west-2", **({"proxy_options": proxy} if proxy else {}))
def get(theme, typ, cols):
    t = time.time()
    d = ds.dataset(f"overturemaps-us-west-2/release/{REL}/theme={theme}/type={typ}/", filesystem=fs, format="parquet")
    f = (pc.field("bbox","xmin") < E) & (pc.field("bbox","xmax") > W) & (pc.field("bbox","ymin") < N) & (pc.field("bbox","ymax") > S)
    have = [c for c in cols if c in d.schema.names]
    tb = d.to_table(filter=f, columns=["geometry"] + have)
    clip = box(W,S,E,N)
    feats = []
    for row in tb.to_pylist():
        g = wkb.loads(row.pop("geometry"))
        if not g.intersects(clip): continue
        props = {k: v for k, v in row.items() if v is not None}
        if "names" in props: props["name"] = (props.pop("names") or {}).get("primary")
        feats.append({"type": "Feature", "geometry": mapping(g), "properties": props})
    json.dump({"type": "FeatureCollection", "features": feats}, open(f"{OUT}/{typ}.geojson", "w"), default=str)
    print(typ, len(feats), "features", round(time.time() - t), "s", flush=True)
for theme, typ, cols in [x.split(":") for x in KINDS]:
    get(theme, typ, cols.split(","))
