"""Cut the subjects out of Mayson's flat-background artwork.

Usage: python3 -I scripts/cutout_art.py .   (needs Pillow, numpy, scipy)
Writes transparent WebPs to <repo_dir>/public/art and prints overlay coordinates.
"""
import json
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

REPO = sys.argv[1]
SRC = os.path.join(REPO, "public/generated")
OUT = os.path.join(REPO, "public/art")
os.makedirs(OUT, exist_ok=True)


def load(name):
    return np.asarray(Image.open(os.path.join(SRC, f"art-{name}.png")).convert("RGB")).astype(np.float32)


def border_bg(blur):
    edge = np.concatenate([blur[:4].reshape(-1, 3), blur[-4:].reshape(-1, 3),
                           blur[:, :4].reshape(-1, 3), blur[:, -4:].reshape(-1, 3)])
    return np.median(edge, axis=0)


def cut(rgb, thresh, extra_seeds=(), min_hole=4000, erode=1):
    """Return RGBA float array with the background removed.

    Background = pixels close to the border colour that are connected to the
    border, plus any enclosed background-coloured region larger than min_hole
    (e.g. the hole of the wreath), plus regions containing extra_seeds.
    """
    blur = ndi.gaussian_filter(rgb, sigma=(2, 2, 0))
    bg = border_bg(blur)
    dist = np.linalg.norm(blur - bg, axis=2)
    near = dist < thresh
    labels, n = ndi.label(near)
    remove = np.zeros_like(near)
    border_labels = set(np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]])))
    sizes = ndi.sum(np.ones_like(labels), labels, index=np.arange(1, n + 1))
    for lab in range(1, n + 1):
        if lab in border_labels or sizes[lab - 1] >= min_hole:
            remove |= labels == lab
    for (x, y) in extra_seeds:
        lab = labels[y, x]
        if lab:
            remove |= labels == lab
    remove[0, :] = remove[-1, :] = True
    # shrink the subject by one pixel to drop the fringe, then feather
    remove = ndi.binary_dilation(remove, iterations=erode)
    alpha = 1.0 - remove.astype(np.float32)
    alpha = ndi.gaussian_filter(alpha, sigma=0.7)
    alpha = np.clip((alpha - 0.08) / 0.84, 0, 1)
    # decontaminate edge colours from the background
    a = np.maximum(alpha[..., None], 1e-3)
    col = np.where(alpha[..., None] > 0.02, (rgb - (1 - a) * bg) / a, rgb)
    col = np.clip(col, 0, 255)
    return np.dstack([col, alpha * 255]), bg


def drop_small(rgba, min_area):
    a = rgba[..., 3] > 30
    labels, n = ndi.label(a)
    sizes = ndi.sum(np.ones_like(labels), labels, index=np.arange(1, n + 1))
    keep = np.zeros_like(a)
    for lab in range(1, n + 1):
        if sizes[lab - 1] >= min_area:
            keep |= labels == lab
    keep = ndi.binary_dilation(keep, iterations=2)
    rgba = rgba.copy()
    rgba[..., 3] *= keep
    return rgba


def ball_geom(t):
    solid = t[..., 3] > 200
    ys_s, xs_s = np.where(solid)
    bottom = ys_s.max()
    cx = xs_s[ys_s >= bottom - 2].mean()
    R = min(xs_s.max() - cx, cx - xs_s.min())
    return cx, bottom - R, R


def trim(rgba, pad=6):
    ys, xs = np.where(rgba[..., 3] > 8)
    y0, y1 = max(ys.min() - pad, 0), min(ys.max() + pad + 1, rgba.shape[0])
    x0, x1 = max(xs.min() - pad, 0), min(xs.max() + pad + 1, rgba.shape[1])
    return rgba[y0:y1, x0:x1], (x0, y0)


def save(rgba, name, quality=92):
    img = Image.fromarray(rgba.astype(np.uint8), "RGBA")
    img.save(os.path.join(OUT, f"{name}.webp"), "WEBP", quality=quality, method=6)
    return img.size


report = {}

# ---------------------------------------------------------------- tree
tree_rgb = load("tree")
tree, _ = cut(tree_rgb, thresh=8)
tree_t, (tx, ty) = trim(tree)
report["tree"] = {"size": save(tree_t, "tree")}
# ornaments: small non-green blobs on the tree
r, g, b = tree_rgb[..., 0], tree_rgb[..., 1], tree_rgb[..., 2]
orn = ((r > 150) | ((r > 120) & (g < 90))) & (tree[..., 3] > 200)
orn &= np.arange(tree_rgb.shape[0])[:, None] > 260  # skip the star
lab, n = ndi.label(orn)
lights = []
for sl in ndi.find_objects(lab):
    cy = (sl[0].start + sl[0].stop) / 2 - ty
    cx = (sl[1].start + sl[1].stop) / 2 - tx
    size = max(sl[0].stop - sl[0].start, sl[1].stop - sl[1].start)
    if 6 <= size <= 40:
        lights.append([round(cx / tree_t.shape[1] * 100, 2), round(cy / tree_t.shape[0] * 100, 2)])
star = (r > 150) & (g > 120) & (b < 120) & (np.arange(tree_rgb.shape[0])[:, None] < 260)
sy, sx = np.where(star)
report["tree"]["lights"] = lights
report["tree"]["star"] = [round((sx.mean() - tx) / tree_t.shape[1] * 100, 2), round((sy.mean() - ty) / tree_t.shape[0] * 100, 2)]

# ---------------------------------------------------------------- village
vil_rgb = load("village-street")
vil, _ = cut(vil_rgb, thresh=8)
# drop the cream plate under the houses so they stand straight in the page's snow
dark = (vil_rgb.sum(axis=2) < 150) & (vil[..., 3] > 200)
line_rows = [y for y in range(500, 800) if dark[y].sum() > 500]
baseline = max(line_rows)
line_cols = np.where(vil[baseline - 20, :, 3] > 200)[0]
rows_v = np.arange(vil.shape[0])[:, None]
cols_v = np.arange(vil.shape[1])[None, :]
vil[..., 3] *= ~(rows_v > baseline + 2)
vil[..., 3] *= ~((rows_v > baseline - 30) & ((cols_v < line_cols.min()) | (cols_v > line_cols.max())))
print("village baseline", baseline, line_cols.min(), line_cols.max(), file=sys.stderr)
vil_t, (vx, vy) = trim(vil)
report["village"] = {"size": save(vil_t, "village-street")}
r, g, b = vil_rgb[..., 0], vil_rgb[..., 1], vil_rgb[..., 2]
gold = (np.abs(r - 205) < 30) & (np.abs(g - 165) < 30) & (np.abs(b - 85) < 35)
lab, n = ndi.label(gold)
panes = []
for sl in ndi.find_objects(lab):
    h = sl[0].stop - sl[0].start
    w = sl[1].stop - sl[1].start
    if 5 <= w <= 40 and 5 <= h <= 60:
        panes.append([
            round((sl[1].start - vx) / vil_t.shape[1] * 100, 2),
            round((sl[0].start - vy) / vil_t.shape[0] * 100, 2),
            round(w / vil_t.shape[1] * 100, 2),
            round(h / vil_t.shape[0] * 100, 2),
        ])
report["village"]["panes"] = panes

# ---------------------------------------------------------------- night: sleigh + moon
night_rgb = load("night")
night, _ = cut(night_rgb, thresh=18)
sleigh = night.copy()
sleigh[:, :150, 3] = 0
sleigh[:, 1110:, 3] = 0
sleigh[:255, :, 3] = 0
sleigh[650:, :, 3] = 0
sleigh[:420, 700:, 3] = 0
sleigh = drop_small(sleigh, 1500)
sleigh_t, _ = trim(sleigh)
report["sleigh"] = {"size": save(sleigh_t, "sleigh")}
moon = night.copy()
mask = np.zeros(moon.shape[:2], bool)
mask[140:345, 820:1010] = True
moon[..., 3] *= mask
moon = drop_small(moon, 2000)
moon_t, _ = trim(moon)
report["moon"] = {"size": save(moon_t, "moon")}

# ---------------------------------------------------------------- wreath
wr_rgb = load("wreath")
wreath, _ = cut(wr_rgb, thresh=20, extra_seeds=[(512, 512)], erode=3)
wreath_t, _ = trim(wreath)
report["wreath"] = {"size": save(wreath_t, "wreath")}

# ---------------------------------------------------------------- baubles (one file each, string removed)
ba_rgb = load("baubles")
ba, _ = cut(ba_rgb, thresh=20)
alpha = ba[..., 3] > 60
core = ndi.binary_opening(alpha, iterations=5)
lab, n = ndi.label(core)
baubles = []
for i in range(1, n + 1):
    comp = lab == i
    if comp.sum() < 3000:
        continue
    ys, xs = np.where(comp)
    y0 = ys.min()
    keep = ndi.binary_dilation(comp, iterations=7) & alpha & (np.arange(ba.shape[0])[:, None] >= y0 - 2)
    keep = ndi.binary_dilation(keep, iterations=1)
    colsb = np.arange(ba.shape[1])[None, :]
    keep &= (colsb >= xs.min() - 3) & (colsb <= xs.max() + 3)
    piece = ba.copy()
    piece[..., 3] *= keep
    cx = int(xs.mean())
    piece = drop_small(piece, 1500)
    t, _ = trim(piece, pad=4)
    # keep only the ball circle and its cap (drops stray string slivers)
    cx, cy, R = ball_geom(t)
    yy, xx = np.mgrid[0:t.shape[0], 0:t.shape[1]]
    inside = (xx - cx) ** 2 + (yy - cy) ** 2 <= (R + 2) ** 2
    cap = (yy < cy - R * 0.75) & (np.abs(xx - cx) < R * 0.45)
    t[..., 3] *= inside | cap
    t, _ = trim(t, pad=4)
    mean_col = ba_rgb[comp & (np.arange(ba.shape[0])[:, None] > y0 + 60)].mean(axis=0)
    baubles.append((cx, t, mean_col))
baubles.sort(key=lambda x: x[0])
names = []
for cx, t, col in baubles:
    rr, gg, bb = col
    if gg > rr:  # the forest-green bauble would vanish on the green sky: make it blush pink
        name = "bauble-pink"
        px = t[..., :3]
        green = (px[..., 0] < 150) & (t[..., 3] > 0)
        # map luminance of the green to a blush pink ramp
        lum = (px[..., 1] - 50) / 40.0
        pink = np.stack([236 + 10 * lum, 150 + 22 * lum, 176 + 18 * lum], axis=-1)
        px[green] = np.clip(pink[green], 0, 255)
        t[..., :3] = px
        # the gold string crossed this ball's edge: refill the circle solid pink
        cxp, cyp, Rp = ball_geom(t)
        yy, xx = np.mgrid[0:t.shape[0], 0:t.shape[1]]
        d = np.sqrt((xx - cxp) ** 2 + (yy - cyp) ** 2)
        highlight = (t[..., 1] > 215) & (t[..., 3] > 250)
        capgold = (t[..., 0] > 170) & (t[..., 1] > 115) & (t[..., 2] < 125) & (yy < cyp - Rp * 0.6)
        body = (t[..., 3] > 250) & (d < Rp * 0.6) & ~highlight
        base = np.median(t[body][:, :3], axis=0)
        gap = (d <= Rp - 1) & ~highlight & ~capgold
        t[gap, :3] = base
        t[gap, 3] = 255
        edge = (d > Rp - 1) & (d <= Rp + 1) & ~capgold
        t[edge, :3] = base
        t[edge, 3] = np.clip((Rp + 1 - d[edge]) / 2, 0, 1) * 255
        t[(d > Rp + 1) & ~capgold & ~((yy < cyp - Rp * 0.75) & (np.abs(xx - cxp) < Rp * 0.45)), 3] = 0
    elif rr > 200 and gg < 120:
        name = "bauble-red"
    else:
        name = "bauble-gold"
    names.append(name)
    report[name] = {"size": save(t, name)}

# ---------------------------------------------------------------- gifts: three stacked boxes on a shared canvas
gi_rgb = load("gifts")
gifts, _ = cut(gi_rgb, thresh=24)
H = gifts.shape[0]
rows = np.arange(H)[:, None]
r, g, b = gi_rgb[..., 0], gi_rgb[..., 1], gi_rgb[..., 2]
green_px = (g > r) & (g > b - 10) & (r < 90)
bow_zone = (rows >= 555) & (rows < 640)
green_bow = ndi.binary_dilation(green_px & bow_zone, iterations=2) & bow_zone
widths = (gifts[..., 3] > 128).sum(axis=1)
jumps = [y for y in range(200, 900) if widths[y] - widths[y - 1] > 40]
cut_pink = [y for y in jumps if 300 < y < 500][0]
cut_green = [y for y in jumps if y > 600][0]
print("cuts", cut_pink, cut_green, file=sys.stderr)
cols = np.arange(gifts.shape[1])[None, :]
def xr(y):
    c = np.where(gifts[y, :, 3] > 128)[0]
    return (cols >= c.min() - 3) & (cols <= c.max() + 3)
pink = gifts.copy(); pink[..., 3] *= (rows < cut_pink) & xr(cut_pink - 30)
cream = gifts.copy(); cream[..., 3] *= (rows >= cut_pink) & (rows < cut_green) & xr(cut_green - 20)
greenbox = gifts.copy(); greenbox[..., 3] *= (rows >= cut_green) | green_bow
# the forest-green box would vanish on the green sky: lift it to emerald
gp = greenbox[..., :3]
isg = (gp[..., 1] > gp[..., 0] + 10) & (gp[..., 0] < 110)
lum = np.clip((gp[..., 1] - 40) / 40.0, 0, 1.4)
em = np.stack([24 + 12 * lum, 112 + 30 * lum, 78 + 20 * lum], axis=-1)
gp[isg] = em[isg]
greenbox[..., :3] = gp
# fill the bow hole in the cream box with the box colours underneath
hole = green_bow & (rows < cut_green)
cols = np.arange(gifts.shape[1])[None, :]
ribbon = (cols >= 498) & (cols <= 526)
fill = np.where(ribbon[..., None], np.array([205, 160, 66], np.float32), np.array([247, 242, 230], np.float32))
cream[..., :3] = np.where(hole[..., None], np.broadcast_to(fill, cream[..., :3].shape), cream[..., :3])
cream[..., 3] = np.where(hole, 255, cream[..., 3])
cream[..., 3] *= gifts[..., 3] > -1
# common crop so the three layers stay registered
ys, xs = np.where(gifts[..., 3] > 8)
y0, y1, x0, x1 = ys.min() - 4, ys.max() + 5, xs.min() - 4, xs.max() + 5
for nm, layer in [("gift-top", pink), ("gift-mid", cream), ("gift-base", greenbox)]:
    report[nm] = {"size": save(layer[y0:y1, x0:x1], nm)}
report["gifts_box"] = [int(x0), int(y0), int(x1), int(y1)]
report["gift_cuts"] = [round((cut_pink - y0) / (y1 - y0) * 100, 2), round((cut_green - y0) / (y1 - y0) * 100, 2)]

print(json.dumps(report, indent=1))
