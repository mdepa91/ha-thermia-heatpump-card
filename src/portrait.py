"""Portrait geometry, with optional buffer and system pump."""

from components import (
    A,
    BL,
    DK,
    FIRE,
    FLASH,
    MDI_HOME_THERMOMETER_OUTLINE,
    OFF,
    P,
    SINE,
    SNOW,
    T,
    V,
    activity_chip,
    bi,
    bo,
    buffer_tank,
    chevron,
    co,
    coil_condenser,
    coil_evaporator,
    compressor,
    condenser,
    evaporator,
    expansion_valve,
    floor_coil,
    header,
    heater,
    helix,
    hot,
    hot_gas_value,
    ic,
    mode_icon,
    on,
    outdoor,
    power_bar,
    pump,
    ref_arrow,
    ret,
    system_pump,
    tank,
    tcol,
    three_way_valve,
    valve_chip,
)


def compact_top(ft, buffered):
    A(
        "<style>#val-heatstop{font-size:13px}.lbl{font-size:15px}.val{font-size:18px}.title{font-size:16px}.tag{font-size:13px}</style>"
    )
    A('<g transform="translate(-9,-12)">')
    outdoor()
    A("</g>")
    A('<rect x="5" y="77" width="163" height="151" rx="16" fill="#ffffff" stroke="#9aa0a6" stroke-width="1.5"/>')
    A('<rect id="lcd" x="16" y="87" width="141" height="47" rx="9" fill="#202124"/>')
    A(f'<g id="ic-room" transform="translate(24,98)" fill="#8ab4f8"><path d="{MDI_HOME_THERMOMETER_OUTLINE}"/></g>')
    T(102, 120, f'{V["room"]:.1f}°', 28, "#8ab4f8", "middle", True, "val-room")
    for x, sign, key in [(34, "−", "down"), (139, "+", "up")]:
        A(f'<g id="btn-sp-{key}"><circle cx="{x}" cy="167" r="23" fill="#e8f0fe" stroke="{BL}" stroke-width="1.5"/>')
        T(x, 175, sign, 26, BL, "middle", True)
        A("</g>")
    T(87, 173, f'{V["sp_sensor"]:.1f}°', 19, DK, "middle", True, "val-sp-sensor")
    A('<rect id="st-room-alarm" x="11" y="196" width="151" height="25" rx="12" fill="#e6f4ea"/>')
    T(86, 214, "czujnik OK", 15, "#137333", "middle", True, "st-room-alarm-text")
    if buffered:
        mode_icon(85, 269, 19, fs=15)
        activity_y = 333
    else:
        mode_icon(38, ft + 28, 18, fs=17, inline=True)
        activity_y = ft + 53
    A(f'<g transform="translate(85,{activity_y}) scale(1.17) translate(-85,0)">')
    activity_chip(85, 0)
    A("</g>")
    ic(20, ft + 408, 54, SNOW, BL, 0.18)
    ic(332, ft + 4, 52, P(FIRE), "#e8710a", 0.17)


def compact_panel(y):
    A(
        f'<rect id="target-panel" x="62" y="{y}" width="280" height="124" rx="12" fill="#ffffff" fill-opacity=".92" stroke="#dadce0"/>'
    )
    A(f'<path d="M150,{y+9} v50 M236,{y+9} v50" stroke="#dadce0"/>')
    for x, label, value, unit, key in [
        (106, "Integral", str(V["integral"]), "°C·min", "integral"),
        (193, "Zasilanie", f'{V["t1"]:.1f}', "°C (T1)", "target-now"),
        (290, "Zadana CO", f'{V["target"]:.1f}', "°C", "target"),
    ]:
        T(x, y + 20, label, 15, anchor="middle")
        T(x, y + 42, value, 21, None, "middle", True, "val-" + key)
        T(x, y + 60, unit, 14, anchor="middle")
    A(f'<circle id="comparison-bg" cx="236" cy="{y+36}" r="11" fill="#ffffff"/>')
    T(236, y + 42, "»", 20, "#c65900", "middle", True, "comparison")
    A(f'<path id="metrics-rule" d="M70,{y+68} h264" stroke="#dadce0"/>')
    A(f'<path id="power-rule" d="M182,{y+76} v40" stroke="#dadce0"/>')
    A('<g id="row-current">')
    ic(70, y + 85, 21, SINE, BL)
    T(131, y + 89, "Prąd", 15, anchor="middle")
    T(131, y + 112, f'{V["current"]:.1f} A', 19, DK, "middle", True, "val-current")
    A('</g><g id="row-power">')
    ic(190, y + 85, 21, P(FLASH), BL)
    T(270, y + 86, "Pobór mocy", 15, anchor="middle", uid="lbl-power")
    T(270, y + 107, f'{V["power"]:.2f} kW', 19, DK, "middle", True, "val-power")
    power_bar(218, y + 113, 104)
    A("</g>")


def portrait(buffered):
    ft = 304 if buffered else 244
    H = ft + 584
    header(420, H, floor_up=True)
    A(
        '<defs><linearGradient id="hpbg" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#e3f0fd"/><stop offset=".48" stop-color="#ffffff"/><stop offset="1" stop-color="#fdebdc"/></linearGradient></defs>'
    )
    top = (
        "M6,254 Q6,240 20,240 H150 Q164,240 164,254 V290 Q164,304 178,304" if buffered else f"M6,{ft+14} q0,-14 14,-14"
    )
    A(
        f'<path d="{top} H382 q14,0 14,14 v445 q0,14 -14,14 H20 q-14,0 -14,-14 Z" fill="url(#hpbg)" stroke="#5f6368" stroke-width="2"/>'
    )
    compact_top(ft, buffered)
    d = floor_coil(181, 31, 86, 195, 195, 264, 40, 108, 5, from_bottom=True) + " H285"
    floor = "url(#grad-floor)"
    A(f'<path id="pipe-floor" fill="none" stroke="{floor}" stroke-width="5" stroke-linecap="round" d="{d}"/>')

    def pipe(name, c, d):
        A(f'<path id="pipe-{name}" class="pipe" stroke="{c}" d="{d}"/>')

    vy, ry = ft + 30, ft + 66
    if buffered:
        pipe("sys-supply", hot, "M195,158 V108")
        pipe("sys-return", ret, "M285,40 H309 V132 H260 V158")
        pipe("co-supply", hot if co else OFF, f"M180,{vy-12} V275 H202 V249")
        pipe("co-return", ret if co else OFF, f"M279,158 H410 V{ft-10}")
        buffer_tank(180, 147, 102, 108, True)
        system_pump(309, 81, True)
        chevron(195, 130, -90, "system")
    else:
        pipe("co-supply", hot if co else OFF, f"M180,{vy-12} V138 H195 V108")
        pipe("co-return", ret if co else OFF, f"M285,40 H410 V{ft-10}")
    chevron(180, ft - 10, -90, "co")
    chevron(410, ft - 76, 90, "co-return")
    ty = ft - 132
    cx = 347
    y0 = ty + 51
    back, turns = helix(cx, y0, turns=4)
    front = f"M322,{ty+107} V{y0-6} Q322,{y0} 327,{y0} " + turns + f"M327,{y0+44} L347,{y0+51} V{ty+107}"
    pipe("cwu-supply", OFF if co else hot, f"M192,{vy} H322 V{ty+107}")
    pipe("cwu-return", OFF if co else ret, f"M347,{ty+107} V{ft-10} H410")

    def labels():
        T(cx, ty + 21, "CWU", 16, DK, "middle", True)
        T(cx, ty + 41, f'{V["t3"]:.0f} °C', 19, None, "middle", True, "val-t3")

    tank(302, ty, 107, (back, front), labels)
    pipe("return", ret, f"M410,{ft-10} V{ry} H260 V{ft+140}")
    pipe("supply", hot, f"M180,{ft+140} V{vy+12}")
    chevron(306, ry, 180, "internal")
    chevron(292, vy, 0, "dhw")
    three_way_valve(f"translate(180,{vy}) rotate(-90)")
    valve_chip(204, ft + 39, 244, ft + 20, arrow="↑" if co else "→")
    pump("supply-pump", 260, ft + 91, True, "Pompa obiegu", "val-supply-pwm", V["supply_pwm"], side="right")
    heater(f"translate(180,{ft+80}) rotate(90) translate(-662,-200)", 153, ft + (85 if buffered else 100), "end")
    T(189, ft + 112, f'↑{V["t1"]:.1f}°', 16, bold=True, uid="val-t1")
    T(251, ft + 133, f'{V["t2"]:.1f}°↓', 16, None, "end", True, "val-t2")
    lower_loop(H, ft + 165, ft + 389, ft + 277, 40, 370)


def lower_loop(H, yc, ye, ym, L, R):
    SUP, RET = 180, 260
    A(
        f'<path id="ref-suction" class="ref" stroke="{OFF if not on else tcol(V["brine_out"] - 4)}" d="M290,{ye} H{R} V{ym + 24}"/>'
    )
    A(
        f'<path id="ref-discharge" class="ref" stroke="{OFF if not on else tcol(V["hot_gas"])}" d="M{R},{ym - 24} V{yc} H290"/>'
    )
    A(f'<path id="ref-liquid" class="ref" stroke="{OFF if not on else tcol(V["t2"])}" d="M150,{yc} H{L} V{ym - 16}"/>')
    A(
        f'<path id="ref-expanded" class="ref" stroke="{OFF if not on else tcol(V["brine_out"] - 8)}" d="M{L},{ym + 16} V{ye} H150"/>'
    )
    for x, y, a in (
        (330, ye, 0),
        (R, ye - 60, -90),
        (R, yc + 60, -90),
        (330, yc, 180),
        (110, yc, 180),
        (L, yc + 60, 90),
        (L, ye - 60, 90),
        (110, ye, 0),
    ):
        key = ("discharge" if x > 220 else "liquid") if y < ym else ("suction" if x > 220 else "expanded")
        ref_arrow(x, y, a, key)
    A(f'<g transform="translate(220,{ye}) rotate(-90) translate(-350,-240)">')
    evaporator()
    coil_evaporator()
    A("</g>")
    A(f'<g transform="translate(220,{yc}) rotate(-90) translate(-590,-240)">')
    condenser()
    coil_condenser()
    A("</g>")
    A(
        f'<text x="24" y="{ym}" transform="rotate(-90,24,{ym})" text-anchor="middle" class="lbl" style="font-size:13px">zawór rozprężny</text>'
    )
    T(144, yc + 45, "skraplacz", 14, anchor="middle")
    T(220, ye - 31, "parownik", 14, anchor="middle")
    compressor(R, ym)
    expansion_valve(f"translate({L},{ym}) rotate(90)")
    T(
        260,
        yc + 45,
        "SPRĘŻARKA " + ("ON" if on else "OFF"),
        14,
        "#137333" if on else "#69717c",
        "middle",
        True,
        "st-compressor",
    )
    hot_gas_value(331, yc - 10)
    compact_panel(yc + 53)
    # ---------- ground loop (bottom) ----------
    gy = ye + 45  # bottom of the heat pump frame
    soil = gy + 95
    A(f'<rect x="10" y="{soil}" width="400" height="{H - soil - 10}" rx="6" fill="url(#soil)"/>')
    A(f'<rect x="10" y="{soil - 6}" width="400" height="8" fill="#34a853"/>')
    A(f'<text x="284" y="{soil + 26}" class="title" style="fill:#ffffff">Dolne źródło</text>')
    bottom = H - 36
    A(
        f'<path id="pipe-borehole-up" class="pipe" stroke="{bi}" d="M{RET},{bottom} Q220,{bottom + 24} {SUP},{bottom} V{soil}"/>'
    )
    A(f'<path id="pipe-borehole-down" class="pipe" stroke="{bo}" d="M{RET},{soil} V{bottom}"/>')
    A(f'<path id="pipe-brine-in" class="pipe" stroke="{bi}" d="M{SUP},{soil} V{gy - 20}"/>')
    A(f'<path id="pipe-brine-out" class="pipe" stroke="{bo}" d="M{RET},{gy - 20} V{soil}"/>')
    for x, y, a in ((SUP, soil + 10, -90), (RET, soil + 10, 90), (SUP, gy + 61, -90), (RET, gy + 14, 90)):
        chevron(x, y, a, "brine-in" if a in (-90, 0) else "brine-out")
    pump("brine-pump", SUP, gy + 14, on, "Pompa DŹ", "val-brine-pwm", V["brine_pwm"], side="left")
    A(f'<text x="{SUP - 26}" y="{gy + 58}" text-anchor="end" class="lbl">DŹ wejście</text>')
    A(
        f'<text id="val-brine-in" x="{SUP - 26}" y="{gy + 77}" text-anchor="end" class="val" fill="#006a99">{V["brine_in"]:.1f} °C</text>'
    )
    A(f'<text x="{RET + 20}" y="{gy + 58}" class="lbl">DŹ wyjście</text>')
    A(
        f'<text id="val-brine-out" x="{RET + 20}" y="{gy + 77}" class="val" fill="#075fa9">{V["brine_out"]:.1f} °C</text>'
    )
    A("</svg>")
