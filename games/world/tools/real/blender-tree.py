# Wood (trunk and branches) of a scanned tree, cut down for phones.
#   python3 blender-tree.py <tree.gltf> <out-dir> <name> <scale> <lod0-tris> <lod1-tris>
# Needs Blender as a Python module (pip install bpy). Writes <name>-wood0.glb and <name>-wood1.glb:
# the tree's trunk and branch meshes (leaves left out; they become cards, see bake-tree.mjs),
# scaled, decimated by edge collapse to about the given triangle counts, with their own
# bark pictures. Thin twigs vanish at the low counts; the leaf cards cover where they were.
import bpy, sys, os
import numpy as np
src, out, name, scale, t0, t1 = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), int(sys.argv[5]), int(sys.argv[6])
KEEP = [float(x) for x in (sys.argv[7] if len(sys.argv) > 7 else '0.25,0.8').split(',')]   # smallest twig kept per LOD, metres
os.makedirs(out, exist_ok=True)

def load():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=src)
    objs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    o.scale = [s * scale for s in o.scale]
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    # drop the leaves
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT')
    leaf = [i for i, m in enumerate(o.data.materials) if m and 'lea' in m.name.lower()]
    for p in o.data.polygons: p.select = p.material_index in leaf
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.delete(type='FACE'); bpy.ops.object.mode_set(mode='OBJECT')
    for i in sorted(leaf, reverse=True): o.data.materials.pop(index=i)
    # bases scanned with a lump of ground (rock plinths): keep them, they sink into the ground
    return o

def islands(me):
    # connected pieces by label propagation over edges (vectorised union-find)
    nv = len(me.vertices); e = np.zeros(len(me.edges) * 2, np.int64); me.edges.foreach_get('vertices', e); e = e.reshape(-1, 2)
    lab = np.arange(nv)
    while True:
        m = np.minimum(lab[e[:, 0]], lab[e[:, 1]])
        new = lab.copy(); np.minimum.at(new, e[:, 0], m); np.minimum.at(new, e[:, 1], m)
        new = new[new]
        if np.array_equal(new, lab): break
        lab = new
    return lab

def drop_twigs(o, keep):
    me = o.data; nv = len(me.vertices)
    co = np.zeros(nv * 3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    lab = islands(me)
    lo = np.full((nv, 3), 1e9); hi = np.full((nv, 3), -1e9)
    np.minimum.at(lo, lab, co); np.maximum.at(hi, lab, co)
    size = np.linalg.norm(hi - lo, axis=1)
    small = size[lab] < keep
    pv = np.zeros(sum(len(p.vertices) for p in me.polygons), np.int64); me.polygons.foreach_get('vertices', pv)
    ls = np.zeros(len(me.polygons), np.int64); me.polygons.foreach_get('loop_start', ls)
    sel = small[pv[ls]]
    me.polygons.foreach_set('select', sel)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_mode(type='FACE'); bpy.ops.mesh.delete(type='FACE'); bpy.ops.object.mode_set(mode='OBJECT')
    print('twigs under', keep, 'm removed:', int(sel.sum()), 'faces of', len(sel))

for lod, target in ((0, t0), (1, t1)):
    o = load()
    drop_twigs(o, KEEP[lod])
    o.data.calc_loop_triangles(); n = len(o.data.loop_triangles)
    if n > target:
        m = o.modifiers.new('dec', 'DECIMATE'); m.decimate_type = 'COLLAPSE'; m.ratio = max(0.002, target / n); m.use_collapse_triangulate = True
        bpy.ops.object.modifier_apply(modifier='dec')
    o.data.calc_loop_triangles(); print(name, 'lod', lod, n, '->', len(o.data.loop_triangles))
    bpy.ops.export_scene.gltf(filepath=os.path.join(out, f'{name}-wood{lod}.glb'), export_format='GLB', use_selection=False,
                              export_image_format='JPEG', export_jpeg_quality=88, export_texcoords=True, export_normals=True,
                              export_materials='EXPORT', export_yup=True, export_apply=True)
