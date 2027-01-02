"""Cuts the owner's two chess piece sheets (transparent PNGs, each with king, queen, rook, bishop,
knight, pawn in a row) into icons/chess/<w|b><k|q|r|b|n|p>.webp, 256 x 256, all at one scale and
standing on one baseline. Run by hand, not part of the build:
python3 -I scripts/import-chess-pieces.py <white.png> <black.png> icons/chess"""
import os
import sys
from PIL import Image

SIDE = 462  # source pixels per square picture: the king (442 tall) with a little air


def cut(sheet, color, out):
    im = Image.open(sheet).convert('RGBA')
    alpha = im.getchannel('A').point(lambda a: 0 if a < 24 else a)
    im.putalpha(alpha)
    solid = alpha.point(lambda a: 255 if a > 127 else 0)
    cols = [solid.crop((x, 0, x + 1, im.height)).getbbox() is not None for x in range(im.width)]
    runs, start = [], None
    for x, on in enumerate(cols + [False]):
        if on and start is None:
            start = x
        elif not on and start is not None:
            if x - start > 40:
                runs.append((start, x))
            start = None
    assert len(runs) == 6, runs
    floor = solid.getbbox()[3] + 10
    for name, (a, b) in zip('kqrbnp', runs):
        mid = (a + b) // 2
        pic = Image.new('RGBA', (SIDE, SIDE))
        box = (max(a - 4, 0), floor - SIDE, min(b + 4, im.width), floor)
        pic.paste(im.crop(box), (SIDE // 2 - (mid - box[0]), 0))
        path = os.path.join(out, f'{color}{name}.webp')
        pic.resize((256, 256), Image.LANCZOS).save(path, 'WEBP', quality=82, method=6)
        assert os.path.getsize(path) < 15000, path


os.makedirs(sys.argv[3], exist_ok=True)
cut(sys.argv[1], 'w', sys.argv[3])
cut(sys.argv[2], 'b', sys.argv[3])
