"""Photograph the instrument with Cycles. Run inside Blender:

  blender -b --factory-startup -P render.py -- <model folder> <galaxy.exr> <out folder> <width> <samples> name[:pose:view[:l,b,w,h]] ...

Only the solid instrument is photographed, on a clear ground: the sky, the beam,
the field and the marks stay live on the page. Pictures already made are skipped.
Runs at idle priority so the computer stays usable.
"""
import bpy, sys, json, math, os, time, random, numpy as np
from mathutils import Matrix, Vector
if os.name == "nt":
    import ctypes; ctypes.windll.kernel32.SetPriorityClass(ctypes.c_void_p(-1), 0x40)
H, GAL, OUT, RX, SPP = sys.argv[sys.argv.index("--") + 1:][:5]; JOBS = sys.argv[sys.argv.index("--") + 6:]; RX = int(RX); SPP = int(SPP)
M = json.load(open(H + "/meta.json")); AX = 2.08
def V(x, y, z): return Vector((x, -z, y))
def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree; n.nodes.clear(); return m, n, n.nodes.new("ShaderNodeOutputMaterial")
def nd(n, t, inp=None, **k):
    x = n.nodes.new("ShaderNode" + t)
    for p, v in k.items(): setattr(x, p, v)
    for p, v in (inp or {}).items():
        if isinstance(v, bpy.types.NodeSocket): n.links.new(v, x.inputs[p])
        else: x.inputs[p].default_value = v
    return x
def ma(n, op, x, y=0.0): return nd(n, "Math", {0: x, 1: y}, operation=op).outputs[0]
def ramp(n, f, lo, hi): return nd(n, "MapRange", {"Value": f, "From Min": .3, "From Max": .7, "To Min": lo, "To Max": hi}).outputs[0]
def metal(name, base, metallic, r0, r1, turned=False, brush=None, bump=.02, aniso=0, spec=.5, var=.25):
    m, n, o = mat(name); ob = nd(n, "TexCoord").outputs["Object"]
    smudge = nd(n, "TexNoise", {"Vector": ob, "Scale": 5.0, "Detail": 6.0, "Roughness": .62}).outputs[0]
    fine = nd(n, "TexNoise", {"Vector": ob, "Scale": 420.0, "Detail": 2.0}).outputs[0]
    rough = ramp(n, smudge, r0, r1); h = ma(n, "MULTIPLY", fine, .15 if turned else .35)
    if turned:
        s = nd(n, "SeparateXYZ", {0: ob}); rad = ma(n, "SQRT", ma(n, "ADD", ma(n, "MULTIPLY", s.outputs[1], s.outputs[1]), ma(n, "MULTIPLY", s.outputs[2], s.outputs[2])))
        g = nd(n, "TexNoise", {"Vector": nd(n, "CombineXYZ", {0: s.outputs[0], 1: rad, 2: 0.0}).outputs[0], "Scale": 260.0, "Detail": 3.0, "Roughness": .7}).outputs[0]
        h = ma(n, "ADD", h, g); rough = ma(n, "ADD", rough, ramp(n, g, -.05, .05))
    if brush:
        g = nd(n, "TexNoise", {"Vector": nd(n, "Mapping", {"Vector": ob, "Scale": brush}).outputs[0], "Scale": 60.0, "Detail": 4.0, "Roughness": .7}).outputs[0]
        h = ma(n, "ADD", h, g); rough = ma(n, "ADD", rough, ramp(n, g, -.06, .06))
    b = nd(n, "Bump", {"Height": h, "Strength": min(1, bump * 10), "Distance": .0012}).outputs[0]
    col = nd(n, "Mix", {"Factor": ramp(n, smudge, 0, 1), 6: (*[c * (1 - var) for c in base], 1), 7: (*[min(1, c * (1 + var)) for c in base], 1)}, data_type="RGBA").outputs[2]
    p = nd(n, "BsdfPrincipled", {"Base Color": col, "Metallic": metallic, "Roughness": rough, "Normal": b, "Anisotropic": aniso, "Specular IOR Level": spec})
    if turned and aniso: n.links.new(nd(n, "Tangent", direction_type="RADIAL", axis="X").outputs[0], p.inputs["Tangent"])
    n.links.new(p.outputs[0], o.inputs[0]); return m
def glass(name, ior, tint, film, coat):
    m, n, o = mat(name); p = nd(n, "BsdfPrincipled", {"Base Color": (*tint, 1), "Roughness": 0.0, "IOR": ior, "Transmission Weight": 1.0, "Thin Film Thickness": film, "Thin Film IOR": 1.38, "Coat Weight": coat, "Coat IOR": 1.5, "Coat Roughness": .01})
    t = nd(n, "BsdfTransparent", {0: (.93, .95, .94, 1)}); n.links.new(nd(n, "MixShader", {0: nd(n, "LightPath").outputs["Is Shadow Ray"], 1: p.outputs[0], 2: t.outputs[0]}).outputs[0], o.inputs[0]); return m
def pane(name, tint, body, rough, solid, edge=1.0):
    """A thin sheet: mostly clear (or solid by `solid`), with a true reflection that grows toward grazing angles."""
    m, n, o = mat(name); d = nd(n, "BsdfPrincipled", {"Base Color": (*body, 1), "Roughness": .5, "Specular IOR Level": 0.0})
    base = nd(n, "MixShader", {0: solid, 1: nd(n, "BsdfTransparent", {0: (*tint, 1)}).outputs[0], 2: d.outputs[0]}).outputs[0]
    f = ma(n, "MULTIPLY", nd(n, "Fresnel", {"IOR": 1.5}).outputs[0], edge)
    n.links.new(nd(n, "MixShader", {0: f, 1: base, 2: nd(n, "BsdfAnisotropic", {"Color": (.9, .97, 1, 1), "Roughness": rough}).outputs[0]}).outputs[0], o.inputs[0]); return m
def emit(name, col, s):
    m, n, o = mat(name); n.links.new(nd(n, "Emission", {0: (*col, 1), 1: s}).outputs[0], o.inputs[0]); return m
def img(f): i = bpy.data.images.load(f, check_existing=True); i.colorspace_settings.name = "Linear Rec.709"; return i

def materials():
    BLK = (.013, .0135, .0155); BR = (.72, .50, .235)
    K = {"anodised": metal("anod", BLK, 0, .27, .40, brush=(.04, 1, 1), spec=.75, bump=.012), "anodisedT": metal("anodT", BLK, 0, .24, .36, turned=True, aniso=.5, spec=.85),
         "anodisedSatin": metal("satin", (.03, .031, .034), 0, .34, .48, turned=True, aniso=.3, spec=.7), "brass": metal("brass", BR, 1, .17, .30, turned=True, aniso=.45, bump=.012, var=.12),
         "brassFlat": metal("brassF", BR, 1, .17, .30, brush=(.05, 1, 1), bump=.012, var=.12), "knurl": metal("knurl", BR, 1, .20, .34, bump=.006, var=.18),
         "steel": metal("steel", (.56, .57, .58), 1, .16, .28, turned=True, aniso=.3, bump=.01, var=.08), "rod": metal("rod", (.42, .43, .45), 1, .14, .24, bump=.004, var=.06),
         "blackPaint": metal("paint", (.008, .008, .009), 0, .3, .5, spec=.4), "rubber": metal("rub", (.012, .012, .012), 0, .7, .8),
         "glass": glass("glass", 1.62, (.99, 1, .99), 105, 0), "glassBlock": glass("block", 1.09, (.97, 1, .99), 0, 1), "leaf": pane("leaf", (.95, .98, .975), (.3, .45, .54), .03, .035, 1.0),
         "slate": pane("slate", (.5, .56, .6), (.0045, .006, .0085), .2, .86, .16), "frosted": pane("frosted", (.8, .85, .87), (.42, .5, .52), .4, .55)}
    m, n, o = mat("blade"); co = nd(n, "TexCoord").outputs["Object"]; q = nd(n, "SeparateXYZ", {0: co}); bx = ma(n, "ADD", q.outputs[0], .68); rr = ma(n, "SQRT", ma(n, "ADD", ma(n, "MULTIPLY", bx, bx), ma(n, "MULTIPLY", q.outputs[2], q.outputs[2])))
    an = ma(n, "ARCTAN2", q.outputs[2], bx); rnd = nd(n, "ObjectInfo").outputs["Random"]
    g = nd(n, "TexNoise", {"Vector": nd(n, "CombineXYZ", {0: rr, 1: ma(n, "MULTIPLY", an, .012), 2: rnd}).outputs[0], "Scale": 240.0, "Detail": 4.0, "Roughness": .65}).outputs[0]
    c = nd(n, "Mix", {"Factor": ma(n, "ADD", ma(n, "MULTIPLY", g, .35), ma(n, "MULTIPLY", rnd, .65)), 6: (.075, .085, .115, 1), 7: (.33, .34, .37, 1)}, data_type="RGBA").outputs[2]
    tg = nd(n, "VectorTransform", {0: nd(n, "CombineXYZ", {0: ma(n, "MULTIPLY", q.outputs[2], -1.0), 1: 0.0, 2: bx}).outputs[0]}, vector_type="VECTOR", convert_from="OBJECT", convert_to="WORLD").outputs[0]
    sm = nd(n, "TexNoise", {"Vector": co, "Scale": 3.5, "Detail": 3.0}).outputs[0]
    p = nd(n, "BsdfPrincipled", {"Base Color": c, "Metallic": 1.0, "Roughness": ma(n, "ADD", ramp(n, sm, .26, .36), ramp(n, g, -.05, .05)), "Anisotropic": .55, "Tangent": tg, "Normal": nd(n, "Bump", {"Height": g, "Strength": .10, "Distance": .001}).outputs[0]})
    n.links.new(p.outputs[0], o.inputs[0]); K["blade"] = m
    m, n, o = mat("stone"); co = nd(n, "TexCoord").outputs["Object"]; f = nd(n, "TexNoise", {"Vector": co, "Scale": 2.2, "Detail": 8.0, "Roughness": .65}).outputs[0]; vo = nd(n, "TexNoise", {"Vector": co, "Scale": 55.0, "Detail": 5.0, "Roughness": .75}).outputs[0]
    fl = nd(n, "MapRange", {"Value": vo, "From Min": .6, "From Max": .75, "To Min": 0.0, "To Max": 1.0}).outputs[0]
    c = nd(n, "Mix", {"Factor": fl, 6: (.006, .0062, .007, 1), 7: (.05, .052, .06, 1)}, data_type="RGBA").outputs[2]
    p = nd(n, "BsdfPrincipled", {"Base Color": c, "Roughness": ramp(n, f, .155, .20), "Specular IOR Level": .55, "Normal": nd(n, "Bump", {"Height": f, "Strength": .012, "Distance": .01}).outputs[0]}); n.links.new(p.outputs[0], o.inputs[0]); K["table"] = m
    # The plate: finely ground glass, dark enough to carry marks, clear enough to let the galaxy through.
    m, n, o = mat("plate"); fr = nd(n, "TexNoise", {"Vector": nd(n, "TexCoord").outputs["Object"], "Scale": 330.0, "Detail": 2.0}).outputs[0]
    p = nd(n, "BsdfPrincipled", {"Base Color": (.012, .013, .015, 1), "Roughness": .32, "Specular IOR Level": .45, "Normal": nd(n, "Bump", {"Height": fr, "Strength": .2, "Distance": .002}).outputs[0]})
    n.links.new(nd(n, "MixShader", {0: .62, 1: nd(n, "BsdfTransparent", {0: (.8, .85, .95, 1)}).outputs[0], 2: p.outputs[0]}).outputs[0], o.inputs[0]); K["plate"] = m
    return K

def knurl(sc, K, c, ax, R, L, pitch, depth, name, taper):
    """Real cut diamonds in place of the live picture's texture."""
    nt = max(12, round(2 * math.pi * R / pitch)); na = max(14, round(L / pitch * 9)); nc = nt * 8 if nt < 120 else nt * 7
    T, U = np.meshgrid(np.linspace(0, 2 * math.pi, nc, endpoint=False), np.linspace(0, 1, na)); p = T * nt / (2 * math.pi); q = U * L / pitch
    tri = lambda x: np.abs((x % 1) * 2 - 1); h = np.minimum(np.minimum(tri(p + q), tri(p - q)), .62) / .62
    e = np.minimum(U, 1 - U) * L; h *= np.clip((e - taper * .6) / (taper * .6), 0, 1); r = R - depth * (1 - h) - np.clip(taper - e, 0, None) * .8
    oth = [i for i in range(3) if i != ax]; P = np.zeros((na * nc, 3)); P[:, ax] = ((U - .5) * L).ravel(); P[:, oth[0]] = (r * np.cos(T)).ravel(); P[:, oth[1]] = (r * np.sin(T)).ravel(); P += c
    i, j = np.meshgrid(np.arange(na - 1), np.arange(nc), indexing="ij"); j2 = (j + 1) % nc; F = np.stack([i * nc + j, i * nc + j2, (i + 1) * nc + j2, (i + 1) * nc + j], -1).reshape(-1, 4)
    me = bpy.data.meshes.new(name); me.from_pydata(P.tolist(), [], F.tolist()); me.update(); ob = bpy.data.objects.new(name, me); sc.collection.objects.link(ob); me.materials.append(K["knurl"])

def load(pose):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; bpy.ops.import_scene.gltf(filepath=f"{H}/{pose}.glb"); K = materials(); kill = []
    for ob in list(sc.objects):
        if ob.type != "MESH": continue
        ms = ob.data.materials[0] if ob.data.materials else None; k = ms.name.split(".")[0] if ms else "other"
        lb = np.array([list(c) for c in ob.bound_box]); d = lb.max(0) - lb.min(0); cen = (lb.max(0) + lb.min(0)) / 2
        turned = abs(d[1] - d[2]) < .01 * max(d[1], 1e-6) and abs(cen[1]) + abs(cen[2]) < 1e-3 and len(ob.data.vertices) > 400
        if k == "brassKnurled":
            co = np.empty(len(ob.data.vertices) * 3, np.float32); ob.data.vertices.foreach_get("co", co); W = np.array(ob.matrix_world); wv = co.reshape(-1, 3) @ W[:3, :3].T + W[:3, 3]
            lo, hi = wv.min(0), wv.max(0); D = hi - lo; c = (lo + hi) / 2; ax = [i for i in range(3) if abs(D[(i + 1) % 3] - D[(i + 2) % 3]) < .02 * max(D)]
            if ax:
                ax = ax[0]; oth = [q for q in range(3) if q != ax]; R = float(np.hypot(wv[:, oth[0]] - c[oth[0]], wv[:, oth[1]] - c[oth[1]]).max()); big = R > .5
                knurl(sc, K, c, ax, R, D[ax], .026 if big else .0165, min(.0085 if big else .0055, D[ax] * .2), ob.name + "_k", min(.012 if big else .006, D[ax] * .25)); kill.append(ob); continue
            # A grip that faces the visitor at an angle: cut it in its own space instead.
            ob.data.materials[0] = K["brass"]; continue
        if k.startswith("engrave"):
            tex = [x for x in ms.node_tree.nodes if x.type == "TEX_IMAGE"][0].image; dark = k.endswith("dark"); m, n, o = mat("ink_" + k); tex.colorspace_settings.name = "Non-Color"
            ti = nd(n, "TexImage", {0: nd(n, "UVMap").outputs[0]}, image=tex, extension="CLIP"); wear = nd(n, "TexNoise", {"Vector": nd(n, "TexCoord").outputs["Object"], "Scale": 70.0, "Detail": 5.0}).outputs[0]
            fac = ma(n, "MULTIPLY", ti.outputs[0], ramp(n, wear, .88, 1.0)); p = nd(n, "BsdfPrincipled", {"Base Color": (.012, .009, .005, 1) if dark else (.90, .84, .70, 1), "Roughness": .55, "Emission Color": (1, .92, .76, 1), "Emission Strength": 0.0 if dark else .07})
            n.links.new(nd(n, "MixShader", {0: fac, 1: nd(n, "BsdfTransparent").outputs[0], 2: p.outputs[0]}).outputs[0], o.inputs[0]); ob.data.materials[0] = m; ob.visible_shadow = False; continue
        if k == "glass" and d.min() < 1e-4: k = "leaf"
        key = {"anodised": "anodisedT" if turned else "anodised", "brass": "brass" if turned else "brassFlat"}.get(k, k)
        if key in K: ob.data.materials[0] = K[key]
        else: print("no material for", k, ob.name)
        if k in ("leaf", "slate"): ob.visible_shadow = False
        if k in ("anodised", "anodisedSatin", "brass", "steel", "blackPaint", "rod"):
            try: ob.data.set_sharp_from_angle(angle=math.radians(32))
            except Exception: pass
    random.seed(3)
    for ob in sc.objects:
        if ob.type == "MESH" and ob.data.materials and ob.data.materials[0] == K["blade"]:
            b = ob.modifiers.new("b", "BEVEL"); b.width = .0014; b.segments = 2; b.limit_method = "ANGLE"
            ob.matrix_world = ob.matrix_world @ Matrix.Rotation(math.radians(random.uniform(-.7, .7)), 4, "X") @ Matrix.Rotation(math.radians(random.uniform(-.5, .5)), 4, "Z")
    for ob in kill: bpy.data.objects.remove(ob)
    bpy.ops.mesh.primitive_circle_add(vertices=64, radius=.31, fill_type="NGON", location=(-3.55, 0, AX), rotation=(0, math.pi / 2, 0)); bpy.context.object.data.materials.append(emit("lampw", (1, .66, .34), 4))
    # The galaxy is seen only as a reflection in the metal and the stone.
    G = M["galaxy"]; D = 70.; c, u, v = [Vector(V(*G[k])) for k in "cuv"]; h = 1.5 * G["r"] * D
    me = bpy.data.meshes.new("gal"); me.from_pydata([tuple(c * D + u * (sx * h) + v * (sy * h)) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))], [], [(0, 1, 2, 3)]); uv = me.uv_layers.new(name="UVMap")
    for i, q in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))): uv.data[i].uv = q
    m, n, o = mat("gal"); t = nd(n, "TexImage", {0: nd(n, "UVMap").outputs[0]}, image=img(GAL)); n.links.new(nd(n, "AddShader", {0: nd(n, "BsdfTransparent").outputs[0], 1: nd(n, "Emission", {0: t.outputs[0], 1: 1.15}).outputs[0]}).outputs[0], o.inputs[0])
    me.materials.append(m); ob = bpy.data.objects.new("galaxy", me); sc.collection.objects.link(ob); ob.visible_camera = False; ob.visible_transmission = False; ob.visible_diffuse = False
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; bg = [x for x in w.node_tree.nodes if x.type == "BACKGROUND"][0]; bg.inputs[0].default_value = (.35, .45, .7, 1); bg.inputs[1].default_value = .0012
    def area(pos, tgt, sx, sy, e, col, spread=180, shape="RECTANGLE"):
        l = bpy.data.lights.new("L", "AREA"); l.shape = shape; l.size = sx; l.size_y = sy; l.energy = e; l.color = col; l.spread = math.radians(spread); ob = bpy.data.objects.new("L", l); sc.collection.objects.link(ob); p = V(*pos); ob.location = p; ob.rotation_euler = (V(*tgt) - p).to_track_quat("-Z", "Y").to_euler(); ob.visible_camera = False; ob.visible_transmission = False
        if spread == 180:
            l.use_nodes = True; n = l.node_tree; em = [z for z in n.nodes if z.type == "EMISSION"][0]; q = nd(n, "SeparateXYZ", {0: nd(n, "NewGeometry").outputs["Parametric"]})
            f = lambda z: nd(n, "MapRange", {"Value": ma(n, "ABSOLUTE", ma(n, "SUBTRACT", z, .5)), "From Min": .08, "From Max": .5, "To Min": 1.0, "To Max": 0.0}, interpolation_type="SMOOTHERSTEP").outputs[0]
            n.links.new(ma(n, "MULTIPLY", ma(n, "MULTIPLY", f(q.outputs[0]), f(q.outputs[1])), 2.6), em.inputs[1])
    area((-2.5, 8.0, 3.0), (0, 1.5, 0), 6.5, 2.8, 300, (1, .95, .88)); area((-8.5, 4.6, 3.2), (-.5, 2.1, 0), 3.4, 3.4, 150, (1, .95, .88)); area((-7.0, 3.6, -6.5), (-.5, 2.2, 0), 1.5, 4.0, 60, (.78, .88, 1))
    area((4.5, 5.0, -6.5), (0, 1.8, 0), 7, 1.0, 300, (.70, .83, 1)); area((-1.5, 2.4, 9.0), (0, 1.7, 0), 8, .8, 80, (1, .96, .9)); area((2.5, 2.3, -9.0), (0, .4, 0), 15, 1.8, 85, (.72, .83, 1)); area((9, 3.4, -1.0), (2, 1.8, 0), 2.2, 3.5, 90, (1, .78, .55))
    area((-1.95, AX, 0), (5, AX, 0), .66, .66, 6.5, (1, .84, .62), spread=9, shape="DISK")
    return sc

# Depth of field: the point in focus and the half-width of the lens, per view.
FOCUS = {"overview": ((-.62, 2.3, .3), .016), "source": ((-3.6, 2.3, .5), .011), "law": ((-2.4, 2.4, .5), .011), "aperture": ((-.62, 2.35, .18), .0095), "field": ((1.3, 2.1, .38), .0095), "readout": ((3.9, 2.1, .3), .014),
         "plate": ((3.95, 2.08, 0), .008), "plate-side": ((3.5, 2.08, 0), .006), "lab-source": ((-2.6, 2.1, .7), .006), "lab-law": ((-1.2, 2.1, .7), .006), "lab-routes": ((1.2, 2.1, .6), .006), "lab-cell": ((2.6, 2.1, .8), .006)}
last = None
for job in JOBS:
    name, pose, view, *b = job.split(":"); out = f"{OUT}/{name}.exr"
    if os.path.exists(out): continue
    if pose != last: sc = load(pose); last = pose
    E = M["views"][view]; R, U, F, P = [V(*E[k]) for k in ("right", "up", "forward", "position")]
    cd = bpy.data.cameras.new("cam"); cam = bpy.data.objects.new("cam", cd); sc.collection.objects.link(cam); sc.camera = cam
    m3 = Matrix((R, U, -F)).transposed(); cam.matrix_world = Matrix.Translation(P) @ m3.to_4x4(); tx, ty = E["photo"]
    cd.sensor_fit = "HORIZONTAL"; cd.angle_x = 2 * math.atan(tx); cd.clip_end = 300; f, lens = FOCUS[view]
    cd.dof.use_dof = True; cd.dof.focus_distance = (V(*f) - P).dot(F); cd.dof.aperture_fstop = cd.lens * 1e-3 / (2 * lens); cd.dof.aperture_blades = 11
    r = sc.render; r.engine = "CYCLES"; r.resolution_x = RX; r.resolution_y = round(RX * ty / tx); r.resolution_percentage = 100; r.film_transparent = True
    cy = sc.cycles; cy.device = "CPU"; cy.film_transparent_glass = True; cy.film_transparent_roughness = .1; cy.samples = SPP; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .025; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"
    cy.max_bounces = 12; cy.transmission_bounces = 10; cy.transparent_max_bounces = 32; cy.glossy_bounces = 5; cy.diffuse_bounces = 2; cy.sample_clamp_indirect = 6; cy.caustics_refractive = False; cy.caustics_reflective = False
    r.threads_mode = "FIXED"; r.threads = 7; r.use_persistent_data = True; r.use_border = bool(b)
    if b: x, y, w, h = [float(q) for q in b[0].split(",")]; r.use_crop_to_border = True; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x, x + w, y, y + h
    r.image_settings.file_format = "OPEN_EXR"; r.image_settings.color_mode = "RGBA"; r.image_settings.color_depth = "16"; r.filepath = out + ".part"; t = time.time(); r.use_file_extension = False
    bpy.ops.render.render(write_still=True); os.replace(out + ".part", out); print("PHOTO", name, round(time.time() - t), "s", flush=True)
