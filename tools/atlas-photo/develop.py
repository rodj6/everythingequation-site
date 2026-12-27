"""Develop the photographs: bloom, a filmic curve and colour, kept as light on a clear ground (premultiplied).

  blender -b -P develop.py -- <in.exr> <out.png> [...pairs]
"""
import bpy, sys, numpy as np
a = sys.argv[sys.argv.index("--") + 1:]; s = bpy.context.scene
def gauss(c, sd):
    h, w = c.shape[:2]; p = int(min(3 * sd, h - 1, w - 1)); q = np.pad(c, ((p, p), (p, p), (0, 0)), mode="reflect"); H, W = q.shape[:2]
    g = np.exp(-2 * (np.pi * sd) ** 2 * (np.fft.rfftfreq(W)[None] ** 2 + np.fft.fftfreq(H)[:, None] ** 2))
    return np.stack([np.fft.irfft2(np.fft.rfft2(q[..., i]) * g, s=(H, W))[p:H - p, p:W - p] for i in range(3)], -1)
def save(px, path, view, look="None"):
    h, w = px.shape[:2]; o = bpy.data.images.new("o", w, h, alpha=True, float_buffer=True); o.colorspace_settings.name = "Linear Rec.709" if view == "AgX" else "Non-Color"; o.pixels.foreach_set(px.astype(np.float32).ravel())
    s.display_settings.display_device = "sRGB"; s.view_settings.view_transform = view
    for l in ([f"AgX - {look}", look] if look != "None" else ["None"]):
        try: s.view_settings.look = l; break
        except Exception: pass
    s.render.image_settings.file_format = "PNG"; s.render.image_settings.color_mode = "RGB"; s.render.image_settings.color_depth = "8"; o.save_render(path, scene=s); bpy.data.images.remove(o)
for src, out in zip(a[::2], a[1::2]):
    im = bpy.data.images.load(src); w, h = im.size; px = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(px); p = np.nan_to_num(px.reshape(h, w, 4)); bpy.data.images.remove(im)
    x = p[..., :3].astype(np.float64); k = 1.2; hi = np.minimum(x, 30.)
    x = x * .93 + (.55 * gauss(hi, 3 * k) + .28 * gauss(hi, 14 * k) + .17 * gauss(hi, 60 * k)) * .075
    x *= 1.45; Y = (x * [.2126, .7152, .0722]).sum(-1, keepdims=True); x = np.maximum(Y + (x - Y) * 1.16, 0)
    q = np.ones((h, w, 4)); q[..., :3] = x; save(q, out, "AgX", "Medium High Contrast")
    q[..., :3] = np.clip(p[..., 3:4], 0, 1); save(q, out.replace(".png", ".a.png"), "Raw"); print("ok", out)
