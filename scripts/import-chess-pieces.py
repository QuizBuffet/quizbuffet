"""Cuts the owner's two chess piece sheets (transparent PNGs, each with king, queen, rook, bishop,
knight, pawn in a row) into icons/chess/<w|b><k|q|r|b|n|p>.webp, 256 x 256, all at one scale and
standing on one baseline. Each piece is cut by its own outline, because neighbours overlap sideways.
Run by hand, not part of the build:
python3 -I scripts/import-chess-pieces.py <white.png> <black.png> icons/chess"""
import os
import sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter

SIDE = 490  # source pixels per square picture: the king (about 474 tall) with a little air


def shapes(alpha, level=127):
    left = alpha.point(lambda a: 255 if a > level else 0)
    found = []
    while left.getbbox():
        x0, y0, x1, y1 = left.getbbox()
        seed = next((x, y) for x in range(x0, x1) for y in range(y0, y1) if left.getpixel((x, y)) == 255)
        ImageDraw.floodfill(left, seed, 128)
        one = left.point(lambda a: 255 if a == 128 else 0)
        left = left.point(lambda a: 0 if a == 128 else a)
        box = one.getbbox()
        if box[3] - box[1] > 100:
            found.append((box, one))
    if len(found) < 6 and level < 245:  # two outlines touch: cut a little tighter
        return shapes(alpha, level + 20)
    assert len(found) == 6, [b for b, _ in found]
    print('cut level', level)
    return sorted(found, key=lambda f: f[0][0])


def cut(sheet, color, out):
    im = Image.open(sheet).convert('RGBA')
    alpha = im.getchannel('A').point(lambda a: 0 if a < 24 else 255 if a >= 250 else a)
    six = shapes(alpha)
    floor = max(b[3] for b, _ in six) + 8
    for name, (box, one) in zip('kqrbnp', six):
        near = one.filter(ImageFilter.MaxFilter(7))  # keeps the soft edge, drops the neighbour
        piece = im.copy()
        piece.putalpha(ImageChops.darker(alpha, near))
        mid = (box[0] + box[2]) // 2
        pic = piece.crop((mid - SIDE // 2, floor - SIDE, mid + SIDE // 2, floor))
        path = os.path.join(out, f'{color}{name}.webp')
        pic.resize((256, 256), Image.LANCZOS).save(path, 'WEBP', quality=82, method=6)
        assert os.path.getsize(path) < 20000, path


os.makedirs(sys.argv[3], exist_ok=True)
cut(sys.argv[1], 'w', sys.argv[3])
cut(sys.argv[2], 'b', sys.argv[3])
