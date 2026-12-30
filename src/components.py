"""Shared SVG components. Values are examples for the standalone drawings.
The live card updates elements by id and translates labels with data-i18n.
"""

import re

V = dict(  # example values (winter day)
    outdoor=-3.0,
    heatstop=17,
    brine_in=2.1,
    brine_out=-1.4,
    brine_pwm=65,
    t1=38.2,
    t2=33.5,
    target=39.0,
    t3=48.0,
    hot_gas=72.0,
    integral=-120,
    current=6.2,
    power=1.85,
    power_max=3,
    mode="Auto",
    supply_pwm=40,
    compressor=True,
    aux3=False,
    aux6=False,
    valve="CO",
    room=21.3,
    sp_sensor=21.5,
    sp_active=21.5,
    sp_fallback=20.0,
    room_factor=3,
)

STOPS = [
    (-5, (37, 99, 235)),
    (5, (6, 182, 212)),
    (20, (34, 197, 94)),
    (35, (234, 179, 8)),
    (45, (249, 115, 22)),
    (55, (220, 38, 38)),
]


def tcol(t):
    """-5 C blue -> 5 cyan -> 20 green -> 35 yellow -> 45 orange -> 55 red, linear in between."""
    if t <= STOPS[0][0]:
        c = STOPS[0][1]
    elif t >= STOPS[-1][0]:
        c = STOPS[-1][1]
    else:
        for (a, ca), (b, cb) in zip(STOPS, STOPS[1:]):
            if a <= t <= b:
                f = (t - a) / (b - a)
                c = tuple(round(x + (y - x) * f) for x, y in zip(ca, cb))
                break
    return "#%02x%02x%02x" % c


OFF = "#c4c7cc"
o = []


def A(s):
    o.append(s)


# shared state of the example values
co = V["valve"] == "CO"
on = V["compressor"]
bi, bo = tcol(V["brine_in"]), tcol(V["brine_out"])
hot, ret = tcol(V["t1"]), tcol(V["t2"])
aux_kw = (3 if V["aux3"] else 0) + (6 if V["aux6"] else 0)

# MDI icons (Apache 2.0)
MDI_HOME_THERMOMETER_OUTLINE = (
    "M19 8C20.11 8 21 8.9 21 10V16.76C21.61 17.31 22 18.11 22 19C22 20.66 20.66 22 19 22C17.34 22 16 "
    "20.66 16 19C16 18.11 16.39 17.31 17 16.76V10C17 8.9 17.9 8 19 8M19 9C18.45 9 18 9.45 18 10V11H20V10C20 "
    "9.45 19.55 9 19 9M12 5.69L7 10.19V18H14.1L14 19L14.1 20H5V12H2L12 3L16.4 6.96C15.89 7.4 15.5 7.97 "
    "15.25 8.61L12 5.69Z"
)
MDI_THERMOSTAT = (
    "M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 "
    "19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 "
    "0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 "
    "2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z"
)

MDI_ACCESS_POINT = "M4.93,4.93C3.12,6.74 2,9.24 2,12C2,14.76 3.12,17.26 4.93,19.07L6.34,17.66C4.89,16.22 4,14.22 4,12C4,9.79 4.89,7.78 6.34,6.34L4.93,4.93M19.07,4.93L17.66,6.34C19.11,7.78 20,9.79 20,12C20,14.22 19.11,16.22 17.66,17.66L19.07,19.07C20.88,17.26 22,14.76 22,12C22,9.24 20.88,6.74 19.07,4.93M7.76,7.76C6.67,8.85 6,10.35 6,12C6,13.65 6.67,15.15 7.76,16.24L9.17,14.83C8.45,14.11 8,13.11 8,12C8,10.89 8.45,9.89 9.17,9.17L7.76,7.76M16.24,7.76L14.83,9.17C15.55,9.89 16,10.89 16,12C16,13.11 15.55,14.11 14.83,14.83L16.24,16.24C17.33,15.15 18,13.65 18,12C18,10.35 17.33,8.85 16.24,7.76M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10Z"
MDI_ACCESS_POINT_OFF = "M20.84 22.73L12.1 14C12.06 14 12.03 14 12 14C10.9 14 10 13.11 10 12C10 11.97 10 11.94 10 11.9L8.4 10.29C8.15 10.81 8 11.38 8 12C8 13.11 8.45 14.11 9.17 14.83L7.76 16.24C6.67 15.15 6 13.65 6 12C6 10.83 6.34 9.74 6.93 8.82L5.5 7.37C4.55 8.67 4 10.27 4 12C4 14.22 4.89 16.22 6.34 17.66L4.93 19.07C3.12 17.26 2 14.76 2 12C2 9.72 2.77 7.63 4.06 5.95L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M15.93 12.73L17.53 14.33C17.83 13.61 18 12.83 18 12C18 10.35 17.33 8.85 16.24 7.76L14.83 9.17C15.55 9.89 16 10.89 16 12C16 12.25 15.97 12.5 15.93 12.73M19.03 15.83L20.5 17.28C21.44 15.75 22 13.94 22 12C22 9.24 20.88 6.74 19.07 4.93L17.66 6.34C19.11 7.78 20 9.79 20 12C20 13.39 19.65 14.7 19.03 15.83Z"

# Operating mode (esphome-thermia setting_main_mode): one icon per mode (MDI power-standby, thermostat-auto, heat-pump,
# heating-coil, water-boiler, cog for anything else); card.js shows the current one.
MDI_MODES = dict(
    off="M13,3H11V13H13V3M17.83,5.17L16.41,6.59C18.05,7.91 19,9.9 19,12A7,7 0 0,1 12,19C8.14,19 5,15.88 5,12C5,9.91 5.95,7.91 7.58,6.58L6.17,5.17C2.38,8.39 1.92,14.07 5.14,17.86C8.36,21.64 14.04,22.1 17.83,18.88C19.85,17.17 21,14.65 21,12C21,9.37 19.84,6.87 17.83,5.17Z",
    auto="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z",
    heatpump="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M12.75 7.08C13.57 7.2 14.32 7.5 14.95 8L12.75 10.19V7.08M11.25 7.08V10.19L9.05 8C9.68 7.5 10.43 7.2 11.25 7.08M8 9.05L10.19 11.25H7.08C7.2 10.43 7.5 9.68 8 9.05M7.08 12.75H10.19L8 14.95C7.5 14.32 7.2 13.57 7.08 12.75M11.25 16.92C10.43 16.8 9.68 16.5 9.05 16L11.25 13.81V16.92M12 13C11.45 13 11 12.55 11 12S11.45 11 12 11 13 11.45 13 12 12.55 13 12 13M12.75 16.92V13.81L14.95 16C14.32 16.5 13.57 16.8 12.75 16.92M16 14.95L13.81 12.75H16.92C16.8 13.57 16.5 14.32 16 14.95M13.81 11.25L16 9.05C16.5 9.69 16.8 10.44 16.92 11.25H13.81Z",
    heater="M19 17C20.21 17 22 16.2 22 14S20.21 11 19 11H17V9H19C21.2 9 22 7.21 22 6C22 3.8 20.21 3 19 3H17V2H16V3H8V2H7V3H2V5H7V7H5C3.79 7 2 7.8 2 10S3.79 13 5 13H7V15H5C3.79 15 2 15.8 2 18S3.79 21 5 21H7V22H8V21H16V22H17V21H22V19H17V17H19M19 13C19.45 13 20 13.19 20 14S19.45 15 19 15H17V13H19M16 11H8V9H16V11M19 5C19.45 5 20 5.2 20 6C20 6.45 19.81 7 19 7H17V5H19M8 5H16V7H8V5M5 11C4.55 11 4 10.81 4 10S4.55 9 5 9H7V11H5M8 13H16V15H8V13M5 19C4.55 19 4 18.81 4 18S4.55 17 5 17H7V19H5M16 19H8V17H16V19Z",
    hotwater="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z",
    other="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z",
)


def chevron(x, y, ang, circuit, color="#ffffff"):
    A(
        f'<path data-circuit="{circuit}" d="M-5,-5 L5,0 L-5,5" transform="translate({x},{y}) rotate({ang})" fill="none" '
        f'stroke="{color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
    )


def pump(gid, x, y, on, label, pwm_id, pwm, side=None):
    """Circulation pump: white disc with a 4-vane impeller; the impeller spins while the pump runs.
    The label and speed go above the pump, "below" it, or to its "left" / "right" (for a pump on a vertical pipe)."""
    vanes = "".join(
        f'<path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate({k * 90})"/>' for k in range(4)
    )
    A(
        f'<g id="{gid}" transform="translate({x},{y})"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>'
        f'<g id="st-{gid}" class="impeller{" spin" if on else ""}" fill="{"#1a73e8" if on else "#9aa0a6"}">{vanes}'
        '<circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>'
    )
    if not label:
        return
    if side in (None, "below"):
        ly, vy = (y - 40, y - 24) if side is None else (y + 36, y + 52)
        A(f'<text x="{x}" y="{ly}" text-anchor="middle" class="lbl">{label}</text>')
        A(f'<text id="{pwm_id}" x="{x}" y="{vy}" text-anchor="middle" class="val">{pwm} %</text>')
    else:
        lx, anchor = (x - 26, "end") if side == "left" else (x + 26, "start")
        A(f'<text x="{lx}" y="{y-4}" text-anchor="{anchor}" class="lbl">{label}</text>')
        A(f'<text id="{pwm_id}" x="{lx}" y="{y+14}" text-anchor="{anchor}" class="val">{pwm} %</text>')


def header(w, h, floor_up=False):
    """<svg>, styles, patterns; floor_up: the floor coil is fed from the bottom (T1 at the bottom of the gradient)."""
    A(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" '
        'font-family="Helvetica, Arial, sans-serif" font-size="13">'
    )
    y1, y2 = ("1", "0") if floor_up else ("0", "1")
    A(f"""<defs>
  <style>
    .pipe{{fill:none;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}}
    .ref{{fill:none;stroke-width:10;stroke-linecap:round;stroke-linejoin:round}}
    .lbl{{fill:#5f6368;font-size:12px}}
    .val{{fill:#202124;font-size:14px;font-weight:bold}}
    .title{{fill:#202124;font-size:14px;font-weight:bold}}
    .tag{{font-size:11px;font-weight:bold}}
    .sig{{fill:none;stroke:#9aa0a6;stroke-width:1.5;stroke-dasharray:5 4}}
    .spin{{transform-box:fill-box;transform-origin:center;animation:th-spin 2s steps(60) infinite}}
    .impeller.spin{{animation:th-spin 1.6s steps(48) infinite}}
    @keyframes th-spin{{to{{transform:rotate(360deg)}}}}
    .flow{{fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;pointer-events:none;display:none}}
    .flow.run{{display:inline}}
    .flow.liquid{{stroke-opacity:.55;stroke-width:3;stroke-dasharray:10 14;animation:th-flow24 1.4s linear infinite}}
    .flow.liquid.thin{{stroke-width:2}}
    .core{{fill:none;stroke:#fff;stroke-width:5;pointer-events:none}}
    .flow.gas{{stroke-width:4;stroke-dasharray:0 9;animation:th-flow9 .4s linear infinite}}
    .flow.rev{{animation-direction:reverse}}
    @keyframes th-flow24{{to{{stroke-dashoffset:-24}}}}
    @keyframes th-flow9{{to{{stroke-dashoffset:-9}}}}
  </style>
  <pattern id="soil" width="16" height="16" patternUnits="userSpaceOnUse">
    <rect width="16" height="16" fill="#a47551"/><circle cx="4" cy="5" r="1.4" fill="#8a5f3e"/>
    <circle cx="12" cy="11" r="1.1" fill="#8a5f3e"/></pattern>
  <linearGradient id="grad-floor" x1="0" y1="{y1}" x2="0" y2="{y2}">
    <stop id="grad-floor-in" offset="0" stop-color="{tcol(V["t1"]) if V["valve"] == "CO" else OFF}"/>
    <stop id="grad-floor-out" offset="1" stop-color="{tcol(V["t2"]) if V["valve"] == "CO" else OFF}"/>
  </linearGradient>
</defs>""")
    A(f'<rect width="{w}" height="{h}" fill="#f1f3f4"/>')


def outdoor():
    A('<g id="outdoor">')
    A('<circle cx="40" cy="38" r="14" fill="#fbbc04"/>')
    A(
        '<path d="M30,62 a12,12 0 0 1 7,-21 a16,16 0 0 1 29,4 a10,10 0 0 1 2,20 h-34 a9,9 0 0 1 -4,-3 z" '
        'fill="#ffffff" stroke="#9aa0a6" stroke-width="1.5"/>'
    )
    A('<text x="84" y="34" class="lbl">Zewnętrzna</text>')
    A(
        f'<text id="val-outdoor" x="84" y="56" font-size="20" font-weight="bold" fill="{tcol(V["outdoor"])}">'
        f'{V["outdoor"]:.0f} °C</text>'
    )
    A("</g>")
    # heat stop: above this outdoor temperature the pump does not heat (outside the group: its own click area)
    A(
        f'<text id="val-heatstop" x="84" y="76" class="lbl" font-size="11">'
        f'<tspan data-i18n="heatstop">stop CO</tspan> ≥ <tspan id="val-heatstop-temp">{V["heatstop"]:.0f} °C</tspan></text>'
    )


def serpentine(x_in, x_near, x_far):
    """4 horizontal runs y=200..280 joined by equal U-turns; enters and leaves at x_in on the outer side."""
    r = 80 / 6  # half the row spacing
    sweep_far, sweep_near = (1, 0) if x_far > x_in else (0, 1)
    return (
        f"M{x_in},200 H{x_far} a{r},{r} 0 0 {sweep_far} 0,{2*r:.2f} H{x_near} a{r},{r} 0 0 {sweep_near} 0,{2*r:.2f} "
        f"H{x_far} a{r},{r} 0 0 {sweep_far} 0,{2*r:.2f} H{x_in}"
    )


def evaporator():
    """Drawn upright at x=325..375, y=170..310; brine enters at (325,200) and leaves at (325,280)."""
    A(
        f'<rect id="evaporator" x="325" y="170" width="50" height="140" rx="10" fill="{tcol(V["brine_in"])}" '
        'fill-opacity="0.25" stroke="#5f6368" stroke-width="1.5"/>'
    )


def condenser():
    """Drawn upright at x=565..615, y=170..310; heating water leaves at (615,200) and returns at (615,280)."""
    A(
        f'<rect id="condenser" x="565" y="170" width="50" height="140" rx="10" fill="{tcol(V["t1"])}" '
        'fill-opacity="0.25" stroke="#5f6368" stroke-width="1.5"/>'
    )


def coil_evaporator():
    A(
        f'<path id="coil-evaporator" d="{serpentine(325, 345, 358)}" fill="none" stroke="{bi}" stroke-width="4" stroke-linejoin="round"/>'
    )


def coil_condenser():
    A(
        f'<path id="coil-condenser" d="{serpentine(615, 595, 582)}" fill="none" stroke="{tcol(V["t1"])}" stroke-width="4" stroke-linejoin="round"/>'
    )


def compressor(x, y):
    A(
        f'<g id="compressor" transform="translate({x},{y})">'
        f'<circle id="st-compressor-disc" r="24" fill="{"#7cb342" if on else "#bdc1c6"}" stroke="#ffffff" stroke-width="3"/>'
        f'<g id="compressor-fan" class="fan{" spin" if on else ""}" fill="#ffffff">'
        + "".join(
            f'<path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate({k * 45})"/>' for k in range(8)
        )
        + '<circle r="3.5" fill="#ffffff"/></g></g>'
    )


def expansion_valve(transform):
    A(
        f'<g id="expansion-valve" transform="{transform}"><rect x="-16" y="-9" width="32" height="18" rx="4" '
        'fill="#e8eaed" stroke="#5f6368" stroke-width="1.5"/><path d="M-9,-9 V9 M9,-9 V9" stroke="#9aa0a6"/></g>'
    )


def compressor_chip(cx, y):
    """Compressor ON/OFF chip, 116 x 20, top at y."""
    A(
        f'<rect id="st-compressor-bg" x="{cx-58}" y="{y}" width="116" height="20" rx="10" fill="{"#e6f4ea" if on else "#f1f3f4"}"/>'
    )
    A(
        f'<text id="st-compressor" x="{cx}" y="{y+14}" text-anchor="middle" class="tag" fill="{"#137333" if on else "#5f6368"}">'
        f'{"SPRĘŻARKA ON" if on else "SPRĘŻARKA OFF"}</text>'
    )


def hot_gas_value(x, y):
    """Hot gas temperature, just over the discharge pipe."""
    A(
        f'<text id="val-hot-gas" x="{x}" y="{y}" text-anchor="middle" class="val" fill="{tcol(V["hot_gas"])}">'
        f'{V["hot_gas"]:.0f} °C</text>'
    )


def mode_icon(cx, cy, r, fs=13, inline=False):
    """Operating mode: a coloured disc with the icon of every mode (card.js shows the current one).
    The 'Tryb pracy' label and the mode (font size fs) go under the disc."""
    A('<g id="mode">')
    A(f'<circle id="ic-mode-bg" cx="{cx}" cy="{cy}" r="{r}" fill="#e8f0fe"/>')
    s = r * 1.2 / 24
    A(f'<g id="ic-mode" transform="translate({cx - 12 * s:g},{cy - 12 * s:g}) scale({s:g})" fill="#1a73e8">')
    for k, d in MDI_MODES.items():
        A(f'<path id="ic-mode-{k}" d="{d}"{"" if k == "auto" else " display=\"none\""}/>')
    A("</g>")
    tx, ty = (cx + 69, cy - 5) if inline else (cx, cy + r + 18)
    A(f'<text x="{tx}" y="{ty}" text-anchor="middle" class="lbl" font-size="11">Tryb pracy</text>')
    A(
        f'<text id="val-mode" x="{tx}" y="{ty + 4 + fs}" text-anchor="middle" class="val" font-size="{fs}">'
        f'{V["mode"]}</text>'
    )
    A("</g>")


def heater(transform, kw_x, kw_y, anchor="middle"):
    """Electric aux heaters (3 + 6 kW) in the supply line: heater icon, total power next to it."""
    A(
        f'<g id="heater"{f' transform="{transform}"' if transform else ""}>'
        '<rect x="648" y="187" width="28" height="26" rx="5" fill="#ffffff" stroke="#5f6368" stroke-width="1.8"/>'
        f'<path id="st-heater-coil" d="M651,200 l3,-7 l3.5,14 l3.5,-14 l3.5,14 l3.5,-14 l3,7" fill="none" '
        f'stroke="{"#ea4335" if aux_kw else "#9aa0a6"}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g>'
    )
    A(
        f'<text id="val-aux" x="{kw_x}" y="{kw_y}" text-anchor="{anchor}" class="tag" font-size="12" '
        f'fill="{"#c5221f" if aux_kw else "#80868b"}">{aux_kw} kW</text>'
    )


def temp_label(lbl_id, val_id, x, y, label, t):
    A(
        f'<text id="{lbl_id}" x="{x}" y="{y}" class="lbl">{label}</text><text id="{val_id}" x="{x+18}" y="{y}" class="val" '
        f'fill="{tcol(t)}">{t:.1f} °C</text>'
    )


def three_way_valve(transform):
    """Inlet on the left, heating (CO) out on the right, hot water (CWU) out at the bottom - before `transform`."""
    A(
        f'<g id="valve" transform="{transform}">'
        '<path d="M-12,-10 L0,0 L-12,10 Z" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>'
        f'<path id="st-valve-co" d="M12,-10 L0,0 L12,10 Z" fill="{hot if co else "#ffffff"}" stroke="#5f6368" stroke-width="2"/>'
        f'<path id="st-valve-cwu" d="M-10,12 L0,0 L10,12 Z" fill="{"#ffffff" if co else hot}" stroke="#5f6368" stroke-width="2"/></g>'
    )


def valve_chip(x, y, lbl_x, lbl_y, lbl_anchor="middle", arrow="→"):
    """'→ CO' chip, 60 x 20 with its top-left corner at (x, y), and the 'zawór 3D' label."""
    A(
        f'<rect id="st-valve-bg" x="{x}" y="{y}" width="60" height="20" rx="10" fill="{"#fce8e6" if co else "#e8f0fe"}"/>'
    )
    A(
        f'<text id="st-valve" x="{x+30}" y="{y+14}" text-anchor="middle" class="tag" fill="{"#c5221f" if co else "#1a73e8"}">'
        f'{arrow} {V["valve"]}</text>'
    )
    A(f'<text x="{lbl_x}" y="{lbl_y}" text-anchor="{lbl_anchor}" class="lbl" font-size="11">zawór 3D</text>')


def floor_coil(box_x, box_y, box_h, x_in, x_turn, x_far, top, bottom, n_rows, from_bottom=False):
    """Underfloor heating (CO): a meander of n_rows runs between `top` and `bottom`, starting at x_in."""
    A(f'<rect x="{box_x}" y="{box_y}" width="104" height="{box_h}" rx="8" fill="#ffffff" stroke="#dadce0"/>')
    A(f'<text x="{box_x+52}" y="{box_y-8}" text-anchor="middle" class="title">CO</text>')
    r = (bottom - top) / (n_rows - 1) / 2
    step = -2 * r if from_bottom else 2 * r
    sweep_far, sweep_near = (0, 1) if from_bottom else (1, 0)
    d = f"M{x_in},{bottom if from_bottom else top} H{x_far}"
    for k in range(n_rows - 1):
        d += (
            f" a{r:.2f},{r:.2f} 0 0 {sweep_far} 0,{step:.2f} H{x_turn}"
            if k % 2 == 0
            else f" a{r:.2f},{r:.2f} 0 0 {sweep_near} 0,{step:.2f} H{x_far}"
        )
    return d


def tank(x, y, h, coil_d, labels):
    """Hot water tank (CWU), 90 wide; coil_d = (back, front) paths of the helical coil."""
    A('<g id="tank">')
    A(f'<rect x="{x}" y="{y}" width="90" height="{h}" rx="32" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>')
    A(
        f'<rect id="fill-tank" x="{x+3}" y="{y+3}" width="84" height="{h-6}" rx="29" fill="{tcol(V["t3"])}" opacity="0.18"/>'
    )
    back, front = coil_d
    A(
        f'<g id="pipe-cwu-coil" fill="none" stroke="{OFF if co else hot}" stroke-width="3.5" stroke-linecap="round">'
        f'<path d="{back}" stroke-opacity="0.45"/><path d="{front}"/></g>'
    )
    labels()
    A("</g>")


def helix(cx, y0, turns=6, rx=20, ry=6, pitch=11):
    """Helical coil: front half-turns drawn solid, back half-turns lighter, like a spring seen from the side.
    Returns (back, front-turns) paths; the caller adds the inlet / outlet."""
    back = "".join(
        f"M{cx + rx},{y0 + k * pitch + pitch / 2:.1f} A{rx},{ry} 0 0 0 {cx - rx},{y0 + (k + 1) * pitch:.1f} "
        for k in range(turns)
    )
    front = "".join(
        f"M{cx - rx},{y0 + k * pitch} A{rx},{ry} 0 0 0 {cx + rx},{y0 + k * pitch + pitch / 2:.1f} "
        for k in range(turns)
    )
    return back, front


# Static labels -> data-i18n keys (Polish text is the default content; card.js swaps it for the chosen language).
I18N_KEYS = {
    "Zewnętrzna": "outdoor",
    "Dolne źródło": "ground",
    "Pompa DŹ": "brine_pump",
    "DŹ wejście": "brine_in",
    "DŹ wyjście": "brine_out",
    "Pompa ciepła": "heat_pump",
    "parownik": "evaporator",
    "skraplacz": "condenser",
    "zawór rozprężny": "expansion_valve",
    "Prąd": "current",
    "Integral": "integral",
    "Zasilanie zadana": "supply_target",
    "Pompa obiegu": "supply_pump",
    "Pompa systemu": "system_pump",
    "Pompa": "pump",
    "systemu": "system",
    "Bufor": "buffer",
    "Zasilanie": "supply",
    "Zadana CO": "target",
    "Temperatura (°C)": "legend",
    "zawór 3D": "valve",
    "CO": "heating",
    "CWU": "hot_water",
    "zadana": "setpoint",
    "Aktywna (r03)": "active_target",
    "Awaryjna (r32)": "fallback_target",
    "Waga temp. pok.": "room_factor",
    "Kolor = temperatura": "legend",
    "Pobór mocy": "power",
    "Tryb pracy": "mode",
    "nieaktywna gałąź": "inactive",
}


def _tag(m):
    attrs, text = m.group(1), m.group(2)
    key = I18N_KEYS.get(text)
    if key:
        attrs += f' data-i18n="{key}"'
    if 'class="val"' in attrs or 'id="val-' in attrs:
        attrs = re.sub(r' fill="(#[0-9a-f]{6})"', r' style="fill:\1"', attrs)
    return f"<text{attrs}>{text}</text>"


# Flow animation over the pipes (paths are drawn in the direction of flow): the liquids (brine, heating water) get
# slow soft dashes; the refrigerant pipes are hollow tubes (outline = temperature colour, core-<id> inside) with fast
# dots of the pipe's colour. Overlay ids: flow-<id>; class "run" shows them (card.js).
FLOW_LIQUID = {
    "pipe-borehole-down",
    "pipe-borehole-up",
    "pipe-brine-in",
    "pipe-brine-out",
    "pipe-supply",
    "pipe-co-supply",
    "pipe-cwu-supply",
    "pipe-co-return",
    "pipe-cwu-return",
    "pipe-return",
    "pipe-sys-supply",
    "pipe-sys-return",
}
FLOW_THIN = {"coil-evaporator", "coil-condenser", "pipe-floor"}
FLOW_REVERSED = {"coil-condenser"}  # drawn from the outlet to the inlet
FLOW_REF = {"ref-suction", "ref-discharge", "ref-liquid", "ref-expanded"}


def add_flows():
    for i, s in enumerate(o):
        m = re.match(r'<path id="([\w-]+)"[^>]*?\sd="([^"]+)"', s)
        if not m:
            continue
        pid, d = m.groups()
        run = (
            " run"
            if ('stroke="url(#grad-floor)"' in s and co) or ("url(" not in s and f'stroke="{OFF}"' not in s)
            else ""
        )

        def ov(prefix, cls, extra=""):
            return f'<path id="{prefix}-{pid}" class="flow {cls}{run}" d="{d}"{extra}/>'

        if pid in FLOW_LIQUID or pid in FLOW_THIN:
            cls = "liquid" + (" thin" if pid in FLOW_THIN else "") + (" rev" if pid in FLOW_REVERSED else "")
            o[i] = s + ov("flow", cls)
        elif pid in FLOW_REF:
            stroke = re.search(r'stroke="([^"]+)"', s).group(1)
            o[i] = s + f'<path id="core-{pid}" class="core" d="{d}"/>' + ov("flow", "gas", f' style="stroke:{stroke}"')


def render(layout, buffered):
    o.clear()
    layout(buffered)
    add_flows()
    svg = "\n".join(o)
    svg = re.sub(r"<text([^>]*)>([^<]*)</text>", _tag, svg)
    svg = re.sub(r'<rect (width="\d+" height="\d+" fill="#f1f3f4")/>', r'<rect class="bg" \1/>', svg, count=1)
    svg = re.sub(r'<rect ([^>]*fill="#ffffff"[^>]*)/>', lambda m: f'<rect class="box" {m.group(1)}/>', svg)
    svg = svg.replace('fill="#f8f9fa"', 'class="panel" fill="#f8f9fa"')
    return svg


FLASH = "M7,2V13H10V22L17,10H13L17,2H7Z"
THERMO = "M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z"
FIRE = "M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2Z"
SNOW = "".join(
    f'<g transform="rotate({k*60} 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>'
    for k in range(6)
)
INTEG = '<path d="M3,3 V21 H21 M6,16 L10,11 L14,14 L20,6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
SINE = '<path d="M2,12 C5,2 9,2 12,12 S19,22 22,12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'


def P(d):
    return f'<path d="{d}" fill="currentColor"/>'


def ic(x, y, size, body, color, op=1):
    A(
        f'<g transform="translate({x},{y}) scale({size/24})" style="color:{color}" color="{color}" opacity="{op}">{body}</g>'
    )


DK = "#202124"
BL = "#1a73e8"


def T(x, y, text, size=12, color=None, anchor="start", bold=False, uid=None):
    attrs = f' id="{uid}"' if uid else ""
    cls = "val" if bold else "lbl"
    fill = f";fill:{color}" if color and color != DK else ""
    A(
        f'<text{attrs} class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}" style="font-size:{size}px{fill}">{text}</text>'
    )


def ref_arrow(x, y, a, key):
    temp = {
        "suction": V["brine_out"] - 4,
        "expanded": V["brine_out"] - 8,
        "liquid": V["t2"],
        "discharge": V["hot_gas"],
    }[key]
    A(
        f'<path data-ref="ref-{key}" d="M-7,-9 L9,0 L-7,9 Z" transform="translate({x},{y}) rotate({a})" fill="{tcol(temp)}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>'
    )


def activity_chip(cx, y):
    A(
        f'<g id="activity" transform="translate({cx},{y})"><rect id="activity-bg" x="-60" width="120" height="24" rx="12" fill="#fff0dc"/>'
    )
    A('<circle id="activity-dot" cx="-48" cy="12" r="3" fill="#994500"/>')
    T(5, 16, "Grzanie CO", 12, None, "middle", True, "activity-text")
    A("</g>")


def buffer_tank(x, y, w, h, phone=False):
    cx, cy = x + w / 2, y + h / 2
    A(
        '<defs><linearGradient id="buffer-gradient" x1="0" y1="0" x2="0" y2="1">'
        f'<stop id="buffer-in" offset="0" stop-color="{hot}"/><stop id="buffer-out" offset="1" stop-color="{ret}"/></linearGradient></defs>'
    )
    A(
        f'<g id="buffer"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>'
    )
    A(f'<rect x="{x+3}" y="{y+3}" width="{w-6}" height="{h-6}" rx="9" fill="url(#buffer-gradient)" opacity=".3"/>')
    T(cx, cy + 5, "Bufor", 16 if phone else 13, None, "middle", True, "lbl-buffer")
    T(cx, cy + 21, "", 18 if phone else 14, None, "middle", True, "val-buffer")
    A("</g>")


def system_pump(x, y, phone=False):
    A('<g id="system">')
    pump("system-pump", x, y, True, None, None, None)
    if phone:
        T(373, 58, "Pompa", 15, anchor="middle")
        T(373, 75, "systemu", 15, anchor="middle")
        T(373, 98, "ON", 18, None, "middle", True, "val-system")
    else:
        T(x, 96, "Pompa systemu", 12, anchor="middle")
        T(x, 112, "ON", 14, None, "middle", True, "val-system")
    A("</g>")


def power_bar(x, y, w):
    A(f'<rect id="power-track" x="{x}" y="{y}" width="{w}" height="6" rx="3" fill="#dadce0"/>')
    A(
        f'<rect id="power-bar" x="{x}" y="{y}" width="{w*V["power"]/V["power_max"]:.1f}" height="6" rx="3" fill="#1a73e8"/>'
    )
