"""Original diagrams for the AvBuddy Canada TC CPL bank (batch 5).
Every value drawn here is the value used to compute the answers."""
import math, os

OUT = os.path.join(os.path.dirname(__file__), "..", "..", "public", "diagrams")
os.makedirs(OUT, exist_ok=True)
FONT = 'font-family="Arial, Helvetica, sans-serif"'


def svg(name, w, h, body):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" {FONT}><rect width="{w}" height="{h}" fill="#ffffff"/>{body}</svg>'
    open(f"{OUT}/{name}", "w").write(s)


def t(x, y, s, size=12, anchor="start", fill="#111", weight="normal"):
    s = s.replace("&", "&amp;").replace("<", "&lt;")
    return f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" fill="{fill}" font-weight="{weight}">{s}</text>'


def line(x1, y1, x2, y2, c="#111", w=1, dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="{w}"{d}/>'


# ---------------------------------------------------------------- CG envelope
def cg_envelope():
    W, H = 620, 440
    x0, y0, x1, y1 = 70, 390, 590, 50  # plot box
    cgmin, cgmax = 33, 49
    wmin, wmax = 1500, 2700
    X = lambda cg: x0 + (cg - cgmin) / (cgmax - cgmin) * (x1 - x0)
    Y = lambda w: y0 - (w - wmin) / (wmax - wmin) * (y0 - y1)
    b = t(W / 2, 24, "Weight and balance envelope (illustration) — normal category", 14, "middle", weight="bold")
    for cg in range(33, 50):
        b += line(X(cg), y0, X(cg), y1, "#e2e2e2")
        if cg % 2 == 1:
            b += t(X(cg), y0 + 16, str(cg), 11, "middle")
    for w in range(1500, 2701, 100):
        b += line(x0, Y(w), x1, Y(w), "#e2e2e2")
        if w % 200 == 100 or w == 2700:
            pass
        if w % 200 == 0 or w == 1500:
            b += t(x0 - 6, Y(w) + 4, f"{w:,}".replace(",", " "), 11, "end")
    b += line(x0, y0, x1, y0, "#111", 1.5) + line(x0, y0, x0, y1, "#111", 1.5)
    b += t(W / 2, y0 + 34, "CG location (inches aft of datum)", 12, "middle")
    b += f'<text x="18" y="{(y0+y1)/2}" font-size="12" text-anchor="middle" transform="rotate(-90 18 {(y0+y1)/2})">Aircraft weight (lb)</text>'
    pts = [(35.0, 1500), (35.0, 1950), (38.5, 2550), (47.3, 2550), (47.3, 1500)]
    poly = " ".join(f"{X(c):.1f},{Y(w):.1f}" for c, w in pts)
    b += f'<polygon points="{poly}" fill="#cfe0f7" fill-opacity="0.6" stroke="#1f4fd1" stroke-width="2.5"/>'
    b += t(X(35.0) + 8, Y(1950) + 16, "35.0 in / 1 950 lb", 11, "start", "#1f4fd1")
    b += t(X(38.5) - 4, Y(2550) - 8, "38.5 in / 2 550 lb (max)", 11, "end", "#1f4fd1")
    b += t(X(47.3) + 4, Y(2300), "47.3 in", 11, "start", "#1f4fd1")
    b += t(X(42), Y(1800), "NORMAL CATEGORY", 13, "middle", "#1f4fd1", "bold")
    svg("cpl-cg-envelope.svg", W, H, b)


# ---------------------------------------------------------------- takeoff table
def takeoff_table():
    W, H = 620, 330
    b = t(W / 2, 26, "Takeoff distance — ground roll (ft), paved dry runway, max weight, flaps 10°", 13, "middle", weight="bold")
    temps = [0, 20, 40]
    rows = [(0, [850, 960, 1080]), (2000, [1000, 1130, 1270]), (4000, [1180, 1340, 1510])]
    cx = [90, 260, 380, 500]
    y = 70
    b += f'<rect x="40" y="{y-22}" width="540" height="{34*4}" fill="none" stroke="#111"/>'
    b += t(cx[0] + 40, y, "Pressure altitude", 12, "middle", weight="bold")
    for i, tc in enumerate(temps):
        b += t(cx[i + 1], y, f"{tc} °C", 12, "middle", weight="bold")
    for r, (pa, vals) in enumerate(rows):
        yy = y + 34 * (r + 1)
        b += line(40, yy - 22, 580, yy - 22, "#999")
        b += t(cx[0] + 40, yy, f"{pa:,} ft".replace(",", " "), 12, "middle")
        for i, v in enumerate(vals):
            b += t(cx[i + 1], yy, f"{v:,}".replace(",", " "), 12, "middle")
    for xx in [210, 320, 440]:
        b += line(xx, y - 22, xx, y - 22 + 34 * 4, "#999")
    notes = [
        "NOTES:",
        "1. Decrease distance 10% for each 9 kt of headwind.",
        "2. Increase distance 10% for each 2 kt of tailwind.",
        "3. Dry grass runway: increase ground roll by 15%.",
        "4. Interpolate linearly between table values.",
    ]
    for i, n in enumerate(notes):
        b += t(48, 222 + 20 * i, n, 12, weight="bold" if i == 0 else "normal")
    svg("cpl-takeoff-table.svg", W, H, b)


# ---------------------------------------------------------------- FB table
def fb_table():
    W, H = 680, 230
    b = t(W / 2, 24, "FB upper wind and temperature forecast (illustrative excerpt — not real data)", 13, "middle", weight="bold")
    b += t(20, 52, "DATA BASED ON 091200Z  VALID 091800Z  FOR USE 17-21", 12, weight="bold")
    hdr = ["", "3000", "6000", "9000", "12000", "18000", "24000"]
    rows = [
        ("YXX", ["2415", "2620+05", "2725+01", "2738-05", "2852-17", "7811-30"]),
        ("YYY", ["", "3110+02", "3120-03", "3125-08", "3140-20", "3255-32"]),
        ("YZZ", ["9900", "0510+08", "9900+04", "1808-02", "2422-14", "2535-27"]),
    ]
    xs = [40, 120, 210, 310, 410, 510, 610]
    for i, h in enumerate(hdr):
        b += t(xs[i], 88, h, 13, "middle", weight="bold")
    for r, (st, vals) in enumerate(rows):
        yy = 120 + 32 * r
        b += t(xs[0], yy, st, 13, "middle", weight="bold")
        for i, v in enumerate(vals):
            b += t(xs[i + 1], yy, v, 13, "middle")
    b += t(20, 222, "Heights in feet ASL. YYY elevation 2 300 ft.", 11, fill="#444")
    svg("cpl-fb-table.svg", W, H, b)


# ---------------------------------------------------------------- isobar chart
def isobars():
    W, H = 720, 420
    b = t(W / 2, 22, "Surface pressure pattern (Northern Hemisphere, illustration)", 14, "middle", weight="bold")
    # low at (200,230) with tight isobars, high at (480,220) with loose
    for i, r in enumerate([35, 60, 85, 110, 135]):
        b += f'<ellipse cx="200" cy="230" rx="{r*1.15:.0f}" ry="{r:.0f}" fill="none" stroke="#555"/>'
        b += t(200, 230 - r - 3, f"{996 + 4*i}", 10, "middle", "#555")
    for i, r in enumerate([50, 110]):
        b += f'<ellipse cx="590" cy="220" rx="{r*0.9:.0f}" ry="{r:.0f}" fill="none" stroke="#555"/>'
        b += t(590, 220 - r - 3, f"{1024 - 4*i}", 10, "middle", "#555")
    b += t(200, 238, "L", 28, "middle", "#c4231f", "bold")
    b += t(590, 228, "H", 28, "middle", "#1f4fd1", "bold")
    for lab, x, y in [("A", 285, 175), ("B", 600, 135), ("C", 430, 300)]:
        b += f'<circle cx="{x}" cy="{y}" r="5" fill="#111"/>' + t(x + 9, y - 6, lab, 15, weight="bold")
    b += t(20, 405, "Isobars every 4 hPa.", 11, fill="#444")
    svg("cpl-isobars.svg", W, H, b)


# ---------------------------------------------------------------- route chart
def route_chart():
    W, H = 600, 470
    # lat 48.75..49.75, lon -97.5..-95.5 ; Lambert-ish: scale x by cos(49.25)
    lat0, lat1, lon0, lon1 = 48.75, 49.75, -97.5, -95.5
    k = math.cos(math.radians(49.25))
    sx = 500 / ((lon1 - lon0) * 60 * k)  # px per NM
    X = lambda lon: 50 + (lon - lon0) * 60 * k * sx
    Y = lambda lat: 430 - (lat - lat0) * 60 * sx
    b = t(W / 2, 22, "Route chart excerpt (illustration, not for navigation) — variation 5°E", 13, "middle", weight="bold")
    for lat in [48.75, 49.0, 49.25, 49.5, 49.75]:
        b += line(X(lon0), Y(lat), X(lon1), Y(lat), "#bbb")
        d, m = int(lat), round((lat - int(lat)) * 60)
        b += t(X(lon0) - 4, Y(lat) + 4, f"{d}°{m:02d}'N", 10, "end", "#555")
    for lon in [-97.5, -97.0, -96.5, -96.0, -95.5]:
        b += line(X(lon), Y(lat0), X(lon), Y(lat1), "#bbb")
        a = -lon
        d, m = int(a), round((a - int(a)) * 60)
        b += t(X(lon), Y(lat0) + 16, f"{d}°{m:02d}'W", 10, "middle", "#555")
    ax, ay = X(-97.0), Y(49.0)
    bx, by = X(-96.0), Y(49.5)
    b += line(ax, ay, bx, by, "#c4231f", 2)
    for (x, y, lab) in [(ax, ay, "ALPHA"), (bx, by, "BRAVO")]:
        b += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="7" fill="none" stroke="#1f4fd1" stroke-width="2.5"/>'
        b += t(x + 10, y + 18, lab, 12, weight="bold", fill="#1f4fd1")
    svg("cpl-route-chart.svg", W, H, b)


# ---------------------------------------------------------------- RMI
def rmi(name, heading, needle_to):
    W, H = 360, 380
    cx, cy, R = 180, 200, 140
    b = t(cx, 26, "Radio magnetic indicator (RMI)", 14, "middle", weight="bold")
    b += f'<circle cx="{cx}" cy="{cy}" r="{R+8}" fill="#222"/>'
    b += f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="#333"/>'
    # card rotates: heading at top
    for d in range(0, 360, 5):
        ang = math.radians(d - heading - 90)
        r1 = R - (14 if d % 10 == 0 else 8)
        b += line(cx + R * math.cos(ang), cy + R * math.sin(ang), cx + r1 * math.cos(ang), cy + r1 * math.sin(ang), "#fff", 1.5)
        if d % 30 == 0:
            lab = {0: "N", 90: "E", 180: "S", 270: "W"}.get(d, str(d // 10))
            b += t(cx + (R - 30) * math.cos(ang), cy + (R - 30) * math.sin(ang) + 5, lab, 14, "middle", "#fff", "bold")
    # lubber line
    b += f'<polygon points="{cx-7},{cy-R-12} {cx+7},{cy-R-12} {cx},{cy-R+2}" fill="#f5b400"/>'
    # needle
    ang = math.radians(needle_to - heading - 90)
    hx, hy = cx + (R - 18) * math.cos(ang), cy + (R - 18) * math.sin(ang)
    tx, ty = cx - (R - 18) * math.cos(ang), cy - (R - 18) * math.sin(ang)
    b += line(tx, ty, hx, hy, "#36d17a", 4)
    px, py = -math.sin(ang), math.cos(ang)
    b += f'<polygon points="{hx+14*math.cos(ang):.1f},{hy+14*math.sin(ang):.1f} {hx+8*px:.1f},{hy+8*py:.1f} {hx-8*px:.1f},{hy-8*py:.1f}" fill="#36d17a"/>'
    b += f'<circle cx="{cx}" cy="{cy}" r="6" fill="#f5b400"/>'
    b += t(cx, 368, "Needle: VOR (head = bearing to station)", 11, "middle", "#444")
    svg(name, W, H, b)


# ---------------------------------------------------------------- HSI
def hsi(name, heading, course, dots, flag):
    W, H = 360, 380
    cx, cy, R = 180, 200, 140
    b = t(cx, 26, "Horizontal situation indicator (HSI)", 14, "middle", weight="bold")
    b += f'<circle cx="{cx}" cy="{cy}" r="{R+8}" fill="#222"/><circle cx="{cx}" cy="{cy}" r="{R}" fill="#333"/>'
    for d in range(0, 360, 5):
        ang = math.radians(d - heading - 90)
        r1 = R - (14 if d % 10 == 0 else 8)
        b += line(cx + R * math.cos(ang), cy + R * math.sin(ang), cx + r1 * math.cos(ang), cy + r1 * math.sin(ang), "#fff", 1.5)
        if d % 30 == 0:
            lab = {0: "N", 90: "E", 180: "S", 270: "W"}.get(d, str(d // 10))
            b += t(cx + (R - 30) * math.cos(ang), cy + (R - 30) * math.sin(ang) + 5, lab, 14, "middle", "#fff", "bold")
    b += f'<polygon points="{cx-7},{cy-R-12} {cx+7},{cy-R-12} {cx},{cy-R+2}" fill="#f5b400"/>'
    ang = math.radians(course - heading - 90)
    ux, uy = math.cos(ang), math.sin(ang)
    px, py = -uy, ux
    # course arrow head and tail
    b += line(cx + 70 * ux, cy + 70 * uy, cx + 112 * ux, cy + 112 * uy, "#e040fb", 5)
    b += f'<polygon points="{cx+122*ux:.1f},{cy+122*uy:.1f} {cx+104*ux+9*px:.1f},{cy+104*uy+9*py:.1f} {cx+104*ux-9*px:.1f},{cy+104*uy-9*py:.1f}" fill="#e040fb"/>'
    b += line(cx - 70 * ux, cy - 70 * uy, cx - 112 * ux, cy - 112 * uy, "#e040fb", 5)
    # dots
    for k in [-2, -1, 1, 2]:
        b += f'<circle cx="{cx+k*24*px:.1f}" cy="{cy+k*24*py:.1f}" r="4" fill="none" stroke="#fff" stroke-width="1.5"/>'
    # CDI bar (deflection: positive dots = to the right of the course arrow, from pilot's view along arrow)
    off = dots * 24
    b += line(cx - 62 * ux + off * px, cy - 62 * uy + off * py, cx + 62 * ux + off * px, cy + 62 * uy + off * py, "#e040fb", 5)
    # TO/FROM triangle
    s = 1 if flag == "TO" else -1
    tx, ty = cx + s * 40 * ux + 30 * px, cy + s * 40 * uy + 30 * py
    b += f'<polygon points="{tx+s*10*ux:.1f},{ty+s*10*uy:.1f} {tx+7*px:.1f},{ty+7*py:.1f} {tx-7*px:.1f},{ty-7*py:.1f}" fill="#fff"/>'
    b += f'<polygon points="{cx},{cy-10} {cx-8},{cy+10} {cx+8},{cy+10}" fill="#f5b400"/>'
    b += t(cx, 368, f"Course selected: {course:03d}°   Heading: {heading:03d}°   (each dot = 2°)", 11, "middle", "#444")
    svg(name, W, H, b)


# ---------------------------------------------------------------- GFA-style panel
def gfa_panel():
    W, H = 680, 460
    b = t(W / 2, 22, "GFA-style clouds and weather panel (simplified illustration — not real data)", 13, "middle", weight="bold")
    b += f'<rect x="20" y="36" width="640" height="330" fill="#fbfbf7" stroke="#111"/>'
    # cold front: blue line with triangles from (300,60) to (220,350)
    x1, y1, x2, y2 = 300, 60, 210, 350
    b += line(x1, y1, x2, y2, "#1f4fd1", 3)
    n = 6
    for i in range(1, n):
        fx, fy = x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n
        dx, dy = (x2 - x1), (y2 - y1)
        L = math.hypot(dx, dy); ux, uy = dx / L, dy / L; px, py = uy, -ux  # pointing east
        b += f'<polygon points="{fx-8*ux:.1f},{fy-8*uy:.1f} {fx+8*ux:.1f},{fy+8*uy:.1f} {fx+14*px:.1f},{fy+14*py:.1f}" fill="#1f4fd1"/>'
    b += t(215, 250, "15 KT →", 12, "end", "#1f4fd1", "bold")
    # scalloped cloud area east of front
    b += f'<path transform="translate(470 150) scale(1.4) translate(-395 -140)" d="M320,80 q20,-20 40,0 q20,-20 40,0 q20,-20 40,0 q25,10 10,40 q25,20 0,40 q20,25 -10,40 q0,30 -40,20 q-20,25 -40,0 q-30,15 -40,-15 q-25,-10 -10,-40 q-25,-20 0,-45 q-15,-25 10,-40 z" fill="none" stroke="#7a4b00" stroke-width="2"/>'
    b += t(470, 138, "BKN CU 30-60", 12, "middle", "#7a4b00", "bold")
    b += t(470, 154, "TOPS 180", 12, "middle", "#7a4b00", "bold")
    b += t(470, 170, "OCNL TCU 3SM -SHRA BR", 12, "middle", "#7a4b00", "bold")
    b += t(470, 186, "PTCHY CIG 8-12 AGL", 12, "middle", "#7a4b00", "bold")
    # west area
    b += t(110, 120, "SCT CU 40-60", 12, "middle", "#333", "bold")
    b += t(110, 136, "TOPS 80", 12, "middle", "#333", "bold")
    b += t(110, 152, "P6SM", 12, "middle", "#333", "bold")
    # TS area dashed
    b += f'<ellipse cx="560" cy="318" rx="80" ry="45" fill="none" stroke="#c4231f" stroke-width="2" stroke-dasharray="7 5"/>'
    b += t(560, 309, "ISOLD TS 1SM +TSRA", 11, "middle", "#c4231f", "bold")
    b += t(560, 325, "CB TOPS 350", 11, "middle", "#c4231f", "bold")
    b += t(560, 341, "SFC GUSTS 50 KT", 11, "middle", "#c4231f", "bold")
    b += f'<rect x="20" y="372" width="640" height="78" fill="#f2f2f2" stroke="#111"/>'
    b += t(30, 392, "CLOUDS AND WEATHER    VALID 09/18Z", 12, weight="bold")
    b += t(30, 410, "Heights are in hundreds of feet ASL unless noted.  Front moving east at 15 kt.", 12)
    b += t(30, 428, "IFR OUTLOOK: (not shown in this panel)", 12)
    svg("cpl-gfa-panel.svg", W, H, b)


cg_envelope(); takeoff_table(); fb_table(); isobars(); route_chart(); gfa_panel()
rmi("cpl-rmi-a.svg", 60, 150)
rmi("cpl-rmi-b.svg", 300, 225)
hsi("cpl-hsi-a.svg", 270, 270, 2, "TO")      # 2 dots right, TO
hsi("cpl-hsi-b.svg", 90, 360, -1, "FROM")   # heading 090, course 360, 1 dot left, FROM
print(sorted(os.listdir(OUT)))


# ================================================================ batch 6
def crosswind_chart():
    W, H = 560, 520
    ox, oy, R = 60, 470, 420  # origin bottom-left, radius px for 40 kt
    k = R / 40
    b = t(W / 2, 22, "Wind component chart (illustration)", 14, "middle", weight="bold")
    for kt in range(0, 41, 5):
        b += line(ox + kt * k, oy, ox + kt * k, oy - R, "#e6e6e6")
        b += line(ox, oy - kt * k, ox + R, oy - kt * k, "#e6e6e6")
        if kt:
            b += t(ox + kt * k, oy + 15, str(kt), 10, "middle", "#444")
            b += t(ox - 6, oy - kt * k + 4, str(kt), 10, "end", "#444")
    for kt in range(10, 41, 10):
        b += f'<path d="M{ox},{oy-kt*k} A{kt*k},{kt*k} 0 0 1 {ox+kt*k},{oy}" fill="none" stroke="#1f4fd1" stroke-width="1.5"/>'
        b += t(ox + kt * k * math.cos(math.radians(80)) + 4, oy - kt * k * math.sin(math.radians(80)) - 2, f"{kt} kt", 10, "start", "#1f4fd1")
    for ang in range(0, 91, 10):
        a = math.radians(ang)
        b += line(ox, oy, ox + R * math.sin(a), oy - R * math.cos(a), "#c4231f", 1, "4 4")
        b += t(ox + (R + 12) * math.sin(a), oy - (R + 12) * math.cos(a) + 4, f"{ang}°", 10, "middle", "#c4231f")
    b += line(ox, oy, ox + R, oy, "#111", 1.5) + line(ox, oy, ox, oy - R, "#111", 1.5)
    b += t(ox + R / 2, oy + 34, "Crosswind component (kt)", 12, "middle")
    b += f'<text x="18" y="{oy-R/2}" font-size="12" text-anchor="middle" transform="rotate(-90 18 {oy-R/2})">Headwind component (kt)</text>'
    b += t(ox + R - 4, 48, "Red lines: angle between wind and runway", 10, "end", "#c4231f")
    b += t(ox + R - 4, 62, "Blue arcs: wind speed", 10, "end", "#1f4fd1")
    svg("cpl-crosswind-chart.svg", W, H, b)


def density_chart():
    W, H = 680, 460
    x0, y0, x1, y1 = 80, 400, 590, 50
    tmin, tmax, dmin, dmax = -20, 40, -2000, 12000
    X = lambda tc: x0 + (tc - tmin) / (tmax - tmin) * (x1 - x0)
    Y = lambda d: y0 - (d - dmin) / (dmax - dmin) * (y0 - y1)
    b = t(W / 2, 24, "Density altitude chart (illustration)", 14, "middle", weight="bold")
    for tc in range(-20, 41, 5):
        b += line(X(tc), y0, X(tc), y1, "#e6e6e6")
        if tc % 10 == 0:
            b += t(X(tc), y0 + 16, f"{tc}", 11, "middle")
    for d in range(-2000, 12001, 1000):
        b += line(x0, Y(d), x1, Y(d), "#e6e6e6")
        if d % 2000 == 0:
            b += t(x0 - 6, Y(d) + 4, f"{d:,}".replace(",", " "), 10, "end")
    for pa in range(0, 8001, 1000):
        f = lambda tc: pa + 120 * (tc - (15 - 2 * pa / 1000))
        ta, tb = tmin, tmax
        # clip
        pts = [(tc, f(tc)) for tc in range(tmin, tmax + 1) if dmin <= f(tc) <= dmax]
        if len(pts) > 1:
            b += line(X(pts[0][0]), Y(pts[0][1]), X(pts[-1][0]), Y(pts[-1][1]), "#1f4fd1", 1.4)
            lx, ly = pts[-1]
            b += t(X(lx) + 3, Y(ly) - 3, f"PA {pa:,}".replace(",", " "), 9, "start", "#1f4fd1")
    # ISA line
    pts = [(15 - 2 * d / 1000, d) for d in range(dmin, dmax + 1, 500) if tmin <= 15 - 2 * d / 1000 <= tmax]
    b += line(X(pts[0][0]), Y(pts[0][1]), X(pts[-1][0]), Y(pts[-1][1]), "#c4231f", 2, "6 4")
    b += t(X(pts[-1][0]) + 4, Y(pts[-1][1]) + 14, "ISA", 11, "start", "#c4231f", "bold")
    b += line(x0, y0, x1, y0, "#111", 1.5) + line(x0, y0, x0, y1, "#111", 1.5)
    b += t((x0 + x1) / 2, y0 + 36, "Outside air temperature (°C)", 12, "middle")
    b += f'<text x="20" y="{(y0+y1)/2}" font-size="12" text-anchor="middle" transform="rotate(-90 20 {(y0+y1)/2})">Density altitude (ft)</text>'
    svg("cpl-density-chart.svg", W, H, b)


def text_panel(name, title, lines, W=680, lh=22, size=14, mono=True):
    H = 60 + lh * len(lines) + 10
    fam = ' font-family="Courier New, monospace"' if mono else ""
    b = t(W / 2, 26, title, 13, "middle", weight="bold")
    b += f'<rect x="16" y="40" width="{W-32}" height="{lh*len(lines)+14}" fill="#f7f7f2" stroke="#999"/>'
    for i, l in enumerate(lines):
        l2 = l.replace("&", "&amp;").replace("<", "&lt;")
        b += f'<text x="28" y="{62+i*lh}" font-size="{size}"{fam} fill="#111" xml:space="preserve">{l2}</text>'
    svg(name, W, H, b)


def landing_table():
    W, H = 620, 320
    b = t(W / 2, 26, "Landing distance — ground roll (ft), paved dry runway, max landing weight, full flaps", 12, "middle", weight="bold")
    temps = [0, 20, 40]
    rows = [(0, [560, 600, 640]), (2000, [600, 645, 690]), (4000, [645, 695, 745])]
    cx = [90, 260, 380, 500]
    y = 70
    b += f'<rect x="40" y="{y-22}" width="540" height="{34*4}" fill="none" stroke="#111"/>'
    b += t(cx[0] + 40, y, "Pressure altitude", 12, "middle", weight="bold")
    for i, tc in enumerate(temps):
        b += t(cx[i + 1], y, f"{tc} °C", 12, "middle", weight="bold")
    for r, (pa, vals) in enumerate(rows):
        yy = y + 34 * (r + 1)
        b += line(40, yy - 22, 580, yy - 22, "#999")
        b += t(cx[0] + 40, yy, f"{pa:,} ft".replace(",", " "), 12, "middle")
        for i, v in enumerate(vals):
            b += t(cx[i + 1], yy, str(v), 12, "middle")
    for xx in [210, 320, 440]:
        b += line(xx, y - 22, xx, y - 22 + 34 * 4, "#999")
    notes = ["NOTES:", "1. Decrease distance 10% for each 9 kt of headwind.",
             "2. Increase distance 10% for each 2 kt of tailwind.",
             "3. Dry grass runway: increase ground roll by 40%.",
             "4. Total distance over a 50-ft obstacle = ground roll × 2.2."]
    for i, n in enumerate(notes):
        b += t(48, 222 + 20 * i, n, 12, weight="bold" if i == 0 else "normal")
    svg("cpl-landing-table.svg", W, H, b)


def nav_log():
    W, H = 720, 250
    b = t(W / 2, 24, "VFR navigation log (partially completed) — TAS 110 kt, wind 300°T/20 kt, var 10°W, fuel 9 USG/h", 12, "middle", weight="bold")
    hdr = ["Leg", "TC", "W/V", "TH", "Var", "MH", "GS", "Dist", "Time", "Fuel"]
    xs = [50, 110, 180, 260, 320, 380, 450, 520, 590, 660]
    rows = [["A–B", "075°", "300/20", "068°", "10°W", "?", "123", "64", "?", "?"],
            ["B–C", "160°", "300/20", "167°", "10°W", "177°", "?", "48", "23", "3.5"]]
    b += f'<rect x="20" y="40" width="680" height="110" fill="none" stroke="#111"/>'
    for i, h in enumerate(hdr):
        b += t(xs[i], 62, h, 12, "middle", weight="bold")
    b += line(20, 72, 700, 72, "#111")
    for r, row in enumerate(rows):
        yy = 100 + 34 * r
        for i, v in enumerate(row):
            b += t(xs[i], yy, v, 13, "middle", "#c4231f" if v == "?" else "#111", "bold" if v == "?" else "normal")
    b += t(30, 180, "Units: GS kt, distance NM, time min, fuel USG.", 11, fill="#444")
    b += t(30, 200, "Departure A at 1520Z. Day VFR. Reserve per CAR 602.88.", 11, fill="#444")
    svg("cpl-nav-log.svg", W, H, b)


crosswind_chart(); density_chart(); landing_table(); nav_log()
text_panel("cpl-taf.svg", "TAF to decode (illustrative — not real data)", [
    "TAF CYXX 091140Z 0912/1012 24012KT P6SM SCT030 BKN080",
    "     TEMPO 0914/0918 5SM -SHRA BKN025",
    "     FM091900 30020G30KT P6SM SCT035",
    "     BECMG 0922/0924 32010KT",
    "     FM100300 VRB03KT 2SM BR OVC004",
    "     PROB30 1006/1010 1/2SM FG VV002",
    "     RMK NXT FCST BY 091500Z",
])
text_panel("cpl-metars.svg", "METARs to compare (illustrative — not real data)", [
    "METAR CYAA 091600Z 27008KT 15SM FEW040 BKN110 18/06 A3001",
    "METAR CYBB 091600Z 09012KT 2SM -RA BR OVC007 08/07 A2968",
    "METAR CYCC 091600Z 34018G28KT 6SM -SHSN BKN025 M02/M06 A2987",
    "SPECI CYDD 091612Z 00000KT 1/4SM FZFG VV001 M04/M04 A3012",
], W=720, size=13)
print("ok")


# ================================================================ batch 7
def airspace_section():
    W, H = 760, 470
    x0 = 40
    nm = lambda d: x0 + d * 19  # 35 NM -> 705
    ft = lambda a: 430 - a / 20000 * 380  # 0..20000 ft
    b = t(W / 2, 22, "Airspace cross-section east of a major airport (illustration). Aerodrome elevation 800 ft ASL.", 12, "middle", weight="bold")
    def box(d1, d2, a1, a2, fill, stroke):
        return f'<rect x="{nm(d1):.1f}" y="{ft(a2):.1f}" width="{nm(d2)-nm(d1):.1f}" height="{ft(a1)-ft(a2):.1f}" fill="{fill}" stroke="{stroke}" stroke-width="1.5"/>'
    b += box(0, 35, 18000, 20000, "#f2e6f7", "#8a4fb0")
    b += box(0, 35, 12500, 18000, "#e6f2e6", "#3a8a3a")
    b += box(0, 7, 0, 12500, "#cfe0f7", "#1f4fd1")
    b += box(7, 15, 2300, 12500, "#cfe0f7", "#1f4fd1")
    b += box(15, 35, 4500, 12500, "#fdf0cf", "#b07a00")
    b += box(7, 35, 1500, 2300, "#eeeeee", "#888")
    b += box(15, 35, 2300, 4500, "#eeeeee", "#888")
    b += t(nm(17.5), ft(19000) + 4, "CLASS A (18 000 ft and above)", 12, "middle", "#8a4fb0", "bold")
    b += t(nm(17.5), ft(15250) + 4, "CLASS B  12 500 – 18 000 ASL", 12, "middle", "#3a8a3a", "bold")
    b += t(nm(3.5), ft(6500), "CLASS C", 12, "middle", "#1f4fd1", "bold")
    b += t(nm(3.5), ft(6500) + 15, "SFC–12 500", 10, "middle", "#1f4fd1")
    b += t(nm(11), ft(7500), "CLASS C", 12, "middle", "#1f4fd1", "bold")
    b += t(nm(11), ft(7500) + 15, "2 300–12 500", 10, "middle", "#1f4fd1")
    b += t(nm(25), ft(8500), "CLASS D", 12, "middle", "#b07a00", "bold")
    b += t(nm(25), ft(8500) + 15, "4 500–12 500", 10, "middle", "#b07a00")
    b += t(nm(25), ft(3400) + 4, "CLASS E", 11, "middle", "#555", "bold")
    b += t(nm(11), ft(1900) + 4, "CLASS E", 10, "middle", "#555", "bold")
    b += t(nm(21), ft(700) + 4, "CLASS G (below 1 500 ASL)", 10, "middle", "#555")
    b += line(x0, ft(0), nm(35), ft(0), "#111", 2)
    for d in [0, 7, 15, 35]:
        b += line(nm(d), ft(0), nm(d), ft(0) + 6, "#111")
        b += t(nm(d), ft(0) + 20, f"{d} NM", 10, "middle")
    for a in [1500, 2300, 4500, 12500, 18000]:
        b += t(nm(35) + 6, ft(a) + 4, f"{a:,}".replace(",", " "), 10, "start", "#444")
    b += t(W - 12, ft(0) + 20, "ft ASL", 10, "end", "#444")
    svg("cpl-airspace-section.svg", W, H, b)


def cruise_table():
    W, H = 680, 300
    b = t(W / 2, 26, "Cruise performance (standard temperature, max weight, mixture leaned per POH)", 12, "middle", weight="bold")
    hdr = ["Pressure altitude", "% power", "TAS (kt)", "Fuel flow (USG/h)"]
    rows = [("4 000 ft", "65%", "128", "9.6"), ("4 000 ft", "55%", "117", "8.3"),
            ("8 000 ft", "65%", "134", "9.6"), ("8 000 ft", "55%", "121", "8.3"),
            ("12 000 ft", "65%", "139", "9.6"), ("12 000 ft", "55%", "125", "8.3")]
    xs = [140, 290, 420, 560]
    b += f'<rect x="40" y="40" width="600" height="{28*(len(rows)+1)+8}" fill="none" stroke="#111"/>'
    for i, h in enumerate(hdr):
        b += t(xs[i], 62, h, 12, "middle", weight="bold")
    for r, row in enumerate(rows):
        yy = 92 + 28 * r
        b += line(40, yy - 20, 640, yy - 20, "#bbb")
        for i, v in enumerate(row):
            b += t(xs[i], yy, v, 12, "middle")
    b += t(44, 290 - 12, "Usable fuel 48 USG. Fuel flows include no allowance for climb, taxi or reserve.", 11, fill="#444")
    svg("cpl-cruise-table.svg", W, H, b)


def lapse_diagram():
    W, H = 600, 460
    x0, y0, x1, y1 = 70, 410, 570, 50
    tmin, tmax, hmin, hmax = -5, 30, 0, 12000
    X = lambda tc: x0 + (tc - tmin) / (tmax - tmin) * (x1 - x0)
    Y = lambda h: y0 - (h - hmin) / (hmax - hmin) * (y0 - y1)
    b = t(W / 2, 24, "Temperature sounding (illustration) — environmental lapse rate", 13, "middle", weight="bold")
    for tc in range(-5, 31, 5):
        b += line(X(tc), y0, X(tc), y1, "#e6e6e6") + t(X(tc), y0 + 16, str(tc), 10, "middle")
    for h in range(0, 12001, 1000):
        b += line(x0, Y(h), x1, Y(h), "#e6e6e6")
        if h % 2000 == 0:
            b += t(x0 - 6, Y(h) + 4, f"{h:,}".replace(",", " "), 10, "end")
    env = [(24, 0), (13.5, 3000), (15.5, 5000), (1.5, 12000)]
    pts = " ".join(f"{X(a):.1f},{Y(h):.1f}" for a, h in env)
    b += f'<polyline points="{pts}" fill="none" stroke="#c4231f" stroke-width="3"/>'
    for a, h in env:
        b += f'<circle cx="{X(a):.1f}" cy="{Y(h):.1f}" r="3.5" fill="#c4231f"/>'
        b += t(X(a) + 6, Y(h) - 4, f"{a:g} °C at {h:,} ft".replace(",", " "), 10, "start", "#c4231f")
    # DALR reference from 24C at SFC
    b += line(X(24), Y(0), X(24 - 3 * 9), Y(9000), "#1f4fd1", 1.5, "6 4")
    b += t(X(24 - 3 * 9) + 4, Y(9000) - 4, "Dry adiabatic (3 °C/1 000 ft)", 10, "start", "#1f4fd1")
    b += line(x0, y0, x1, y0, "#111", 1.5) + line(x0, y0, x0, y1, "#111", 1.5)
    b += t((x0 + x1) / 2, y0 + 36, "Temperature (°C)", 12, "middle")
    b += f'<text x="20" y="{(y0+y1)/2}" font-size="12" text-anchor="middle" transform="rotate(-90 20 {(y0+y1)/2})">Height (ft AGL)</text>'
    b += t(x1, y1 + 14, "Surface dew point: +16 °C", 11, "end", "#111", "bold")
    svg("cpl-lapse-diagram.svg", W, H, b)


airspace_section(); cruise_table(); lapse_diagram()
