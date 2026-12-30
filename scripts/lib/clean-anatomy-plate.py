# Paints the printed label words out of one Gray's Anatomy plate (see "Anatomy" in CLAUDE.md).
# Run by scripts/import-anatomy.mjs, by hand only:
#   python3 -I scripts/lib/clean-anatomy-plate.py <original.png> data/anatomy/labels.json <plate id> <out.webp>
# data/anatomy/labels.json lists, per plate, every box that held printed words: [x, y, w, h,
# words, mode], in the original's pixels. Modes:
#   "ink" (default, or a number = its darkness threshold): dark blobs that sit wholly inside the
#     box (the letters) are removed; a stroke that runs out of the box (a suture, a bone edge, a
#     leader line) is part of the drawing and stays.
#   "light": the same for light letters on a dark ground.
#   "all": every pixel darker than the surroundings in the box; "dark": every near-black pixel
#     (b[6] = threshold); "flat": the whole box.
#   "patch": the box is replaced by the nearby piece of the drawing whose edge matches best.
# Removed pixels are filled from their neighbours, then given the grain of the surroundings.
# Pillow only (no numpy), deterministic: the same input always gives the same output.
import sys, json, random
from PIL import Image

def lum(p): return 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2]

def patch(im, px, b, boxes, pad=2, R=48):
    # copy a same-size piece of the drawing from nearby, the one whose edge best matches the
    # edge of the box, so the hole gets real engraving texture
    W, H = im.size
    x, y, w, h = b[:4]
    x0, y0, x1, y1 = max(0, x - pad), max(0, y - pad), min(W, x + w + pad), min(H, y + h + pad)
    ring = [(xx, yy) for xx in range(x0 - 2, x1 + 2) for yy in range(y0 - 2, y1 + 2)
            if not (x0 <= xx < x1 and y0 <= yy < y1) and 0 <= xx < W and 0 <= yy < H]
    ring = ring[::2]
    rv = [px[q] for q in ring]
    bw, bh = x1 - x0, y1 - y0
    def clash(sx, sy):
        for o in boxes:
            ox, oy, ow, oh = o[:4]
            if sx - 3 < ox + ow and ox < sx + bw + 3 and sy - 3 < oy + oh and oy < sy + bh + 3: return True
        return False
    best = None
    for dy in range(-R, R + 1, 2):
        for dx in range(-R, R + 1, 2):
            sx, sy = x0 + dx, y0 + dy
            if sx - 2 < 0 or sy - 2 < 0 or sx + bw + 2 > W or sy + bh + 2 > H or clash(sx, sy): continue
            c = 0
            for (qx, qy), v in zip(ring, rv):
                u = px[qx + dx, qy + dy]
                c += (u[0] - v[0]) ** 2 + (u[1] - v[1]) ** 2 + (u[2] - v[2]) ** 2
                if best and c >= best[0]: break
            if not best or c < best[0]: best = (c, dx, dy)
    if not best: return False
    _, dx, dy = best
    src = {(xx, yy): px[xx + dx, yy + dy] for yy in range(y0, y1) for xx in range(x0, x1)}
    for (xx, yy), v in src.items():
        e = min(xx - x0, x1 - 1 - xx, yy - y0, y1 - 1 - yy)
        if e < 2:  # feather the outermost 2px into what is there
            a = (e + 1) / 3; o = px[xx, yy]
            v = tuple(int(v[i] * a + o[i] * (1 - a)) for i in range(3))
        px[xx, yy] = v
    return True

def clean(im, boxes, T=55, pad=2):
    W, H = im.size
    px = im.load()
    for b in boxes:
        x, y, w, h = b[:4]
        mode = b[5] if len(b) > 5 else 'ink'
        if mode == 'patch':
            if patch(im, px, b, boxes, pad): continue
            mode = 'flat'
        x0, y0, x1, y1 = max(0, x - pad), max(0, y - pad), min(W, x + w + pad), min(H, y + h + pad)
        ring = []
        for xx in range(max(0, x0 - 3), min(W, x1 + 3)):
            for yy in (*range(max(0, y0 - 3), y0), *range(y1, min(H, y1 + 3))):
                ring.append(lum(px[xx, yy]))
        for yy in range(y0, y1):
            for xx in (*range(max(0, x0 - 3), x0), *range(x1, min(W, x1 + 3))):
                ring.append(lum(px[xx, yy]))
        ringpx = [px[xx, yy] for xx in range(max(0, x0 - 3), min(W, x1 + 3)) for yy in (*range(max(0, y0 - 3), y0), *range(y1, min(H, y1 + 3)))]
        ringpx += [px[xx, yy] for yy in range(y0, y1) for xx in (*range(max(0, x0 - 3), x0), *range(x1, min(W, x1 + 3)))]
        ring.sort()
        bg = ring[int(len(ring) * 0.7)] if ring else 255
        thr = T if isinstance(mode, str) else mode
        cut = bg - (thr if not isinstance(thr, str) else T)
        unk = set()
        if mode == 'dark':
            D = b[6] if len(b) > 6 else 60
            for yy in range(y0, y1):
                for xx in range(x0, x1):
                    if lum(px[xx, yy]) < D: unk.add((xx, yy))
        elif mode in ('flat', 'all'):
            for yy in range(y0, y1):
                for xx in range(x0, x1):
                    if mode == 'flat' or lum(px[xx, yy]) < cut: unk.add((xx, yy))
        else:
            # letters are small blobs inside the box (dark ones, or light ones in "light" mode);
            # a stroke or area that runs out of the box (a suture, a bone edge, a leader line,
            # the white paper) is part of the drawing and stays
            M = 5
            ex0, ey0, ex1, ey1 = max(0, x0 - M), max(0, y0 - M), min(W, x1 + M), min(H, y1 + M)
            if mode == 'light':
                dark = ring[int(len(ring) * 0.3)] if ring else 0
                test = lambda v: v > dark + 45
            else:
                test = lambda v: v < cut
            ink = {(xx, yy) for yy in range(ey0, ey1) for xx in range(ex0, ex1) if test(lum(px[xx, yy]))}
            seen = set()
            for st in ink:
                if st in seen: continue
                comp = [st]; seen.add(st); i = 0; out = False
                while i < len(comp):
                    cx, cy = comp[i]; i += 1
                    if not (x0 <= cx < x1 and y0 <= cy < y1): out = True
                    for dx in (-1, 0, 1):
                        for dy in (-1, 0, 1):
                            q = (cx + dx, cy + dy)
                            if q in ink and q not in seen: seen.add(q); comp.append(q)
                if not out: unk.update(comp)
        # grow the mask 1px to take the anti-aliased edge of each letter
        grown = set(unk)
        for (xx, yy) in unk:
            for dx in (-1, 0, 1):
                for dy in (-1, 0, 1):
                    a, c = xx + dx, yy + dy
                    if x0 <= a < x1 and y0 <= c < y1: grown.add((a, c))
        unk = grown
        filled = set(unk)
        while unk:
            done = {}
            for (xx, yy) in unk:
                s = [0, 0, 0]; n = 0
                for dx in (-1, 0, 1):
                    for dy in (-1, 0, 1):
                        a, c = xx + dx, yy + dy
                        if (dx or dy) and 0 <= a < W and 0 <= c < H and (a, c) not in unk:
                            p = px[a, c]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; n += 1
                if n >= 2 or (n and len(unk) < 50):
                    done[(xx, yy)] = (s[0] // n, s[1] // n, s[2] // n)
            if not done:
                for k in list(unk)[:1]: done[k] = (255, 255, 255)
            for k, v in done.items():
                px[k] = v
            unk -= set(done)
        # put back the paper and engraving grain: each filled pixel gets the deviation of a
        # random pixel of the surroundings, so the patch is not a flat smear
        if ringpx:
            ringpx.sort(key=lum)
            ringpx = ringpx[len(ringpx) // 5: len(ringpx) * 4 // 5] or ringpx
            m = [sum(p[i] for p in ringpx) / len(ringpx) for i in range(3)]
            rnd = random.Random(x * 7919 + y)
            for k in filled:
                q = ringpx[rnd.randrange(len(ringpx))]
                p = px[k]
                px[k] = tuple(max(0, min(255, int(p[i] + (q[i] - m[i]) * 0.85))) for i in range(3))
    return im

if __name__ == '__main__':
    src, labels, plate, dst = sys.argv[1:5]
    im = Image.open(src).convert('RGB')
    clean(im, json.load(open(labels))[plate])
    im.save(dst, 'WEBP', quality=72, method=6)
