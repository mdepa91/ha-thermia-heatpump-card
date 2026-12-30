"""Landscape geometry, with optional buffer and system pump."""

from components import (
    A,
    BL,
    FIRE,
    FLASH,
    INTEG,
    MDI_ACCESS_POINT,
    MDI_ACCESS_POINT_OFF,
    MDI_HOME_THERMOMETER_OUTLINE,
    MDI_THERMOSTAT,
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
    compressor_chip,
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
    temp_label,
    three_way_valve,
    valve_chip,
)


def room(transform):
    """Room sensor panel with the setpoint buttons; drawn at x=1015..1175, y=250..500 before `transform`."""
    A(f'<g id="room" transform="{transform}">')
    A('<rect x="1015" y="250" width="160" height="250" rx="16" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>')
    A('<rect id="lcd" x="1043" y="268" width="109" height="52" rx="7" fill="#202124"/>')
    # MDI home-thermometer-outline: measured room temperature
    A(
        '<g id="ic-room" transform="translate(1048,283) scale(0.92)" fill="#8ab4f8" opacity="0.85">'
        '<title data-i18n="room_temp">Temperatura w pokoju</title>'
        f'<path d="{MDI_HOME_THERMOMETER_OUTLINE}"/></g>'
    )
    A(
        f'<text id="val-room" x="1106" y="304" text-anchor="middle" font-size="24" font-weight="bold" fill="#8ab4f8">'
        f'{V["room"]:.1f}°</text>'
    )
    # setpoint: MDI thermostat, dial about 17 px, under the value
    A(
        '<g id="ic-setpoint" transform="translate(1086.65,366) scale(0.8625)" fill="#1a73e8">'
        '<title data-i18n="setpoint_hint">Temperatura zadana</title>'
        f'<path d="{MDI_THERMOSTAT}"/></g>'
    )
    A(
        '<g id="btn-sp-down" transform="translate(1052,356)"><circle r="19" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/>'
        '<path d="M-6,0 H6" stroke="#1a73e8" stroke-width="2.5" stroke-linecap="round"/></g>'
    )
    # x is 3 px right of the buttons' midpoint: the digits are centred, the ° sticks out to the right
    A(
        f'<text id="val-sp-sensor" x="1100" y="362" text-anchor="middle" class="val" font-size="17">{V["sp_sensor"]:.1f}°</text>'
    )
    A(
        '<g id="btn-sp-up" transform="translate(1142,356)"><circle r="19" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/>'
        '<path d="M-6,0 H6 M0,-6 V6" stroke="#1a73e8" stroke-width="2.5" stroke-linecap="round"/></g>'
    )
    A("<g><style>#val-sp-active,#val-sp-fallback,#val-room-factor{font-size:12px;font-weight:normal}</style>")
    for i, (l, key, vid) in enumerate(
        (("Aktywna (r03)", "sp_active", "val-sp-active"), ("Awaryjna (r32)", "sp_fallback", "val-sp-fallback"))
    ):
        y = 404 + i * 22
        A(
            f'<text x="1027" y="{y}" class="lbl" font-size="11">{l}</text>'
            f'<text id="{vid}" x="1165" y="{y}" text-anchor="end" class="val" font-size="12">{V[key]:.1f} °C</text>'
        )
    A(
        '<text x="1027" y="448" class="lbl" font-size="11">Waga temp. pok.</text>'
        f'<text id="val-room-factor" x="1165" y="448" text-anchor="end" class="val" font-size="12">{V["room_factor"]}</text>'
    )
    A("</g>")
    # transmission to the pump (thermia_room `transmit` switch), left of the alarm chip
    A(
        '<g id="ic-transmit" transform="translate(1021,466) scale(0.833)" fill="#1a73e8">'
        '<title data-i18n="transmit_hint">Nadawanie do pompy (303/304)</title><rect width="24" height="24" fill="transparent"/>'
        f'<path id="ic-transmit-on" d="{MDI_ACCESS_POINT}"/><path id="ic-transmit-off" d="{MDI_ACCESS_POINT_OFF}" display="none"/></g>'
    )
    A('<rect id="st-room-alarm" x="1045" y="466" width="104" height="20" rx="10" fill="#e6f4ea"/>')
    A(
        '<text id="st-room-alarm-text" x="1097" y="480" text-anchor="middle" class="tag" fill="#137333">czujnik OK</text>'
    )
    A("</g>")


def legend(x, y, step=4, inactive_below=False):
    A(f'<text x="{x}" y="{y}" class="lbl" font-size="11">Temperatura (°C)</text>')
    for i in range(61):
        A(f'<rect x="{x + i * step:g}" y="{y + 8}" width="{step}" height="6" fill="{tcol(-5 + i)}"/>')
    for t in (-5, 15, 35, 55):
        A(f'<text x="{x + (t + 5) * step:g}" y="{y + 30}" text-anchor="middle" class="lbl" font-size="10">{t}°</text>')
    px, py = (x, y + 48) if inactive_below else (x + 211, y + 11)
    A(
        f'<path d="M{px},{py} h34" class="pipe" stroke="{OFF}"/><text x="{px + 42}" y="{py + 4}" class="lbl" font-size="11">'
        "nieaktywna gałąź</text>"
    )


def panel():
    A(
        '<rect id="target-panel" x="199" y="388" width="442" height="66" rx="10" fill="#ffffff" fill-opacity=".85" stroke="#dadce0"/>'
    )
    A('<g id="metrics">')
    A('<path d="M286,399 v44" stroke="#dadce0"/>')
    ic(206, 409, 18, INTEG, "#137333")
    ic(292, 409, 18, P(MDI_THERMOSTAT), "#e8710a")
    for x, label, key, val, unit in [
        (230, "Integral", "integral", V["integral"], "°C·min"),
        (314, "Zasilanie", "target-now", V["t1"], "°C (T1)"),
        (389, "Zadana CO", "target", V["target"], "°C"),
    ]:
        T(x, 408, label)
        T(x, 427, val, 16, bold=True, uid="val-" + key)
        T(x, 442, unit, 11)
    T(370, 427, "»", 18, "#c65900", bold=True, uid="comparison")
    A('</g><g id="row-current"><path d="M460,399 v44" stroke="#dadce0"/>')
    ic(466, 409, 18, SINE, BL)
    T(489, 408, "Prąd")
    T(489, 427, V["current"], 16, bold=True, uid="val-current")
    T(489, 442, "A", 11)
    A('</g><g id="row-power"><path d="M533,399 v44" stroke="#dadce0"/>')
    ic(538, 409, 18, P(FLASH), BL)
    T(562, 408, "Pobór mocy", uid="lbl-power")
    T(562, 427, f'{V["power"]} kW', 15, bold=True, uid="val-power")
    power_bar(562, 435, 70)
    A("</g>")


def landscape(buffered):
    W, H = 990, 562
    header(W, H)
    A(
        '<defs><linearGradient id="hpbg"><stop offset="0" stop-color="#e3f0fd"/><stop offset=".45" stop-color="#ffffff"/><stop offset=".6" stop-color="#ffffff"/><stop offset="1" stop-color="#fdebdc"/></linearGradient></defs>'
    )
    A('<rect x="185" y="110" width="470" height="358" rx="12" fill="url(#hpbg)" stroke="#5f6368" stroke-width="2"/>')
    ic(192, 300, 76, SNOW, BL, 0.13)
    ic(588, 298, 76, P(FIRE), "#e8710a", 0.12)
    outdoor()
    A('<path class="sig" d="M160,48 H320 V110"/>')
    A('<rect x="10" y="420" width="165" height="134" rx="6" fill="url(#soil)"/>')
    A('<rect x="10" y="414" width="165" height="8" fill="#34a853"/>')
    A('<text x="82" y="448" class="title" style="fill:#ffffff">Dolne źródło</text>')
    A(f'<path id="pipe-borehole-up" class="pipe" stroke="{bi}" d="M70,530 Q52,550 35,530 V420"/>')
    A(f'<path id="pipe-borehole-down" class="pipe" stroke="{bo}" d="M70,420 V530"/>')
    A(f'<path id="pipe-brine-in" class="pipe" stroke="{bi}" d="M35,420 V200 H255"/>')
    A(f'<path id="pipe-brine-out" class="pipe" stroke="{bo}" d="M255,280 H70 V420"/>')
    for x, y, a in ((35, 500, -90), (70, 500, 90), (35, 320, -90), (120, 200, 0), (130, 280, 180), (70, 370, 90)):
        chevron(x, y, a, "brine-in" if a in (-90, 0) else "brine-out")
    pump("brine-pump", 217, 200, on, "Pompa DŹ", "val-brine-pwm", V["brine_pwm"])
    A('<text x="88" y="228" class="lbl">DŹ wejście</text>')
    A(f'<text id="val-brine-in" x="88" y="244" class="val" fill="#006a99">{V["brine_in"]:.1f} °C</text>')
    A('<text x="88" y="308" class="lbl">DŹ wyjście</text>')
    A(f'<text id="val-brine-out" x="88" y="324" class="val" fill="#075fa9">{V["brine_out"]:.1f} °C</text>')
    A('<g transform="translate(-70,0)">')
    cx, xc = 450, 550
    A(
        f'<path id="ref-suction" class="ref" stroke="{OFF if not on else tcol(V["brine_out"] - 4)}" d="M350,170 V150 H{cx - 24}"/>'
    )
    A(
        f'<path id="ref-discharge" class="ref" stroke="{OFF if not on else tcol(V["hot_gas"])}" d="M{cx + 24},150 H{xc} V170"/>'
    )
    A(f'<path id="ref-liquid" class="ref" stroke="{OFF if not on else tcol(V["t2"])}" d="M{xc},310 V350 H{cx + 16}"/>')
    A(
        f'<path id="ref-expanded" class="ref" stroke="{OFF if not on else tcol(V["brine_out"] - 8)}" d="M{cx - 16},350 H350 V310"/>'
    )
    for x, y, a in ((390, 150, 0), (512, 150, 0), (xc, 330, 90), (502, 350, 180), (390, 350, 180), (350, 330, -90)):
        key = ("suction" if x < cx else "discharge") if y == 150 else ("expanded" if x < cx else "liquid")
        ref_arrow(x, y, a, key)
    evaporator()
    coil_evaporator()
    A('<g transform="translate(-40,0)">')
    condenser()
    coil_condenser()
    A("</g>")
    A('<text x="350" y="374" text-anchor="middle" class="lbl" font-size="10">parownik</text>')
    A(f'<text x="{xc}" y="374" text-anchor="middle" class="lbl" font-size="10">skraplacz</text>')
    compressor(cx, 150)
    expansion_valve(f"translate({cx},350)")
    A(f'<text x="{cx}" y="374" text-anchor="middle" class="lbl" font-size="10">zawór rozprężny</text>')
    compressor_chip(cx, 182)
    hot_gas_value(512, 140)
    mode_icon(cx, 232, 18)
    activity_chip(cx, 300)
    A("</g>")
    # water side
    C1, C2 = (hot, ret) if co else (OFF, OFF)
    S1, S2 = hot, ret
    A(f'<path id="pipe-supply" class="pipe" stroke="{hot}" d="M505,200 H612"/>')
    if buffered:
        A(f'<path id="pipe-co-supply" class="pipe" stroke="{C1}" d="M638,200 H700"/>')
        A(f'<path id="pipe-co-return" class="pipe" stroke="{C2}" d="M765,206 H797 V470 H733"/>')
        A(f'<path id="pipe-sys-supply" class="pipe" stroke="{S1}" d="M765,146 H880"/>')
        A(f'<path id="pipe-sys-return" class="pipe" stroke="{S2}" d="M880,240 H848 V178 H765"/>')
    else:
        A(f'<path id="pipe-co-supply" class="pipe" stroke="{C1}" d="M638,200 H690 V150 H880"/>')
        A(f'<path id="pipe-co-return" class="pipe" stroke="{C2}" d="M880,240 H797 V470 H733"/>')
    A(f'<path id="pipe-cwu-supply" class="pipe" stroke="{OFF if co else hot}" d="M625,213 V240 H733 V275"/>')
    A(f'<path id="pipe-cwu-return" class="pipe" stroke="{OFF if co else ret}" d="M733,440 V470"/>')

    A(f'<path id="pipe-return" class="pipe" stroke="{ret}" d="M733,470 H672 V280 H505"/>')
    chevron(797, 400, 90, "co-return")
    chevron(702, 470, 180, "internal")
    chevron(672, 380, -90, "internal")
    chevron(668, 200, 0, "co")
    chevron(680, 240, 0, "dhw")
    if buffered:
        chevron(785, 146, 0, "system")
        chevron(805, 178, 180, "system-return")
    else:
        chevron(775, 150, 0, "co")
        chevron(830, 240, 180, "co-return")
    pump("supply-pump", 555, 280, True, "Pompa obiegu", "val-supply-pwm", V["supply_pwm"], side="below")
    heater("translate(-107,0)", 555, 179)
    temp_label("lbl-t1", "val-t1", 517, 236, "T1", V["t1"])
    temp_label("lbl-t2", "val-t2", 690, 498, "T2", V["t2"])
    three_way_valve("translate(625,200)")
    valve_chip(588, 156, 618, 148, arrow="→" if co else "↓")

    d = floor_coil(874, 118, 154, 873, 893, 963, 146 if buffered else 150, 240, 6) + " H873"
    A(
        f'<path id="pipe-floor" fill="none" stroke="url(#grad-floor)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="{d}"/>'
    )
    if buffered:
        buffer_tank(697, 122, 72, 102)
        system_pump(826, 146)
    panel()
    cx, y0, rx = 733, 306, 20
    back, turns = helix(cx, y0)
    front = f"M{cx},{y0 - 37} V{y0 - 8} L{cx - rx},{y0} " + turns + f"M{cx - rx},{y0 + 66} L{cx},{y0 + 74} V446"

    def tl():
        A('<text x="710" y="296" text-anchor="middle" class="title" font-size="12">CWU</text>')
        A('<text id="lbl-t3" x="710" y="400" text-anchor="middle" class="lbl">T3</text>')
        A(f'<text id="val-t3" x="710" y="418" text-anchor="middle" class="val" fill="#a5390b">{V["t3"]:.0f} °C</text>')

    tank(688, 270, 175, (back, front), tl)
    room("translate(-197,50)")
    A('<path id="sig-room" class="sig" d="M978,420 H984 V76 H510 V110"/>')
    A('<text x="722" y="70" class="lbl" font-size="10">303/304</text>')
    legend(264, 506, step=3)
    A("</svg>")
