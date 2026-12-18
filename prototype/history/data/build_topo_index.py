# Builds the per-degree index of USGS Historical Topographic Map Collection sheets from topomaps_all.csv.
# Usage: python3 -I build.py <topo.zip> <out dir>
import zipfile, csv, io, json, os, sys, math, re, collections
src, out = sys.argv[1], sys.argv[2]
z = zipfile.ZipFile(src)
rows = csv.DictReader(io.TextIOWrapper(z.open('topomaps_all.csv'), encoding='utf-8', errors='replace'))
quads = {}  # (folder, name, scale, n, w, s, e) -> {year: scan}
odd = 0
for r in rows:
    if r['Series'] != 'HTMC': continue
    try:
        year = int(r['Date On Map']); scale = int(r['Scale'])
        n, w, s, e = (float(r[k]) for k in ('N Lat', 'W Long', 'S Lat', 'E Long'))
    except ValueError: continue
    if not (1870 <= year <= 2010) or scale > 250000 or not (n > s and e > w) or (e - w) > 3: continue
    m = re.search(r'/HistoricalTopo/PDF/([A-Z]{2})/\d+/(([A-Z]{2})_(.+)_(\d+)_(\d{4})_(\d+)_geo)\.pdf$', r['Download Product S3'])
    if not m: odd += 1; continue
    folder, base, st, name, scan, y2, sc2 = m.groups()
    if int(y2) != year or int(sc2) != scale or st != folder: odd += 1; continue
    key = (folder, name, scale, n, w, s, e)
    eds = quads.setdefault(key, {})
    if year not in eds or int(scan) < eds[year]: eds[year] = int(scan)   # one sheet per year on the map
cells = collections.defaultdict(list)
for (folder, name, scale, n, w, s, e), eds in quads.items():
    rec = [folder, name, scale, round(n, 5), round(w, 5), round(s, 5), round(e, 5), [x for y in sorted(eds) for x in (y, eds[y])]]
    for la in range(math.floor(s + 1e-9), math.floor(n - 1e-9) + 1):
        for lo in range(math.floor(w + 1e-9), math.floor(e - 1e-9) + 1):
            cells[(la, lo)].append(rec)
os.makedirs(out, exist_ok=True)
total = 0
for (la, lo), recs in cells.items():
    recs.sort(key=lambda r: (r[2], r[1]))
    b = json.dumps(recs, separators=(',', ':'))
    total += len(b)
    open(os.path.join(out, f'{la}_{lo}.json'), 'w').write(b)
print('quads', len(quads), 'sheets', sum(len(v) for v in quads.values()), 'cells', len(cells), 'bytes', total, 'skipped', odd)
