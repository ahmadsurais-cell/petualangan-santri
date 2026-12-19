#!/usr/bin/env python3
"""SantriQuest v8.0: ubah layout_NURUL_HAYAH_4.json (peta 3D/denah) menjadi peta ubin 2D.
1 ubin = 2 meter. ubin x = (x + 96) / 2, ubin y = (z + 86) / 2.
Keluaran: map8.js berisi const MAP8 = {...} yang dibaca patch80.py."""
import json, math, sys, random

L = json.load(open(sys.argv[1], encoding='utf8'))
OUT = sys.argv[2]
W, H = 96, 86
OX, OZ = 96, 86
def tx(x): return int(math.floor((x + OX) / 2))
def ty(z): return int(math.floor((z + OZ) / 2))
def txf(x): return (x + OX) / 2
def tyf(z): return (z + OZ) / 2

g = [['.'] * W for _ in range(H)]
def inb(x, y): return 0 <= x < W and 0 <= y < H
def put(x, y, c):
    if inb(x, y): g[y][x] = c

# ---------- jalan raya di luar pagar ----------
for y in range(ty(78), H):
    for x in range(W): g[y][x] = 'κ'

# ---------- jalan tanah & paving ----------
def seg_dist(px, py, ax, ay, bx, by):
    dx, dy = bx - ax, by - ay; L2 = dx * dx + dy * dy
    t = 0 if L2 == 0 else max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / L2))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))
def road(pts, w, ch):
    r = w / 2 + 0.6
    for i in range(len(pts) - 1):
        (ax, az), (bx, bz) = pts[i], pts[i + 1]
        for y in range(H):
            for x in range(W):
                cx, cz = x * 2 - OX + 1, y * 2 - OZ + 1
                if seg_dist(cx, cz, ax, az, bx, bz) <= r and g[y][x] in '.,λ':
                    g[y][x] = ch
for rd in L['roads']:
    road(rd['pts'], max(3.2, rd['w'] * 0.75), '=' if rd['kind'] == 'tanah' else 'o')
# jalan ke kebun belakang (gerbang timur, baru)
KEBUN_Z = -21.5
road([[51, KEBUN_Z], [93, KEBUN_Z]], 3.4, '=')

def rect_tiles(cx, cz, w, d, rot):
    if rot in (90, 270): w, d = d, w
    x0, x1 = tx(cx - w / 2 + 0.5), tx(cx + w / 2 - 0.5)
    y0, y1 = ty(cz - d / 2 + 0.5), ty(cz + d / 2 - 0.5)
    return x0, y0, x1, y1

for p in L['plazas']:
    x0, y0, x1, y1 = rect_tiles(p['x'], p['z'], p['w'], p['d'], 0)
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if inb(x, y) and g[y][x] in '.=,': g[y][x] = 'o'

# ---------- lapangan ----------
B = {b['id']: b for b in L['buildings']}
for b in L['buildings']:
    if b['type'] != 'lapangan': continue
    x0, y0, x1, y1 = rect_tiles(b['x'], b['z'], b['w'], b['d'], b['rot'])
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if inb(x, y) and g[y][x] == '.': g[y][x] = 'λ'

# ---------- pagar tembok ----------
def wall(pts, ch, skip=None):
    for i in range(len(pts) - 1):
        (ax, az), (bx, bz) = pts[i], pts[i + 1]
        n = int(max(abs(bx - ax), abs(bz - az)) * 2) + 1
        for k in range(n + 1):
            x, z = ax + (bx - ax) * k / n, az + (bz - az) * k / n
            X, Y = tx(min(x, 94.9)), ty(z)
            if skip and skip(X, Y): continue
            put(X, Y, ch)
fen = L['fences'][0]['pts']
KX, KY = tx(92.5), ty(KEBUN_Z)
wall(fen, 'ω', skip=lambda X, Y: (X == KX and Y == KY))
for x in range(tx(-4.5), tx(4.5) + 1): put(x, ty(74), 'G')
GATE_Y = ty(74)
for s in L['fences'][1:]:
    wall(s['pts'], 'ψ')
# luar pagar: hutan
for y in range(H):
    for x in range(W):
        if y < ty(-82) or x < tx(-92) or x > tx(92):
            if g[y][x] not in 'ω=': g[y][x] = 'T'
put(KX, KY, '=');
put(KX + 1, KY, '=')  # celah gerbang timur menuju kebun
for y in range(ty(74) + 1, ty(78)):
    for x in range(W):
        if g[y][x] == '.': g[y][x] = '.'

# ---------- bangunan ----------
DOORS = {
    'fatimah': [('fatimah', .5)], 'robiah': [('robiah', .5)], 'masjid': [('masjid', .5)],
    'ghozaly': [('ghozaly', .5)], 'hanafi': [('hanafi', .5)], 'diniyah2': [('kelas', .5)],
    'multimedia': [('dc', .5)], 'kedai': [('makan', 0.0), ('koperasi', 1.0)],
    'sekolah': [('kelasSmp', .14), ('lab', .38), ('guru', .62), ('kelasSma', .86)],
}
blds = []
for b in L['buildings']:
    t = b['type']
    if t in ('lapangan', 'gerbang'): continue
    x0, y0, x1, y1 = rect_tiles(b['x'], b['z'], b['w'], b['d'], b['rot'])
    if t == 'papan':
        X, Y = tx(b['x']), ty(b['z']); put(X, Y, 'S')
        blds.append({'id': b['id'], 'sign': [X, Y]}); continue
    solid = b.get('solid', True) and t != 'gazebo'
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if inb(x, y): g[y][x] = 'β' if solid else 'o'
    doors = []
    for (to, f) in DOORS.get(b['id'], []):
        dx = x0 + int(round((x1 - x0) * f)); doors.append([to, dx, y1]); g[y1][dx] = 'δ'
        for yy in (y1 + 1, y1 + 2):
            if inb(dx, yy) and g[yy][dx] not in 'o=δ': g[yy][dx] = 'o' if yy == y1 + 1 else g[yy][dx]
    st = dict(b.get('style', {}))
    blds.append({'id': b['id'], 'n': b['name'], 'no': b.get('no'), 't': t, 'x0': x0, 'y0': y0, 'x1': x1, 'y1': y1,
                 'fl': b.get('floors', 1), 'gr': b.get('group', ''), 'st': st, 'd': b.get('desc', ''), 'doors': doors,
                 'solid': solid})

# tiang bendera lapangan upacara
lu = B['lap_upacara']; fx, fz = lu['x'] + lu['flagAt'][0], lu['z'] + lu['flagAt'][1]
FX, FY = tx(fx), ty(fz)
put(FX, FY, '7'); put(FX, FY - 1, '8'); put(FX, FY - 2, '9'); put(FX - 2, FY + 1, '^'); put(FX - 1, FY + 1, '^')

# ---------- kolam ikan pondok (dari cerita game; belum ada di denah) ----------
POND = (tx(31), ty(17), tx(41), ty(24))
for y in range(POND[1], POND[3] + 1):
    for x in range(POND[0], POND[2] + 1):
        if g[y][x] in '.λ,': g[y][x] = 'W'

# ---------- pohon, pisang, rumput liar ----------
def near_door(x, y):
    for b in blds:
        for d in b.get('doors', []):
            if abs(d[1] - x) <= 1 and 0 <= y - d[2] <= 2: return True
    return False
for tr in L['trees']:
    X, Y = tx(tr[0]), ty(tr[1])
    if not inb(X, Y) or g[Y][X] not in '.λ' or near_door(X, Y): continue
    if Y >= ty(74): continue
    g[Y][X] = '+' if tr[3] == 1 else 'T'
for (x, z) in L['banana']:
    X, Y = tx(x), ty(z)
    for dx, dy in ((0, 0), (1, 0), (0, 1)):
        if inb(X + dx, Y + dy) and g[Y + dy][X + dx] == '.': g[Y + dy][X + dx] = 'ϕ'
# cemara halaman putri
tp = B['taman_putri']; x0, y0, x1, y1 = rect_tiles(tp['x'], tp['z'], tp['w'], tp['d'], 0)
for x in range(x0 + 1, x1, 4):
    if g[y0][x] == 'λ': g[y0][x] = 'T'
# mangga lapangan sekolah
ls = B['lap_sekolah']; x0, y0, x1, y1 = rect_tiles(ls['x'], ls['z'], ls['w'], ls['d'], 0)
for x in range(x0, x1 + 1, 3):
    if g[y0][x] == 'λ': g[y0][x] = '+'
rnd = random.Random(44)
TALL = [(-90, 26, -66, 70), (-90, -80, -62, -44), (66, 30, 90, 72), (58, -82, 72, -66), (84, -62, 91, -26),
        (-62, -80, -44, -70), (-40, 56, -12, 72), (28, 58, 46, 72), (-22, -20, -4, -10)]
for (ax, az, bx, bz) in TALL:
    for y in range(ty(az), ty(bz) + 1):
        for x in range(tx(ax), tx(bx) + 1):
            if inb(x, y) and g[y][x] == '.' and rnd.random() < .82 and not near_door(x, y): g[y][x] = ','
# bunga
for _ in range(70):
    x, y = rnd.randrange(2, W - 2), rnd.randrange(2, ty(72))
    if g[y][x] == '.' and not near_door(x, y): g[y][x] = '*'

# papan alamat dekat gerbang
SIGN2 = (tx(-7), ty(71)); put(*SIGN2, 'S')

# ---------- titik penting ----------
def P(x, z): return [tx(x), ty(z)]
def door(id_, i=0):
    for b in blds:
        if b['id'] == id_: return b['doors'][i][1:]
DEPAN = P(-2, 30)
anchors = []  # [peta lama, x, y, peta baru, x, y]
def A(om, ox, oy, nm, nx, ny): anchors.append([om, ox, oy, nm, nx, ny])
H_ = 'halaman'; S_ = 'sekolah'
d = door('fatimah'); A(H_, 6, 8, H_, d[0], d[1] + 1)
d = door('robiah'); A(H_, 16, 8, H_, d[0], d[1] + 1)
d = door('masjid'); A(H_, 28, 8, H_, d[0], d[1] + 1)
d = door('ghozaly'); A(H_, 40, 8, H_, d[0], d[1] + 1)
d = door('hanafi'); A(H_, 50, 8, H_, d[0], d[1] + 1)
d = door('kedai', 0); A(H_, 6, 27, H_, d[0], d[1] + 1)
d = door('diniyah2'); A(H_, 20, 27, H_, d[0], d[1] + 1)
d = door('multimedia'); A(H_, 35, 27, H_, d[0], d[1] + 1)
A(H_, 28, 14, H_, *DEPAN)
A(H_, 28, 21, H_, *P(-2, 40))
A(H_, 16, 16, H_, (POND[0] + POND[2]) // 2, POND[3] + 1)
A(H_, 6, 13, H_, *P(-78, 44)); A(H_, 50, 13, H_, *P(78, 44)); A(H_, 7, 33, H_, *P(-74, -62))
A(H_, 47, 33, H_, *P(76, 62)); A(H_, 19, 33, H_, *P(-26, 64)); A(H_, 35, 32, H_, *P(36, 66))
A(H_, 32, 36, H_, *P(10, 64)); A(H_, 28, 38, H_, *P(0, 66)); A(H_, 48, 23, H_, *P(14, 24))
A(H_, 54, 28, H_, KX - 2, KY); A(H_, 1, 28, H_, *P(-32, -46))
A(H_, 10, 19, H_, *P(-56, -2)); A(H_, 45, 19, H_, *P(51, 2)); A(H_, 28, 30, H_, *P(-2, 18))
A(H_, 4, 10, H_, *P(-56, 20)); A(H_, 52, 10, H_, *P(70, -8))
for i, (sx) in enumerate([11, 19, 26, 40]):
    d = door('sekolah', i); A(S_, sx, 8, H_, d[0], d[1] + 1)
A(S_, 22, 13, H_, FX - 3, FY + 3); A(S_, 22, 25, H_, *P(-2, -32)); A(S_, 15, 25, H_, *P(-14, -30)); A(S_, 30, 25, H_, *P(14, -36))
A(S_, 22, 20, H_, *P(4, -36)); A(S_, 40, 10, H_, *P(30, -52))
d = door('kedai', 1); A(S_, 52, 17, H_, d[0], d[1] + 1)
A(S_, 52, 20, H_, *P(-76, -8)); A(S_, 55, 33, H_, *P(64, -74)); A(S_, 59, 5, H_, *P(88, -44))
A(S_, 23, 40, H_, *P(-12, -14)); A(S_, 2, 37, H_, *P(-42, -30)); A(S_, 2, 3, H_, *P(-70, -76)); A(S_, 62, 42, H_, *P(88, -14))
A(S_, 62, 22, H_, *P(51, -12)); A(S_, 44, 30, H_, *P(30, -14)); A(S_, 10, 40, H_, *P(-24, -16))

out = {
    'w': W, 'h': H, 'rows': [''.join(r) for r in g], 'blds': blds,
    'flag': [FX, FY - 2], 'gateY': GATE_Y, 'kebun': [KX + 1, KY], 'entry': [tx(0), ty(66), 'up'],
    'raid': P(14, 24), 'pond': POND, 'anchors': anchors,
    'signs': {
        f"{blds[[b['id'] for b in blds].index('papan')]['sign'][0]},{blds[[b['id'] for b in blds].index('papan')]['sign'][1]}":
            'PAPAN NAMA NURUL HAYAH 4\nSMP, SMA, TPQ dan Madin NURUL HAYAH 4.',
        f'{SIGN2[0]},{SIGN2[1]}': 'PONDOK PESANTREN NURUL HAYAH 4\nJl. Prabu Siliwangi No. 07, Cigedang, Luragung, Kuningan, Jawa Barat 45581',
    },
    'deco': {'y': ty(12) , 'x0': tx(-26), 'x1': tx(50), 'xs': [tx(v) for v in (-24, -14, -4, 6, 16, 28, 38, 48)],
             'adha': [P(-10, 22), P(-6, 22), P(2, 22), P(6, 22)]},
    'fishGoal': [(POND[0] + POND[2]) // 2, POND[3] + 1],
}
open(OUT, 'w', encoding='utf8').write('const MAP8 = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('ok', W, H, len(blds), 'anchors', len(anchors), 'kebun', KX, KY, 'flag', FX, FY)
