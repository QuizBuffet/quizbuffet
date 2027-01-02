"""Cuts the owner's two chess piece sheets (transparent PNGs, each with king, queen, rook, bishop,
knight, pawn in a row) into icons/chess/<w|b><k|q|r|b|n|p>.webp, 256 x 256, standing on one baseline.
Each piece is cut by its own outline, because neighbours can overlap sideways. The pieces on the
sheets are tall and thin, far too small to see on a phone square, so the long stem (STEM, source
rows) is shortened, the base a little too, and the whole piece widened: heads and bases come out
much bigger. TALL is each piece's height as a share of the picture. The white set gets a thin dark
edge (EDGE), or ivory disappears on the light squares. STEM belongs to these two sheets: measure it
again for a new set. Run by hand, not part of the build:
python3 -I scripts/import-chess-pieces.py <white.png> <black.png> icons/chess"""
import os
import sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter

TALL = {'k': 1, 'q': 0.96, 'r': 0.86, 'b': 0.94, 'n': 0.92, 'p': 0.8}
STEM = {'k': (462, 660), 'q': (492, 690), 'r': (554, 702), 'b': (547, 694), 'n': (640, 703), 'p': (584, 700)}
STEM_K, BASE_K, WIDE = 0.3, 0.75, 1.15
EDGE = (52, 29, 14)
BIG = 1024  # work size of one square picture
LINE = 15   # edge width at that size, about 1 pixel on a phone square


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
    return sorted(found, key=lambda f: f[0][0])


def stocky(piece, top, stem):
    a, b = stem[0] - top, stem[1] - top
    rows = ((0, a, 1), (a, b, STEM_K), (b, piece.height, BASE_K))
    parts = [piece.resize((piece.width, round((y1 - y0) * k)), Image.LANCZOS, (0, y0, piece.width, y1)) for y0, y1, k in rows]
    out = Image.new('RGBA', (piece.width, sum(p.height for p in parts)))
    y = 0
    for p in parts:
        out.paste(p, (0, y))
        y += p.height
    return out


def edged(pic):
    wide = pic.getchannel('A')
    for _ in range(LINE // 3):
        wide = wide.filter(ImageFilter.MaxFilter(7))
    back = Image.new('RGBA', pic.size, EDGE + (0,))
    back.putalpha(wide.filter(ImageFilter.GaussianBlur(2)))
    return Image.alpha_composite(back, pic)


def cut(sheet, color, out):
    im = Image.open(sheet).convert('RGBA')
    alpha = im.getchannel('A').point(lambda a: 0 if a < 24 else 255 if a >= 250 else a)
    six = shapes(alpha)
    room = BIG - 2 * LINE - 12
    for name, (box, one) in zip('kqrbnp', six):
        near = one.filter(ImageFilter.MaxFilter(7))  # keeps the soft edge, drops the neighbour
        piece = im.copy()
        piece.putalpha(ImageChops.darker(alpha, near))
        piece = stocky(piece.crop(box), box[1], STEM[name])
        k = room * TALL[name] / piece.height
        piece = piece.resize((round(piece.width * k * WIDE), round(piece.height * k)), Image.LANCZOS)
        assert max(piece.size) <= room, (name, piece.size)
        pic = Image.new('RGBA', (BIG, BIG))
        pic.paste(piece, ((BIG - piece.width) // 2, BIG - LINE - 6 - piece.height))
        if color == 'w':
            pic = edged(pic)
        path = os.path.join(out, f'{color}{name}.webp')
        pic.resize((256, 256), Image.LANCZOS).save(path, 'WEBP', quality=82, method=6)
        assert os.path.getsize(path) < 20000, path


os.makedirs(sys.argv[3], exist_ok=True)
cut(sys.argv[1], 'w', sys.argv[3])
cut(sys.argv[2], 'b', sys.argv[3])
