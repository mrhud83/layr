# Cut a Poly Haven prop down for the corner: keep the objects whose names start with <keep>
# ("all" keeps every one), join them, stand the result on the origin, collapse-decimate to about
# <tris> triangles and write a geometry-only GLB (the pictures are packed separately as WebP).
#   python3 tools/real/blender-prop.py <in.gltf> <out.glb> <keep|all> <tris>
import sys, bpy, bmesh
src, out, keep, tris = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:5]
tris = int(tris)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
objs = [o for o in bpy.context.scene.objects if o.type == "MESH" and (keep == "all" or o.name.startswith(keep))]
for o in list(bpy.context.scene.objects):
    if o not in objs: bpy.data.objects.remove(o, do_unlink=True)
bpy.ops.object.select_all(action="DESELECT")
for o in objs: o.select_set(True)
bpy.context.view_layer.objects.active = objs[0]
bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
if len(objs) > 1: bpy.ops.object.join()
ob = bpy.context.view_layer.objects.active
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
me = ob.data
xs = [v.co.x for v in me.vertices]; ys = [v.co.y for v in me.vertices]; zs = [v.co.z for v in me.vertices]
cx, cy, z0 = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2, min(zs)
for v in me.vertices: v.co.x -= cx; v.co.y -= cy; v.co.z -= z0
n = sum(len(p.vertices) - 2 for p in me.polygons)
if n > tris:
    m = ob.modifiers.new("dec", "DECIMATE"); m.ratio = tris / n; m.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier="dec")
n2 = sum(len(p.vertices) - 2 for p in ob.data.polygons)
print("prop", out, n, "->", n2)
bpy.ops.export_scene.gltf(filepath=out, export_format="GLB", use_selection=False, export_image_format="NONE", export_materials="EXPORT", export_tangents=False, export_yup=True)
