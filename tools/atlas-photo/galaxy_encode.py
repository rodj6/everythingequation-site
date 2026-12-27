"""Turn the rendered galaxy (linear EXR) into two web pictures.

Each channel is stored as (c / (c + K)) ** 0.5, which keeps detail in the faint
arms and room for the bright bulge. src/atlas/engine/cosmos.ts undoes it.
Run inside Blender: blender -b -P galaxy_encode.py -- galaxy.exr outfolder
"""
import bpy, sys, numpy as np
src, out = sys.argv[sys.argv.index("--") + 1:][:2]
K = 0.35
im = bpy.data.images.load(src); w, h = im.size
a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); a = np.maximum(a.reshape(h, w, 4)[..., :3], 0)
def resize(x, n):
    # Area average through a cumulative sum, so fine stars keep their light.
    c = np.pad(x.cumsum(0).cumsum(1), ((1, 0), (1, 0), (0, 0))).astype(np.float64)
    e = np.linspace(0, x.shape[0], n + 1); i = np.floor(e).astype(int).clip(0, x.shape[0] - 1); f = (e - i)[:, None, None]
    c = c[i] * (1 - f) + c[i + 1] * f; f = (e - i)[None, :, None]; c = c[:, i] * (1 - f) + c[:, i + 1] * f
    return ((c[1:, 1:] - c[:-1, 1:] - c[1:, :-1] + c[:-1, :-1]) / (x.shape[0] / n) ** 2).astype(np.float32)
s = bpy.context.scene; s.render.image_settings.file_format = "PNG"; s.render.image_settings.color_mode = "RGB"; s.view_settings.view_transform = "Raw"
for n, name in ((2048, "galaxy"), (1024, "galaxy-s")):
    x = resize(a.astype(np.float64), n); x = np.sqrt(np.maximum(x, 0) / (np.maximum(x, 0) + K))
    # Fade to nothing at the edge of the square.
    g = np.linspace(-1.5, 1.5, n); r = np.hypot(*np.meshgrid(g, g)); x *= (1 - np.clip((r - 1.2) / 0.28, 0, 1) ** 2)[..., None]
    p = np.ones((n, n, 4), np.float32); p[..., :3] = x
    o = bpy.data.images.new(name, n, n, float_buffer=True); o.colorspace_settings.name = "Non-Color"; o.pixels.foreach_set(p.ravel()); o.save_render(f"{out}/{name}.png", scene=s)
