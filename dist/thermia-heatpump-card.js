/*
 * Thermia heat pump card for Home Assistant.
 * Draws the heat pump (ground loop, refrigerant circuit, heating/DHW side, room sensor) and colours pipes by
 * temperature. Source: src/card.js + src/heatpump.svg, built into dist/ by build.py.
 */

const CARD_VERSION = "0.6.0";
const SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="990" height="600" viewBox="0 0 990 600" font-family="Helvetica, Arial, sans-serif" font-size="13">
<defs>
  <style>
    .pipe{fill:none;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}
    .ref{fill:none;stroke-width:10;stroke-linecap:round;stroke-linejoin:round}
    .lbl{fill:#5f6368;font-size:12px}
    .val{fill:#202124;font-size:14px;font-weight:bold}
    .title{fill:#202124;font-size:14px;font-weight:bold}
    .tag{font-size:11px;font-weight:bold}
    .sig{fill:none;stroke:#9aa0a6;stroke-width:1.5;stroke-dasharray:5 4}
    .spin{transform-box:fill-box;transform-origin:center;animation:th-spin 2s steps(60) infinite}
    .impeller.spin{animation:th-spin 1.6s steps(48) infinite}
    @keyframes th-spin{to{transform:rotate(360deg)}}
    .flow{fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;pointer-events:none;display:none}
    .flow.run{display:inline}
    .flow.liquid{stroke-opacity:.55;stroke-width:3;stroke-dasharray:10 14;animation:th-flow24 1.4s linear infinite}
    .flow.liquid.thin{stroke-width:2}
    .core{fill:none;stroke:#fff;stroke-width:5;pointer-events:none}
    .flow.gas{stroke-width:4;stroke-dasharray:0 9;animation:th-flow9 .4s linear infinite}
    .flow.rev{animation-direction:reverse}
    @keyframes th-flow24{to{stroke-dashoffset:-24}}
    @keyframes th-flow9{to{stroke-dashoffset:-9}}
  </style>
  <pattern id="soil" width="16" height="16" patternUnits="userSpaceOnUse">
    <rect width="16" height="16" fill="#a47551"/><circle cx="4" cy="5" r="1.4" fill="#8a5f3e"/>
    <circle cx="12" cy="11" r="1.1" fill="#8a5f3e"/></pattern>
  <linearGradient id="grad-floor" x1="0" y1="0" x2="0" y2="1">
    <stop id="grad-floor-in" offset="0" stop-color="#ef9f0c"/>
    <stop id="grad-floor-out" offset="1" stop-color="#d6b511"/>
  </linearGradient>
</defs>
<rect class="bg" width="990" height="600" fill="#f1f3f4"/>
<rect class="box" x="300" y="110" width="300" height="408" rx="12" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<g id="outdoor">
<circle cx="40" cy="38" r="14" fill="#fbbc04"/>
<path d="M30,62 a12,12 0 0 1 7,-21 a16,16 0 0 1 29,4 a10,10 0 0 1 2,20 h-34 a9,9 0 0 1 -4,-3 z" fill="#ffffff" stroke="#9aa0a6" stroke-width="1.5"/>
<text x="84" y="34" class="lbl" data-i18n="outdoor">Zewnętrzna</text>
<text id="val-outdoor" x="84" y="56" font-size="20" font-weight="bold" style="fill:#1f74e6">-3 °C</text>
</g>
<text id="val-heatstop" x="84" y="76" class="lbl" font-size="11"><tspan data-i18n="heatstop">stop CO</tspan> ≥ <tspan id="val-heatstop-temp">17 °C</tspan></text>
<path class="sig" d="M160,48 H390 V110"/>
<rect x="10" y="420" width="230" height="170" rx="6" fill="url(#soil)"/>
<rect x="10" y="414" width="230" height="8" fill="#34a853"/>
<text x="140" y="448" class="title" style="fill:#ffffff" data-i18n="ground">Dolne źródło</text>
<path id="pipe-borehole-up" class="pipe" stroke="#0f9edb" d="M110,560 Q90,580 70,560 V420"/><path id="flow-pipe-borehole-up" class="flow liquid run" d="M110,560 Q90,580 70,560 V420"/>
<path id="pipe-borehole-down" class="pipe" stroke="#1a81e3" d="M110,420 V560"/><path id="flow-pipe-borehole-down" class="flow liquid run" d="M110,420 V560"/>
<path id="pipe-brine-in" class="pipe" stroke="#0f9edb" d="M70,420 V200 H325"/><path id="flow-pipe-brine-in" class="flow liquid run" d="M70,420 V200 H325"/>
<path id="pipe-brine-out" class="pipe" stroke="#1a81e3" d="M325,280 H110 V420"/><path id="flow-pipe-brine-out" class="flow liquid run" d="M325,280 H110 V420"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(70,500) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(110,500) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(70,320) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(260,200) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(240,280) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(110,350) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<g id="brine-pump" transform="translate(175,200)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-brine-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text x="175" y="160" text-anchor="middle" class="lbl" data-i18n="brine_pump">Pompa DŹ</text>
<text id="val-brine-pwm" x="175" y="176" text-anchor="middle" class="val">65 %</text>
<text x="128" y="236" class="lbl" data-i18n="brine_in">DŹ wejście</text>
<text id="val-brine-in" x="128" y="252" class="val" style="fill:#0f9edb">2.1 °C</text>
<text x="128" y="310" class="lbl" data-i18n="brine_out">DŹ wyjście</text>
<text id="val-brine-out" x="128" y="326" class="val" style="fill:#1a81e3">-1.4 °C</text>
<text x="314" y="134" class="title" data-i18n="heat_pump">Pompa ciepła</text>
<path id="ref-suction" class="ref" stroke="#2563eb" d="M350,170 V150 H426"/><path id="core-ref-suction" class="core" d="M350,170 V150 H426"/><path id="flow-ref-suction" class="flow gas run" d="M350,170 V150 H426" style="stroke:#2563eb"/>
<path id="ref-discharge" class="ref" stroke="#dc2626" d="M474,150 H550 V170"/><path id="core-ref-discharge" class="core" d="M474,150 H550 V170"/><path id="flow-ref-discharge" class="flow gas run" d="M474,150 H550 V170" style="stroke:#dc2626"/>
<path id="ref-liquid" class="ref" stroke="#d6b511" d="M550,310 V350 H466"/><path id="core-ref-liquid" class="core" d="M550,310 V350 H466"/><path id="flow-ref-liquid" class="flow gas run" d="M550,310 V350 H466" style="stroke:#d6b511"/>
<path id="ref-expanded" class="ref" stroke="#2563eb" d="M434,350 H350 V310"/><path id="core-ref-expanded" class="core" d="M434,350 H350 V310"/><path id="flow-ref-expanded" class="flow gas run" d="M434,350 H350 V310" style="stroke:#2563eb"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(390,150) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(512,150) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(550,330) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(502,350) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(390,350) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(350,330) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<rect id="evaporator" x="325" y="170" width="50" height="140" rx="10" fill="#0f9edb" fill-opacity="0.25" stroke="#5f6368" stroke-width="1.5"/>
<path id="coil-evaporator" d="M325,200 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H345 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H325" fill="none" stroke="#0f9edb" stroke-width="4" stroke-linejoin="round"/><path id="flow-coil-evaporator" class="flow liquid thin run" d="M325,200 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H345 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H325"/>
<g transform="translate(-40,0)">
<rect id="condenser" x="565" y="170" width="50" height="140" rx="10" fill="#ef9f0c" fill-opacity="0.25" stroke="#5f6368" stroke-width="1.5"/>
<path id="coil-condenser" d="M615,200 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H595 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H615" fill="none" stroke="#ef9f0c" stroke-width="4" stroke-linejoin="round"/><path id="flow-coil-condenser" class="flow liquid thin rev run" d="M615,200 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H595 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H615"/>
</g>
<text x="350" y="374" text-anchor="middle" class="lbl" font-size="10" data-i18n="evaporator">parownik</text>
<text x="550" y="374" text-anchor="middle" class="lbl" font-size="10" data-i18n="condenser">skraplacz</text>
<g id="compressor" transform="translate(450,150)"><circle id="st-compressor-disc" r="24" fill="#7cb342" stroke="#ffffff" stroke-width="3"/><g id="compressor-fan" class="fan spin" fill="#ffffff"><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(45)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(135)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(225)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(270)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(315)"/><circle r="3.5" fill="#ffffff"/></g></g>
<g id="expansion-valve" transform="translate(450,350)"><rect x="-16" y="-9" width="32" height="18" rx="4" fill="#e8eaed" stroke="#5f6368" stroke-width="1.5"/><path d="M-9,-9 V9 M9,-9 V9" stroke="#9aa0a6"/></g>
<text x="450" y="374" text-anchor="middle" class="lbl" font-size="10" data-i18n="expansion_valve">zawór rozprężny</text>
<rect id="st-compressor-bg" x="392" y="182" width="116" height="20" rx="10" fill="#e6f4ea"/>
<text id="st-compressor" x="450" y="196" text-anchor="middle" class="tag" fill="#137333">SPRĘŻARKA ON</text>
<text id="val-hot-gas" x="512" y="140" text-anchor="middle" class="val" style="fill:#dc2626">72 °C</text>
<g id="mode">
<circle id="ic-mode-bg" cx="450" cy="240" r="20" fill="#e8f0fe"/>
<g id="ic-mode" transform="translate(438,228) scale(1)" fill="#1a73e8">
<path id="ic-mode-off" d="M13,3H11V13H13V3M17.83,5.17L16.41,6.59C18.05,7.91 19,9.9 19,12A7,7 0 0,1 12,19C8.14,19 5,15.88 5,12C5,9.91 5.95,7.91 7.58,6.58L6.17,5.17C2.38,8.39 1.92,14.07 5.14,17.86C8.36,21.64 14.04,22.1 17.83,18.88C19.85,17.17 21,14.65 21,12C21,9.37 19.84,6.87 17.83,5.17Z" display="none"/>
<path id="ic-mode-auto" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z"/>
<path id="ic-mode-heatpump" d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M12.75 7.08C13.57 7.2 14.32 7.5 14.95 8L12.75 10.19V7.08M11.25 7.08V10.19L9.05 8C9.68 7.5 10.43 7.2 11.25 7.08M8 9.05L10.19 11.25H7.08C7.2 10.43 7.5 9.68 8 9.05M7.08 12.75H10.19L8 14.95C7.5 14.32 7.2 13.57 7.08 12.75M11.25 16.92C10.43 16.8 9.68 16.5 9.05 16L11.25 13.81V16.92M12 13C11.45 13 11 12.55 11 12S11.45 11 12 11 13 11.45 13 12 12.55 13 12 13M12.75 16.92V13.81L14.95 16C14.32 16.5 13.57 16.8 12.75 16.92M16 14.95L13.81 12.75H16.92C16.8 13.57 16.5 14.32 16 14.95M13.81 11.25L16 9.05C16.5 9.69 16.8 10.44 16.92 11.25H13.81Z" display="none"/>
<path id="ic-mode-heater" d="M19 17C20.21 17 22 16.2 22 14S20.21 11 19 11H17V9H19C21.2 9 22 7.21 22 6C22 3.8 20.21 3 19 3H17V2H16V3H8V2H7V3H2V5H7V7H5C3.79 7 2 7.8 2 10S3.79 13 5 13H7V15H5C3.79 15 2 15.8 2 18S3.79 21 5 21H7V22H8V21H16V22H17V21H22V19H17V17H19M19 13C19.45 13 20 13.19 20 14S19.45 15 19 15H17V13H19M16 11H8V9H16V11M19 5C19.45 5 20 5.2 20 6C20 6.45 19.81 7 19 7H17V5H19M8 5H16V7H8V5M5 11C4.55 11 4 10.81 4 10S4.55 9 5 9H7V11H5M8 13H16V15H8V13M5 19C4.55 19 4 18.81 4 18S4.55 17 5 17H7V19H5M16 19H8V17H16V19Z" display="none"/>
<path id="ic-mode-hotwater" d="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z" display="none"/>
<path id="ic-mode-other" d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" display="none"/>
</g>
<text x="450" y="278" text-anchor="middle" class="lbl" font-size="11" data-i18n="mode">Tryb pracy</text>
<text id="val-mode" x="450" y="295" text-anchor="middle" class="val" font-size="13">Auto</text>
</g>
<rect id="target-panel" x="316" y="392" width="268" height="112" data-step="24" rx="8" class="panel" fill="#f8f9fa" stroke="#dadce0"/>
<text x="330" y="416" class="lbl" data-i18n="integral">Integral</text>
<text id="val-integral" x="570" y="416" text-anchor="end" class="val">-120 °C·min</text>
<text x="330" y="440" class="lbl" data-i18n="supply_target">Zasilanie zadana</text>
<text x="570" y="440" text-anchor="end"><tspan id="val-target" class="val" fill="#f0990e">39.0 °C</tspan><tspan id="val-target-now" class="lbl"> (T1 38.2 °C)</tspan></text>
<g id="row-current">
<text x="330" y="464" class="lbl" data-i18n="current">Prąd</text>
<text id="val-current" x="570" y="464" text-anchor="end" class="val">6.2 A</text>
</g>
<g id="row-power">
<text id="lbl-power" x="330" y="488" class="lbl" data-i18n="power">Pobór mocy</text>
<rect id="power-track" x="400" y="479" width="106" height="8" rx="4" fill="#dadce0"/>
<rect id="power-bar" x="400" y="479" width="65.4" height="8" rx="4" fill="#1a73e8"/>
<text id="val-power" x="570" y="488" text-anchor="end" class="val">1.85 kW</text>
</g>
<g transform="translate(-40,0)">
<path id="pipe-supply" class="pipe" stroke="#ef9f0c" d="M615,200 H750"/><path id="flow-pipe-supply" class="flow liquid run" d="M615,200 H750"/>
<path id="pipe-co-supply" class="pipe" stroke="#ef9f0c" d="M776,200 H835 V125 H872"/><path id="flow-pipe-co-supply" class="flow liquid run" d="M776,200 H835 V125 H872"/>
<path id="pipe-cwu-supply" class="pipe" stroke="#c4c7cc" d="M763,213 V275"/><path id="flow-pipe-cwu-supply" class="flow liquid" d="M763,213 V275"/>
<path id="pipe-co-return" class="pipe" stroke="#d6b511" d="M872,265 H845 V470"/><path id="flow-pipe-co-return" class="flow liquid run" d="M872,265 H845 V470"/>
<path id="pipe-cwu-return" class="pipe" stroke="#c4c7cc" d="M763,440 V470"/><path id="flow-pipe-cwu-return" class="flow liquid" d="M763,440 V470"/>
<path id="pipe-return" class="pipe" stroke="#d6b511" d="M845,470 H660 V280 H615"/><path id="flow-pipe-return" class="flow liquid run" d="M845,470 H660 V280 H615"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(805,200) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(845,400) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(800,470) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(660,360) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<g id="supply-pump" transform="translate(712,470)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-supply-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text x="712" y="506" text-anchor="middle" class="lbl" data-i18n="supply_pump">Pompa CO</text>
<text id="val-supply-pwm" x="712" y="522" text-anchor="middle" class="val">40 %</text>
<g id="heater"><rect class="box" x="648" y="187" width="28" height="26" rx="5" fill="#ffffff" stroke="#5f6368" stroke-width="1.8"/><path id="st-heater-coil" d="M651,200 l3,-7 l3.5,14 l3.5,-14 l3.5,14 l3.5,-14 l3,7" fill="none" stroke="#9aa0a6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g>
<text id="val-aux" x="662" y="179" text-anchor="middle" class="tag" font-size="12" style="fill:#80868b">0 kW</text>
<text id="lbl-t1" x="672" y="236" class="lbl">T1</text><text id="val-t1" x="690" y="236" class="val" style="fill:#ef9f0c">38.2 °C</text>
<text id="lbl-t2" x="760" y="498" class="lbl">T2</text><text id="val-t2" x="778" y="498" class="val" style="fill:#d6b511">33.5 °C</text>
<g id="valve" transform="translate(763,200)"><path d="M-12,-10 L0,0 L-12,10 Z" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><path id="st-valve-co" d="M12,-10 L0,0 L12,10 Z" fill="#ef9f0c" stroke="#5f6368" stroke-width="2"/><path id="st-valve-cwu" d="M-10,12 L0,0 L10,12 Z" fill="#ffffff" stroke="#5f6368" stroke-width="2"/></g>
<rect id="st-valve-bg" x="752" y="150" width="60" height="20" rx="10" fill="#fce8e6"/>
<text id="st-valve" x="782" y="164" text-anchor="middle" class="tag" fill="#c5221f">→ CO</text>
<text x="782" y="142" text-anchor="middle" class="lbl" font-size="11" data-i18n="valve">zawór 3D</text>
<rect class="box" x="866" y="110" width="104" height="170" rx="8" fill="#ffffff" stroke="#dadce0"/>
<text x="918" y="102" text-anchor="middle" class="title" data-i18n="heating">CO</text>
<path id="pipe-floor" fill="none" stroke="url(#grad-floor)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M872,125 H955 a10.00,10.00 0 0 1 0,20.00 H885 a10.00,10.00 0 0 0 0,20.00 H955 a10.00,10.00 0 0 1 0,20.00 H885 a10.00,10.00 0 0 0 0,20.00 H955 a10.00,10.00 0 0 1 0,20.00 H885 a10.00,10.00 0 0 0 0,20.00 H955 a10.00,10.00 0 0 1 0,20.00 H885 H872"/><path id="flow-pipe-floor" class="flow liquid thin run" d="M872,125 H955 a10.00,10.00 0 0 1 0,20.00 H885 a10.00,10.00 0 0 0 0,20.00 H955 a10.00,10.00 0 0 1 0,20.00 H885 a10.00,10.00 0 0 0 0,20.00 H955 a10.00,10.00 0 0 1 0,20.00 H885 a10.00,10.00 0 0 0 0,20.00 H955 a10.00,10.00 0 0 1 0,20.00 H885 H872"/>
<g id="tank">
<rect class="box" x="718" y="270" width="90" height="175" rx="32" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<rect id="fill-tank" x="721" y="273" width="84" height="169" rx="29" fill="#f05c1b" opacity="0.18"/>
<g id="pipe-cwu-coil" fill="none" stroke="#c4c7cc" stroke-width="3.5" stroke-linecap="round"><path d="M783,311.5 A20,6 0 0 0 743,317.0 M783,322.5 A20,6 0 0 0 743,328.0 M783,333.5 A20,6 0 0 0 743,339.0 M783,344.5 A20,6 0 0 0 743,350.0 M783,355.5 A20,6 0 0 0 743,361.0 M783,366.5 A20,6 0 0 0 743,372.0 " stroke-opacity="0.45"/><path d="M763,280 V298 L743,306 M743,306 A20,6 0 0 0 783,311.5 M743,317 A20,6 0 0 0 783,322.5 M743,328 A20,6 0 0 0 783,333.5 M743,339 A20,6 0 0 0 783,344.5 M743,350 A20,6 0 0 0 783,355.5 M743,361 A20,6 0 0 0 783,366.5 M743,372 L763,380 V440"/></g>
<text x="740" y="296" text-anchor="middle" class="title" font-size="12" data-i18n="hot_water">CWU</text>
<text id="lbl-t3" x="740" y="400" text-anchor="middle" class="lbl">T3</text>
<text id="val-t3" x="740" y="418" text-anchor="middle" class="val" style="fill:#f05c1b">48 °C</text>
</g>
<g id="room" transform="translate(-157,50)">
<rect class="box" x="1015" y="250" width="160" height="250" rx="16" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<rect id="lcd" x="1043" y="268" width="109" height="52" rx="7" fill="#202124"/>
<g id="ic-room" transform="translate(1048,283) scale(0.92)" fill="#8ab4f8" opacity="0.85"><title data-i18n="room_temp">Temperatura w pokoju</title><path d="M19 8C20.11 8 21 8.9 21 10V16.76C21.61 17.31 22 18.11 22 19C22 20.66 20.66 22 19 22C17.34 22 16 20.66 16 19C16 18.11 16.39 17.31 17 16.76V10C17 8.9 17.9 8 19 8M19 9C18.45 9 18 9.45 18 10V11H20V10C20 9.45 19.55 9 19 9M12 5.69L7 10.19V18H14.1L14 19L14.1 20H5V12H2L12 3L16.4 6.96C15.89 7.4 15.5 7.97 15.25 8.61L12 5.69Z"/></g>
<text id="val-room" x="1106" y="304" text-anchor="middle" font-size="24" font-weight="bold" style="fill:#8ab4f8">21.3°</text>
<g id="ic-setpoint" transform="translate(1086.65,366) scale(0.8625)" fill="#1a73e8"><title data-i18n="setpoint_hint">Temperatura zadana</title><path d="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z"/></g>
<g id="btn-sp-down" transform="translate(1052,356)"><circle r="14" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/><path d="M-6,0 H6" stroke="#1a73e8" stroke-width="2.5" stroke-linecap="round"/></g>
<text id="val-sp-sensor" x="1100" y="362" text-anchor="middle" class="val" font-size="17">21.5°</text>
<g id="btn-sp-up" transform="translate(1142,356)"><circle r="14" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/><path d="M-6,0 H6 M0,-6 V6" stroke="#1a73e8" stroke-width="2.5" stroke-linecap="round"/></g>
<text x="1027" y="404" class="lbl" font-size="11" data-i18n="active_target">Aktywna (r03)</text><text id="val-sp-active" x="1165" y="404" text-anchor="end" class="val" font-size="12">21.5 °C</text>
<text x="1027" y="426" class="lbl" font-size="11" data-i18n="fallback_target">Awaryjna (r32)</text><text id="val-sp-fallback" x="1165" y="426" text-anchor="end" class="val" font-size="12">20.0 °C</text>
<text x="1027" y="448" class="lbl" font-size="11" data-i18n="room_factor">Waga temp. pok.</text><text id="val-room-factor" x="1165" y="448" text-anchor="end" class="val" font-size="12">3</text>
<g id="ic-transmit" transform="translate(1021,466) scale(0.833)" fill="#1a73e8"><title data-i18n="transmit_hint">Nadawanie do pompy (303/304)</title><rect width="24" height="24" fill="transparent"/><path id="ic-transmit-on" d="M4.93,4.93C3.12,6.74 2,9.24 2,12C2,14.76 3.12,17.26 4.93,19.07L6.34,17.66C4.89,16.22 4,14.22 4,12C4,9.79 4.89,7.78 6.34,6.34L4.93,4.93M19.07,4.93L17.66,6.34C19.11,7.78 20,9.79 20,12C20,14.22 19.11,16.22 17.66,17.66L19.07,19.07C20.88,17.26 22,14.76 22,12C22,9.24 20.88,6.74 19.07,4.93M7.76,7.76C6.67,8.85 6,10.35 6,12C6,13.65 6.67,15.15 7.76,16.24L9.17,14.83C8.45,14.11 8,13.11 8,12C8,10.89 8.45,9.89 9.17,9.17L7.76,7.76M16.24,7.76L14.83,9.17C15.55,9.89 16,10.89 16,12C16,13.11 15.55,14.11 14.83,14.83L16.24,16.24C17.33,15.15 18,13.65 18,12C18,10.35 17.33,8.85 16.24,7.76M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10Z"/><path id="ic-transmit-off" d="M20.84 22.73L12.1 14C12.06 14 12.03 14 12 14C10.9 14 10 13.11 10 12C10 11.97 10 11.94 10 11.9L8.4 10.29C8.15 10.81 8 11.38 8 12C8 13.11 8.45 14.11 9.17 14.83L7.76 16.24C6.67 15.15 6 13.65 6 12C6 10.83 6.34 9.74 6.93 8.82L5.5 7.37C4.55 8.67 4 10.27 4 12C4 14.22 4.89 16.22 6.34 17.66L4.93 19.07C3.12 17.26 2 14.76 2 12C2 9.72 2.77 7.63 4.06 5.95L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M15.93 12.73L17.53 14.33C17.83 13.61 18 12.83 18 12C18 10.35 17.33 8.85 16.24 7.76L14.83 9.17C15.55 9.89 16 10.89 16 12C16 12.25 15.97 12.5 15.93 12.73M19.03 15.83L20.5 17.28C21.44 15.75 22 13.94 22 12C22 9.24 20.88 6.74 19.07 4.93L17.66 6.34C19.11 7.78 20 9.79 20 12C20 13.39 19.65 14.7 19.03 15.83Z" display="none"/></g>
<rect id="st-room-alarm" x="1045" y="466" width="104" height="20" rx="10" fill="#e6f4ea"/>
<text id="st-room-alarm-text" x="1097" y="480" text-anchor="middle" class="tag" fill="#137333">czujnik OK</text>
</g>
<path id="sig-room" class="sig" d="M1018,420 H1024 V80 H550 V110"/>
<text x="700" y="74" class="lbl" font-size="10">303/304 – esphome-thermia-room</text>
</g>
<text x="300" y="556" class="lbl" font-size="11" data-i18n="legend">Kolor = temperatura</text>
<rect x="300" y="564" width="4" height="9" fill="#2563eb"/>
<rect x="304" y="564" width="4" height="9" fill="#226be9"/>
<rect x="308" y="564" width="4" height="9" fill="#1f74e6"/>
<rect x="312" y="564" width="4" height="9" fill="#1c7ce4"/>
<rect x="316" y="564" width="4" height="9" fill="#1984e2"/>
<rect x="320" y="564" width="4" height="9" fill="#168ce0"/>
<rect x="324" y="564" width="4" height="9" fill="#1295dd"/>
<rect x="328" y="564" width="4" height="9" fill="#0f9ddb"/>
<rect x="332" y="564" width="4" height="9" fill="#0ca5d9"/>
<rect x="336" y="564" width="4" height="9" fill="#09aed6"/>
<rect x="340" y="564" width="4" height="9" fill="#06b6d4"/>
<rect x="344" y="564" width="4" height="9" fill="#08b7cc"/>
<rect x="348" y="564" width="4" height="9" fill="#0ab8c4"/>
<rect x="352" y="564" width="4" height="9" fill="#0cb9bc"/>
<rect x="356" y="564" width="4" height="9" fill="#0dbab5"/>
<rect x="360" y="564" width="4" height="9" fill="#0fbbad"/>
<rect x="364" y="564" width="4" height="9" fill="#11bca5"/>
<rect x="368" y="564" width="4" height="9" fill="#13bd9d"/>
<rect x="372" y="564" width="4" height="9" fill="#15be95"/>
<rect x="376" y="564" width="4" height="9" fill="#17bf8d"/>
<rect x="380" y="564" width="4" height="9" fill="#19c085"/>
<rect x="384" y="564" width="4" height="9" fill="#1bc17d"/>
<rect x="388" y="564" width="4" height="9" fill="#1cc276"/>
<rect x="392" y="564" width="4" height="9" fill="#1ec36e"/>
<rect x="396" y="564" width="4" height="9" fill="#20c466"/>
<rect x="400" y="564" width="4" height="9" fill="#22c55e"/>
<rect x="404" y="564" width="4" height="9" fill="#2fc458"/>
<rect x="408" y="564" width="4" height="9" fill="#3dc353"/>
<rect x="412" y="564" width="4" height="9" fill="#4ac14d"/>
<rect x="416" y="564" width="4" height="9" fill="#57c047"/>
<rect x="420" y="564" width="4" height="9" fill="#65bf41"/>
<rect x="424" y="564" width="4" height="9" fill="#72be3c"/>
<rect x="428" y="564" width="4" height="9" fill="#7fbd36"/>
<rect x="432" y="564" width="4" height="9" fill="#8dbb30"/>
<rect x="436" y="564" width="4" height="9" fill="#9aba2a"/>
<rect x="440" y="564" width="4" height="9" fill="#a7b925"/>
<rect x="444" y="564" width="4" height="9" fill="#b5b81f"/>
<rect x="448" y="564" width="4" height="9" fill="#c2b719"/>
<rect x="452" y="564" width="4" height="9" fill="#cfb513"/>
<rect x="456" y="564" width="4" height="9" fill="#ddb40e"/>
<rect x="460" y="564" width="4" height="9" fill="#eab308"/>
<rect x="464" y="564" width="4" height="9" fill="#ecad09"/>
<rect x="468" y="564" width="4" height="9" fill="#eda60b"/>
<rect x="472" y="564" width="4" height="9" fill="#eea00c"/>
<rect x="476" y="564" width="4" height="9" fill="#f0990e"/>
<rect x="480" y="564" width="4" height="9" fill="#f2930f"/>
<rect x="484" y="564" width="4" height="9" fill="#f38d10"/>
<rect x="488" y="564" width="4" height="9" fill="#f48612"/>
<rect x="492" y="564" width="4" height="9" fill="#f68013"/>
<rect x="496" y="564" width="4" height="9" fill="#f87915"/>
<rect x="500" y="564" width="4" height="9" fill="#f97316"/>
<rect x="504" y="564" width="4" height="9" fill="#f66b18"/>
<rect x="508" y="564" width="4" height="9" fill="#f36419"/>
<rect x="512" y="564" width="4" height="9" fill="#f05c1b"/>
<rect x="516" y="564" width="4" height="9" fill="#ed541c"/>
<rect x="520" y="564" width="4" height="9" fill="#ea4c1e"/>
<rect x="524" y="564" width="4" height="9" fill="#e84520"/>
<rect x="528" y="564" width="4" height="9" fill="#e53d21"/>
<rect x="532" y="564" width="4" height="9" fill="#e23523"/>
<rect x="536" y="564" width="4" height="9" fill="#df2e24"/>
<rect x="540" y="564" width="4" height="9" fill="#dc2626"/>
<text x="300" y="586" text-anchor="middle" class="lbl" font-size="10">-5°</text>
<text x="380" y="586" text-anchor="middle" class="lbl" font-size="10">15°</text>
<text x="460" y="586" text-anchor="middle" class="lbl" font-size="10">35°</text>
<text x="540" y="586" text-anchor="middle" class="lbl" font-size="10">55°</text>
<path d="M570,569 h34" class="pipe" stroke="#c4c7cc"/><text x="612" y="573" class="lbl" font-size="11" data-i18n="inactive">nieaktywna gałąź</text>
</svg>`;
const SVG_PORTRAIT = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="1105" viewBox="0 0 420 1105" font-family="Helvetica, Arial, sans-serif" font-size="13">
<defs>
  <style>
    .pipe{fill:none;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}
    .ref{fill:none;stroke-width:10;stroke-linecap:round;stroke-linejoin:round}
    .lbl{fill:#5f6368;font-size:12px}
    .val{fill:#202124;font-size:14px;font-weight:bold}
    .title{fill:#202124;font-size:14px;font-weight:bold}
    .tag{font-size:11px;font-weight:bold}
    .sig{fill:none;stroke:#9aa0a6;stroke-width:1.5;stroke-dasharray:5 4}
    .spin{transform-box:fill-box;transform-origin:center;animation:th-spin 2s steps(60) infinite}
    .impeller.spin{animation:th-spin 1.6s steps(48) infinite}
    @keyframes th-spin{to{transform:rotate(360deg)}}
    .flow{fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;pointer-events:none;display:none}
    .flow.run{display:inline}
    .flow.liquid{stroke-opacity:.55;stroke-width:3;stroke-dasharray:10 14;animation:th-flow24 1.4s linear infinite}
    .flow.liquid.thin{stroke-width:2}
    .core{fill:none;stroke:#fff;stroke-width:5;pointer-events:none}
    .flow.gas{stroke-width:4;stroke-dasharray:0 9;animation:th-flow9 .4s linear infinite}
    .flow.rev{animation-direction:reverse}
    @keyframes th-flow24{to{stroke-dashoffset:-24}}
    @keyframes th-flow9{to{stroke-dashoffset:-9}}
  </style>
  <pattern id="soil" width="16" height="16" patternUnits="userSpaceOnUse">
    <rect width="16" height="16" fill="#a47551"/><circle cx="4" cy="5" r="1.4" fill="#8a5f3e"/>
    <circle cx="12" cy="11" r="1.1" fill="#8a5f3e"/></pattern>
  <linearGradient id="grad-floor" x1="0" y1="1" x2="0" y2="0">
    <stop id="grad-floor-in" offset="0" stop-color="#ef9f0c"/>
    <stop id="grad-floor-out" offset="1" stop-color="#d6b511"/>
  </linearGradient>
</defs>
<rect class="bg" width="420" height="1105" fill="#f1f3f4"/>
<rect class="box" x="20" y="460" width="380" height="390" rx="12" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<g id="outdoor">
<circle cx="40" cy="38" r="14" fill="#fbbc04"/>
<path d="M30,62 a12,12 0 0 1 7,-21 a16,16 0 0 1 29,4 a10,10 0 0 1 2,20 h-34 a9,9 0 0 1 -4,-3 z" fill="#ffffff" stroke="#9aa0a6" stroke-width="1.5"/>
<text x="84" y="34" class="lbl" data-i18n="outdoor">Zewnętrzna</text>
<text id="val-outdoor" x="84" y="56" font-size="20" font-weight="bold" style="fill:#1f74e6">-3 °C</text>
</g>
<text id="val-heatstop" x="84" y="76" class="lbl" font-size="11"><tspan data-i18n="heatstop">stop CO</tspan> ≥ <tspan id="val-heatstop-temp">17 °C</tspan></text>
<text x="212" y="26" class="lbl" font-size="11" data-i18n="legend">Kolor = temperatura</text>
<rect x="212" y="34" width="3.2" height="9" fill="#2563eb"/>
<rect x="215.2" y="34" width="3.2" height="9" fill="#226be9"/>
<rect x="218.4" y="34" width="3.2" height="9" fill="#1f74e6"/>
<rect x="221.6" y="34" width="3.2" height="9" fill="#1c7ce4"/>
<rect x="224.8" y="34" width="3.2" height="9" fill="#1984e2"/>
<rect x="228" y="34" width="3.2" height="9" fill="#168ce0"/>
<rect x="231.2" y="34" width="3.2" height="9" fill="#1295dd"/>
<rect x="234.4" y="34" width="3.2" height="9" fill="#0f9ddb"/>
<rect x="237.6" y="34" width="3.2" height="9" fill="#0ca5d9"/>
<rect x="240.8" y="34" width="3.2" height="9" fill="#09aed6"/>
<rect x="244" y="34" width="3.2" height="9" fill="#06b6d4"/>
<rect x="247.2" y="34" width="3.2" height="9" fill="#08b7cc"/>
<rect x="250.4" y="34" width="3.2" height="9" fill="#0ab8c4"/>
<rect x="253.6" y="34" width="3.2" height="9" fill="#0cb9bc"/>
<rect x="256.8" y="34" width="3.2" height="9" fill="#0dbab5"/>
<rect x="260" y="34" width="3.2" height="9" fill="#0fbbad"/>
<rect x="263.2" y="34" width="3.2" height="9" fill="#11bca5"/>
<rect x="266.4" y="34" width="3.2" height="9" fill="#13bd9d"/>
<rect x="269.6" y="34" width="3.2" height="9" fill="#15be95"/>
<rect x="272.8" y="34" width="3.2" height="9" fill="#17bf8d"/>
<rect x="276" y="34" width="3.2" height="9" fill="#19c085"/>
<rect x="279.2" y="34" width="3.2" height="9" fill="#1bc17d"/>
<rect x="282.4" y="34" width="3.2" height="9" fill="#1cc276"/>
<rect x="285.6" y="34" width="3.2" height="9" fill="#1ec36e"/>
<rect x="288.8" y="34" width="3.2" height="9" fill="#20c466"/>
<rect x="292" y="34" width="3.2" height="9" fill="#22c55e"/>
<rect x="295.2" y="34" width="3.2" height="9" fill="#2fc458"/>
<rect x="298.4" y="34" width="3.2" height="9" fill="#3dc353"/>
<rect x="301.6" y="34" width="3.2" height="9" fill="#4ac14d"/>
<rect x="304.8" y="34" width="3.2" height="9" fill="#57c047"/>
<rect x="308" y="34" width="3.2" height="9" fill="#65bf41"/>
<rect x="311.2" y="34" width="3.2" height="9" fill="#72be3c"/>
<rect x="314.4" y="34" width="3.2" height="9" fill="#7fbd36"/>
<rect x="317.6" y="34" width="3.2" height="9" fill="#8dbb30"/>
<rect x="320.8" y="34" width="3.2" height="9" fill="#9aba2a"/>
<rect x="324" y="34" width="3.2" height="9" fill="#a7b925"/>
<rect x="327.2" y="34" width="3.2" height="9" fill="#b5b81f"/>
<rect x="330.4" y="34" width="3.2" height="9" fill="#c2b719"/>
<rect x="333.6" y="34" width="3.2" height="9" fill="#cfb513"/>
<rect x="336.8" y="34" width="3.2" height="9" fill="#ddb40e"/>
<rect x="340" y="34" width="3.2" height="9" fill="#eab308"/>
<rect x="343.2" y="34" width="3.2" height="9" fill="#ecad09"/>
<rect x="346.4" y="34" width="3.2" height="9" fill="#eda60b"/>
<rect x="349.6" y="34" width="3.2" height="9" fill="#eea00c"/>
<rect x="352.8" y="34" width="3.2" height="9" fill="#f0990e"/>
<rect x="356" y="34" width="3.2" height="9" fill="#f2930f"/>
<rect x="359.2" y="34" width="3.2" height="9" fill="#f38d10"/>
<rect x="362.4" y="34" width="3.2" height="9" fill="#f48612"/>
<rect x="365.6" y="34" width="3.2" height="9" fill="#f68013"/>
<rect x="368.8" y="34" width="3.2" height="9" fill="#f87915"/>
<rect x="372" y="34" width="3.2" height="9" fill="#f97316"/>
<rect x="375.2" y="34" width="3.2" height="9" fill="#f66b18"/>
<rect x="378.4" y="34" width="3.2" height="9" fill="#f36419"/>
<rect x="381.6" y="34" width="3.2" height="9" fill="#f05c1b"/>
<rect x="384.8" y="34" width="3.2" height="9" fill="#ed541c"/>
<rect x="388" y="34" width="3.2" height="9" fill="#ea4c1e"/>
<rect x="391.2" y="34" width="3.2" height="9" fill="#e84520"/>
<rect x="394.4" y="34" width="3.2" height="9" fill="#e53d21"/>
<rect x="397.6" y="34" width="3.2" height="9" fill="#e23523"/>
<rect x="400.8" y="34" width="3.2" height="9" fill="#df2e24"/>
<rect x="404" y="34" width="3.2" height="9" fill="#dc2626"/>
<text x="212" y="56" text-anchor="middle" class="lbl" font-size="10">-5°</text>
<text x="276" y="56" text-anchor="middle" class="lbl" font-size="10">15°</text>
<text x="340" y="56" text-anchor="middle" class="lbl" font-size="10">35°</text>
<text x="404" y="56" text-anchor="middle" class="lbl" font-size="10">55°</text>
<path d="M212,74 h34" class="pipe" stroke="#c4c7cc"/><text x="254" y="78" class="lbl" font-size="11" data-i18n="inactive">nieaktywna gałąź</text>
<g id="room" transform="translate(-1007,-155)">
<rect class="box" x="1015" y="250" width="160" height="250" rx="16" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<rect id="lcd" x="1043" y="268" width="109" height="52" rx="7" fill="#202124"/>
<g id="ic-room" transform="translate(1048,283) scale(0.92)" fill="#8ab4f8" opacity="0.85"><title data-i18n="room_temp">Temperatura w pokoju</title><path d="M19 8C20.11 8 21 8.9 21 10V16.76C21.61 17.31 22 18.11 22 19C22 20.66 20.66 22 19 22C17.34 22 16 20.66 16 19C16 18.11 16.39 17.31 17 16.76V10C17 8.9 17.9 8 19 8M19 9C18.45 9 18 9.45 18 10V11H20V10C20 9.45 19.55 9 19 9M12 5.69L7 10.19V18H14.1L14 19L14.1 20H5V12H2L12 3L16.4 6.96C15.89 7.4 15.5 7.97 15.25 8.61L12 5.69Z"/></g>
<text id="val-room" x="1106" y="304" text-anchor="middle" font-size="24" font-weight="bold" style="fill:#8ab4f8">21.3°</text>
<g id="ic-setpoint" transform="translate(1086.65,366) scale(0.8625)" fill="#1a73e8"><title data-i18n="setpoint_hint">Temperatura zadana</title><path d="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z"/></g>
<g id="btn-sp-down" transform="translate(1052,356)"><circle r="14" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/><path d="M-6,0 H6" stroke="#1a73e8" stroke-width="2.5" stroke-linecap="round"/></g>
<text id="val-sp-sensor" x="1100" y="362" text-anchor="middle" class="val" font-size="17">21.5°</text>
<g id="btn-sp-up" transform="translate(1142,356)"><circle r="14" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/><path d="M-6,0 H6 M0,-6 V6" stroke="#1a73e8" stroke-width="2.5" stroke-linecap="round"/></g>
<text x="1027" y="404" class="lbl" font-size="11" data-i18n="active_target">Aktywna (r03)</text><text id="val-sp-active" x="1165" y="404" text-anchor="end" class="val" font-size="12">21.5 °C</text>
<text x="1027" y="426" class="lbl" font-size="11" data-i18n="fallback_target">Awaryjna (r32)</text><text id="val-sp-fallback" x="1165" y="426" text-anchor="end" class="val" font-size="12">20.0 °C</text>
<text x="1027" y="448" class="lbl" font-size="11" data-i18n="room_factor">Waga temp. pok.</text><text id="val-room-factor" x="1165" y="448" text-anchor="end" class="val" font-size="12">3</text>
<g id="ic-transmit" transform="translate(1021,466) scale(0.833)" fill="#1a73e8"><title data-i18n="transmit_hint">Nadawanie do pompy (303/304)</title><rect width="24" height="24" fill="transparent"/><path id="ic-transmit-on" d="M4.93,4.93C3.12,6.74 2,9.24 2,12C2,14.76 3.12,17.26 4.93,19.07L6.34,17.66C4.89,16.22 4,14.22 4,12C4,9.79 4.89,7.78 6.34,6.34L4.93,4.93M19.07,4.93L17.66,6.34C19.11,7.78 20,9.79 20,12C20,14.22 19.11,16.22 17.66,17.66L19.07,19.07C20.88,17.26 22,14.76 22,12C22,9.24 20.88,6.74 19.07,4.93M7.76,7.76C6.67,8.85 6,10.35 6,12C6,13.65 6.67,15.15 7.76,16.24L9.17,14.83C8.45,14.11 8,13.11 8,12C8,10.89 8.45,9.89 9.17,9.17L7.76,7.76M16.24,7.76L14.83,9.17C15.55,9.89 16,10.89 16,12C16,13.11 15.55,14.11 14.83,14.83L16.24,16.24C17.33,15.15 18,13.65 18,12C18,10.35 17.33,8.85 16.24,7.76M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10Z"/><path id="ic-transmit-off" d="M20.84 22.73L12.1 14C12.06 14 12.03 14 12 14C10.9 14 10 13.11 10 12C10 11.97 10 11.94 10 11.9L8.4 10.29C8.15 10.81 8 11.38 8 12C8 13.11 8.45 14.11 9.17 14.83L7.76 16.24C6.67 15.15 6 13.65 6 12C6 10.83 6.34 9.74 6.93 8.82L5.5 7.37C4.55 8.67 4 10.27 4 12C4 14.22 4.89 16.22 6.34 17.66L4.93 19.07C3.12 17.26 2 14.76 2 12C2 9.72 2.77 7.63 4.06 5.95L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M15.93 12.73L17.53 14.33C17.83 13.61 18 12.83 18 12C18 10.35 17.33 8.85 16.24 7.76L14.83 9.17C15.55 9.89 16 10.89 16 12C16 12.25 15.97 12.5 15.93 12.73M19.03 15.83L20.5 17.28C21.44 15.75 22 13.94 22 12C22 9.24 20.88 6.74 19.07 4.93L17.66 6.34C19.11 7.78 20 9.79 20 12C20 13.39 19.65 14.7 19.03 15.83Z" display="none"/></g>
<rect id="st-room-alarm" x="1045" y="466" width="104" height="20" rx="10" fill="#e6f4ea"/>
<text id="st-room-alarm-text" x="1097" y="480" text-anchor="middle" class="tag" fill="#137333">czujnik OK</text>
</g>
<g id="mode">
<circle id="ic-mode-bg" cx="70" cy="378" r="16" fill="#e8f0fe"/>
<g id="ic-mode" transform="translate(60.4,368.4) scale(0.8)" fill="#1a73e8">
<path id="ic-mode-off" d="M13,3H11V13H13V3M17.83,5.17L16.41,6.59C18.05,7.91 19,9.9 19,12A7,7 0 0,1 12,19C8.14,19 5,15.88 5,12C5,9.91 5.95,7.91 7.58,6.58L6.17,5.17C2.38,8.39 1.92,14.07 5.14,17.86C8.36,21.64 14.04,22.1 17.83,18.88C19.85,17.17 21,14.65 21,12C21,9.37 19.84,6.87 17.83,5.17Z" display="none"/>
<path id="ic-mode-auto" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z"/>
<path id="ic-mode-heatpump" d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M12.75 7.08C13.57 7.2 14.32 7.5 14.95 8L12.75 10.19V7.08M11.25 7.08V10.19L9.05 8C9.68 7.5 10.43 7.2 11.25 7.08M8 9.05L10.19 11.25H7.08C7.2 10.43 7.5 9.68 8 9.05M7.08 12.75H10.19L8 14.95C7.5 14.32 7.2 13.57 7.08 12.75M11.25 16.92C10.43 16.8 9.68 16.5 9.05 16L11.25 13.81V16.92M12 13C11.45 13 11 12.55 11 12S11.45 11 12 11 13 11.45 13 12 12.55 13 12 13M12.75 16.92V13.81L14.95 16C14.32 16.5 13.57 16.8 12.75 16.92M16 14.95L13.81 12.75H16.92C16.8 13.57 16.5 14.32 16 14.95M13.81 11.25L16 9.05C16.5 9.69 16.8 10.44 16.92 11.25H13.81Z" display="none"/>
<path id="ic-mode-heater" d="M19 17C20.21 17 22 16.2 22 14S20.21 11 19 11H17V9H19C21.2 9 22 7.21 22 6C22 3.8 20.21 3 19 3H17V2H16V3H8V2H7V3H2V5H7V7H5C3.79 7 2 7.8 2 10S3.79 13 5 13H7V15H5C3.79 15 2 15.8 2 18S3.79 21 5 21H7V22H8V21H16V22H17V21H22V19H17V17H19M19 13C19.45 13 20 13.19 20 14S19.45 15 19 15H17V13H19M16 11H8V9H16V11M19 5C19.45 5 20 5.2 20 6C20 6.45 19.81 7 19 7H17V5H19M8 5H16V7H8V5M5 11C4.55 11 4 10.81 4 10S4.55 9 5 9H7V11H5M8 13H16V15H8V13M5 19C4.55 19 4 18.81 4 18S4.55 17 5 17H7V19H5M16 19H8V17H16V19Z" display="none"/>
<path id="ic-mode-hotwater" d="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z" display="none"/>
<path id="ic-mode-other" d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" display="none"/>
</g>
<text x="70" y="412" text-anchor="middle" class="lbl" font-size="11" data-i18n="mode">Tryb pracy</text>
<text id="val-mode" x="70" y="428" text-anchor="middle" class="val" font-size="12">Auto</text>
</g>
<rect class="box" x="174" y="105" width="104" height="165" rx="8" fill="#ffffff" stroke="#dadce0"/>
<text x="226" y="97" text-anchor="middle" class="title" data-i18n="heating">CO</text>
<path id="pipe-co-supply" class="pipe" stroke="#ef9f0c" d="M180,293 V258"/><path id="flow-pipe-co-supply" class="flow liquid run" d="M180,293 V258"/>
<path id="pipe-co-return" class="pipe" stroke="#d6b511" d="M284,117 H412 V300"/><path id="flow-pipe-co-return" class="flow liquid run" d="M284,117 H412 V300"/>
<path id="pipe-floor" fill="none" stroke="url(#grad-floor)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M180,258 H265 a11.75,11.75 0 0 0 0,-23.50 H193 a11.75,11.75 0 0 1 0,-23.50 H265 a11.75,11.75 0 0 0 0,-23.50 H193 a11.75,11.75 0 0 1 0,-23.50 H265 a11.75,11.75 0 0 0 0,-23.50 H193 a11.75,11.75 0 0 1 0,-23.50 H265 H284"/><path id="flow-pipe-floor" class="flow liquid thin run" d="M180,258 H265 a11.75,11.75 0 0 0 0,-23.50 H193 a11.75,11.75 0 0 1 0,-23.50 H265 a11.75,11.75 0 0 0 0,-23.50 H193 a11.75,11.75 0 0 1 0,-23.50 H265 a11.75,11.75 0 0 0 0,-23.50 H193 a11.75,11.75 0 0 1 0,-23.50 H265 H284"/>
<path id="pipe-cwu-supply" class="pipe" stroke="#c4c7cc" d="M192,305 H330 V290"/><path id="flow-pipe-cwu-supply" class="flow liquid" d="M192,305 H330 V290"/>
<path id="pipe-cwu-return" class="pipe" stroke="#c4c7cc" d="M355,290 V300 H412"/><path id="flow-pipe-cwu-return" class="flow liquid" d="M355,290 V300 H412"/>
<g id="tank">
<rect class="box" x="310" y="140" width="90" height="150" rx="32" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<rect id="fill-tank" x="313" y="143" width="84" height="144" rx="29" fill="#f05c1b" opacity="0.18"/>
<g id="pipe-cwu-coil" fill="none" stroke="#c4c7cc" stroke-width="3.5" stroke-linecap="round"><path d="M375,197.5 A20,6 0 0 0 335,203.0 M375,208.5 A20,6 0 0 0 335,214.0 M375,219.5 A20,6 0 0 0 335,225.0 M375,230.5 A20,6 0 0 0 335,236.0 M375,241.5 A20,6 0 0 0 335,247.0 M375,252.5 A20,6 0 0 0 335,258.0 " stroke-opacity="0.45"/><path d="M330,290 V186 Q330,192 335,192 M335,192 A20,6 0 0 0 375,197.5 M335,203 A20,6 0 0 0 375,208.5 M335,214 A20,6 0 0 0 375,219.5 M335,225 A20,6 0 0 0 375,230.5 M335,236 A20,6 0 0 0 375,241.5 M335,247 A20,6 0 0 0 375,252.5 M335,258 L355,266 V290"/></g>
<text x="355" y="162" text-anchor="middle" class="title" font-size="12" data-i18n="hot_water">CWU</text>
<text id="lbl-t3" x="337" y="180" class="lbl">T3</text>
<text id="val-t3" x="353" y="180" class="val" style="fill:#f05c1b">48 °C</text>
</g>
<path id="pipe-return" class="pipe" stroke="#d6b511" d="M412,300 V440 H260 V500"/><path id="flow-pipe-return" class="flow liquid run" d="M412,300 V440 H260 V500"/>
<path id="pipe-supply" class="pipe" stroke="#ef9f0c" d="M180,500 V317"/><path id="flow-pipe-supply" class="flow liquid run" d="M180,500 V317"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(180,470) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(180,272) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(350,117) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(412,380) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(296,440) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(260,482) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<g id="valve" transform="translate(180,305) rotate(-90)"><path d="M-12,-10 L0,0 L-12,10 Z" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><path id="st-valve-co" d="M12,-10 L0,0 L12,10 Z" fill="#ef9f0c" stroke="#5f6368" stroke-width="2"/><path id="st-valve-cwu" d="M-10,12 L0,0 L10,12 Z" fill="#ffffff" stroke="#5f6368" stroke-width="2"/></g>
<rect id="st-valve-bg" x="198" y="316" width="60" height="20" rx="10" fill="#fce8e6"/>
<text id="st-valve" x="228" y="330" text-anchor="middle" class="tag" fill="#c5221f">↑ CO</text>
<text x="264" y="330" text-anchor="start" class="lbl" font-size="11" data-i18n="valve">zawór 3D</text>
<g id="supply-pump" transform="translate(350,440)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-supply-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text x="350" y="400" text-anchor="middle" class="lbl" data-i18n="supply_pump">Pompa CO</text>
<text id="val-supply-pwm" x="350" y="416" text-anchor="middle" class="val">40 %</text>
<g id="heater" transform="translate(180,400) rotate(90) translate(-662,-200)"><rect class="box" x="648" y="187" width="28" height="26" rx="5" fill="#ffffff" stroke="#5f6368" stroke-width="1.8"/><path id="st-heater-coil" d="M651,200 l3,-7 l3.5,14 l3.5,-14 l3.5,14 l3.5,-14 l3,7" fill="none" stroke="#9aa0a6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g>
<text id="val-aux" x="158" y="404" text-anchor="end" class="tag" font-size="12" style="fill:#80868b">0 kW</text>
<text id="lbl-t1" x="200" y="404" class="lbl">T1</text><text id="val-t1" x="218" y="404" class="val" style="fill:#ef9f0c">38.2 °C</text>
<text id="lbl-t2" x="322" y="366" class="lbl">T2</text><text id="val-t2" x="340" y="366" class="val" style="fill:#d6b511">33.5 °C</text>
<text x="34" y="484" class="title" data-i18n="heat_pump">Pompa ciepła</text>
<path id="ref-suction" class="ref" stroke="#2563eb" d="M290,805 H370 V684"/><path id="core-ref-suction" class="core" d="M290,805 H370 V684"/><path id="flow-ref-suction" class="flow gas run" d="M290,805 H370 V684" style="stroke:#2563eb"/>
<path id="ref-discharge" class="ref" stroke="#dc2626" d="M370,636 V525 H290"/><path id="core-ref-discharge" class="core" d="M370,636 V525 H290"/><path id="flow-ref-discharge" class="flow gas run" d="M370,636 V525 H290" style="stroke:#dc2626"/>
<path id="ref-liquid" class="ref" stroke="#d6b511" d="M150,525 H70 V644"/><path id="core-ref-liquid" class="core" d="M150,525 H70 V644"/><path id="flow-ref-liquid" class="flow gas run" d="M150,525 H70 V644" style="stroke:#d6b511"/>
<path id="ref-expanded" class="ref" stroke="#2563eb" d="M70,676 V805 H150"/><path id="core-ref-expanded" class="core" d="M70,676 V805 H150"/><path id="flow-ref-expanded" class="flow gas run" d="M70,676 V805 H150" style="stroke:#2563eb"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(330,805) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(370,745) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(370,585) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(330,525) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(110,525) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(70,585) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(70,745) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(110,805) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="translate(220,805) rotate(-90) translate(-350,-240)">
<rect id="evaporator" x="325" y="170" width="50" height="140" rx="10" fill="#0f9edb" fill-opacity="0.25" stroke="#5f6368" stroke-width="1.5"/>
<path id="coil-evaporator" d="M325,200 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H345 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H325" fill="none" stroke="#0f9edb" stroke-width="4" stroke-linejoin="round"/><path id="flow-coil-evaporator" class="flow liquid thin run" d="M325,200 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H345 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H325"/>
</g>
<g transform="translate(220,525) rotate(-90) translate(-590,-240)">
<rect id="condenser" x="565" y="170" width="50" height="140" rx="10" fill="#ef9f0c" fill-opacity="0.25" stroke="#5f6368" stroke-width="1.5"/>
<path id="coil-condenser" d="M615,200 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H595 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H615" fill="none" stroke="#ef9f0c" stroke-width="4" stroke-linejoin="round"/><path id="flow-coil-condenser" class="flow liquid thin rev run" d="M615,200 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H595 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H615"/>
</g>
<text x="220" y="566" text-anchor="middle" class="lbl" font-size="10" data-i18n="condenser">skraplacz</text>
<text x="220" y="772" text-anchor="middle" class="lbl" font-size="10" data-i18n="evaporator">parownik</text>
<g id="compressor" transform="translate(370,660)"><circle id="st-compressor-disc" r="24" fill="#7cb342" stroke="#ffffff" stroke-width="3"/><g id="compressor-fan" class="fan spin" fill="#ffffff"><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(45)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(135)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(225)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(270)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(315)"/><circle r="3.5" fill="#ffffff"/></g></g>
<g id="expansion-valve" transform="translate(70,660) rotate(90)"><rect x="-16" y="-9" width="32" height="18" rx="4" fill="#e8eaed" stroke="#5f6368" stroke-width="1.5"/><path d="M-9,-9 V9 M9,-9 V9" stroke="#9aa0a6"/></g>
<text x="44" y="660" transform="rotate(-90,44,660)" text-anchor="middle" class="lbl" font-size="10" data-i18n="expansion_valve">zawór rozprężny</text>
<rect id="st-compressor-bg" x="248" y="606" width="116" height="20" rx="10" fill="#e6f4ea"/>
<text id="st-compressor" x="306" y="620" text-anchor="middle" class="tag" fill="#137333">SPRĘŻARKA ON</text>
<text id="val-hot-gas" x="330" y="513" text-anchor="middle" class="val" style="fill:#dc2626">72 °C</text>
<rect id="target-panel" x="84" y="634" width="250" height="122" data-step="22" rx="8" class="panel" fill="#f8f9fa" stroke="#dadce0"/>
<text x="96" y="654" class="lbl" data-i18n="integral">Integral</text>
<text id="val-integral" x="322" y="654" text-anchor="end" class="val">-120 °C·min</text>
<text x="96" y="676" class="lbl" data-i18n="supply_target">Zasilanie zadana</text>
<text x="322" y="676" text-anchor="end"><tspan id="val-target" class="val" fill="#f0990e">39.0 °C</tspan></text>
<text x="322" y="694" text-anchor="end"><tspan id="val-target-now" class="lbl"> (T1 38.2 °C)</tspan></text>
<g id="row-current">
<text x="96" y="716" class="lbl" data-i18n="current">Prąd</text>
<text id="val-current" x="322" y="716" text-anchor="end" class="val">6.2 A</text>
</g>
<g id="row-power">
<text id="lbl-power" x="96" y="738" class="lbl" data-i18n="power">Pobór mocy</text>
<rect id="power-track" x="166" y="729" width="92" height="8" rx="4" fill="#dadce0"/>
<rect id="power-bar" x="166" y="729" width="56.7" height="8" rx="4" fill="#1a73e8"/>
<text id="val-power" x="322" y="738" text-anchor="end" class="val">1.85 kW</text>
</g>
<rect x="10" y="970" width="400" height="125" rx="6" fill="url(#soil)"/>
<rect x="10" y="964" width="400" height="8" fill="#34a853"/>
<text x="300" y="1004" class="title" style="fill:#ffffff" data-i18n="ground">Dolne źródło</text>
<path id="pipe-borehole-up" class="pipe" stroke="#0f9edb" d="M260,1055 Q220,1095 180,1055 V970"/><path id="flow-pipe-borehole-up" class="flow liquid run" d="M260,1055 Q220,1095 180,1055 V970"/>
<path id="pipe-borehole-down" class="pipe" stroke="#1a81e3" d="M260,970 V1055"/><path id="flow-pipe-borehole-down" class="flow liquid run" d="M260,970 V1055"/>
<path id="pipe-brine-in" class="pipe" stroke="#0f9edb" d="M180,970 V830"/><path id="flow-pipe-brine-in" class="flow liquid run" d="M180,970 V830"/>
<path id="pipe-brine-out" class="pipe" stroke="#1a81e3" d="M260,830 V970"/><path id="flow-pipe-brine-out" class="flow liquid run" d="M260,830 V970"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(180,1020) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(260,1020) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(180,942) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-5,-5 L5,0 L-5,5" transform="translate(260,870) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<g id="brine-pump" transform="translate(180,890)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-brine-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text x="154" y="886" text-anchor="end" class="lbl" data-i18n="brine_pump">Pompa DŹ</text>
<text id="val-brine-pwm" x="154" y="904" text-anchor="end" class="val">65 %</text>
<text x="154" y="938" text-anchor="end" class="lbl" data-i18n="brine_in">DŹ wejście</text>
<text id="val-brine-in" x="154" y="954" text-anchor="end" class="val" style="fill:#0f9edb">2.1 °C</text>
<text x="280" y="886" class="lbl" data-i18n="brine_out">DŹ wyjście</text>
<text id="val-brine-out" x="280" y="902" class="val" style="fill:#1a81e3">-1.4 °C</text>
</svg>`;
// Below this card width (px) the portrait drawing is used (layout: auto).
const PORTRAIT_BELOW = 700;
const LAYOUTS = ["auto", "landscape", "portrait"];

const I18N = {
  pl: {
    outdoor: "Zewnętrzna", heatstop: "stop CO", ground: "Dolne źródło", brine_pump: "Pompa DŹ", brine_in: "DŹ wejście",
    brine_out: "DŹ wyjście", heat_pump: "Pompa ciepła", evaporator: "parownik", condenser: "skraplacz",
    expansion_valve: "zawór rozprężny", hot_gas: "Gorący gaz", current: "Prąd", integral: "Integral",
    supply_target: "Zasilanie zadana", aux_heaters: "grzałki", supply_pump: "Pompa CO", valve: "zawór 3D",
    heating: "CO", hot_water: "CWU", setpoint: "zadana", room_temp: "Temperatura w pokoju",
    setpoint_hint: "Temperatura zadana", transmit_hint: "Nadawanie do pompy (303/304)", active_target: "Aktywna (r03)",
    fallback_target: "Awaryjna (r32)", room_factor: "Waga temp. pok.", legend: "Kolor = temperatura",
    inactive: "nieaktywna gałąź", compressor_on: "SPRĘŻARKA ON", compressor_off: "SPRĘŻARKA OFF",
    sensor_ok: "czujnik OK", sensor_alarm: "ALARM czujnika", sensor_ignored: "czujnik pominięty",
    power: "Pobór mocy", mode: "Tryb pracy", mode_off: "Wyłączona", mode_auto: "Auto",
    mode_heatpump: "Tylko pompa ciepła", mode_heater: "Tylko grzałki", mode_hotwater: "Tylko CWU",
    alarm: "Alarm", alarm_high_pressure: "wysokie ciśnienie", alarm_low_pressure: "niskie ciśnienie",
    alarm_motor_breaker: "wyłącznik silnika", alarm_brine_flow: "przepływ DŹ", alarm_brine_temperature: "temperatura DŹ",
    alarm_outdoor_sensor: "czujnik zewnętrzny", alarm_supply_sensor: "czujnik zasilania (T1)",
    alarm_return_sensor: "czujnik powrotu (T2)", alarm_hotwater_sensor: "czujnik CWU",
    alarm_indoor_sensor: "czujnik pokojowy", alarm_phase_order: "kolejność faz", alarm_overheating: "przegrzanie",
  },
  en: {
    outdoor: "Outdoor", heatstop: "heat stop", ground: "Ground loop", brine_pump: "Brine pump", brine_in: "Brine in",
    brine_out: "Brine out", heat_pump: "Heat pump", evaporator: "evaporator", condenser: "condenser",
    expansion_valve: "expansion valve", hot_gas: "Hot gas", current: "Current", integral: "Integral",
    supply_target: "Supply target", aux_heaters: "aux heaters", supply_pump: "Heating pump", valve: "3-way valve",
    heating: "Heating", hot_water: "DHW", setpoint: "setpoint", room_temp: "Room temperature",
    setpoint_hint: "Room setpoint", transmit_hint: "Sending to the pump (303/304)", active_target: "Active (r03)",
    fallback_target: "Fallback (r32)", room_factor: "Room factor", legend: "Colour = temperature",
    inactive: "inactive branch", compressor_on: "COMPRESSOR ON", compressor_off: "COMPRESSOR OFF",
    sensor_ok: "sensor OK", sensor_alarm: "sensor ALARM", sensor_ignored: "sensor ignored",
    power: "Power", mode: "Operating mode", mode_off: "Off", mode_auto: "Auto",
    mode_heatpump: "Heat pump only", mode_heater: "Heaters only", mode_hotwater: "Hot water only",
    alarm: "Alarm", alarm_high_pressure: "high pressure", alarm_low_pressure: "low pressure",
    alarm_motor_breaker: "motor breaker", alarm_brine_flow: "brine flow", alarm_brine_temperature: "brine temperature",
    alarm_outdoor_sensor: "outdoor sensor", alarm_supply_sensor: "supply sensor (T1)",
    alarm_return_sensor: "return sensor (T2)", alarm_hotwater_sensor: "hot water sensor",
    alarm_indoor_sensor: "indoor sensor", alarm_phase_order: "phase order", alarm_overheating: "overheating",
  },
};

// Entity keys accepted under `entities:` (names follow esphome-thermia / esphome-thermia-room).
const ENTITY_KEYS = [
  "outdoor", "heatstop", "brine_in", "brine_out", "brine_pump", "brine_pump_speed", "compressor", "hot_gas", "current",
  "aux_3kw", "aux_6kw", "integral", "supply", "return", "supply_target", "supply_pump", "supply_pump_speed",
  "hotwater_production", "hotwater", "room_temperature", "setpoint", "indoor_target", "fallback_setpoint",
  "room_factor", "alarm_indoor_sensor", "transmit", "power", "mode",
  "alarm", "alarm_high_pressure", "alarm_low_pressure", "alarm_motor_breaker", "alarm_brine_flow",
  "alarm_brine_temperature", "alarm_outdoor_sensor", "alarm_supply_sensor", "alarm_return_sensor",
  "alarm_hotwater_sensor", "alarm_phase_order", "alarm_overheating",
];

// Alarm entities shown in the banner: the specific ones first, the pump's general alarm last.
const ALARM_KEYS = ["alarm_high_pressure", "alarm_low_pressure", "alarm_motor_breaker", "alarm_brine_flow",
  "alarm_brine_temperature", "alarm_outdoor_sensor", "alarm_supply_sensor", "alarm_return_sensor",
  "alarm_hotwater_sensor", "alarm_indoor_sensor", "alarm_phase_order", "alarm_overheating", "alarm"];

// Visual editor (gives the card the Config / Visibility / Layout tabs in HA). Groups follow the drawing.
const EDITOR_GROUPS = [
  ["ground", ["outdoor", "heatstop", "brine_in", "brine_out", "brine_pump", "brine_pump_speed"]],
  ["heat_pump", ["mode", "compressor", "hot_gas", "current", "power", "aux_3kw", "aux_6kw", "integral",
    "supply_target"]],
  ["heating_side", ["supply", "return", "supply_pump", "supply_pump_speed", "hotwater_production", "hotwater"]],
  ["room", ["room_temperature", "setpoint", "indoor_target", "fallback_setpoint", "room_factor", "transmit"]],
  ["alarms", ["alarm", "alarm_high_pressure", "alarm_low_pressure", "alarm_motor_breaker", "alarm_brine_flow",
    "alarm_brine_temperature", "alarm_outdoor_sensor", "alarm_supply_sensor", "alarm_return_sensor",
    "alarm_hotwater_sensor", "alarm_indoor_sensor", "alarm_phase_order", "alarm_overheating"]],
];
const BINARY_KEYS = ["brine_pump", "compressor", "aux_3kw", "aux_6kw", "supply_pump", "hotwater_production",
  "alarm_indoor_sensor", "transmit", ...ALARM_KEYS];
const EDITOR_LABELS = {
  pl: {
    title: "Tytuł", language: "Język", layout: "Układ rysunku", entities: "Encje", device: "Urządzenie ESPHome (automatyczny dobór encji)", ground: "Dolne źródło", heat_pump: "Pompa ciepła",
    heating_side: "CO / CWU", room: "Czujnik pokojowy", alarms: "Alarms", outdoor: "Temperatura zewnętrzna",
    heatstop: "Stop grzania CO (Heatstop)",
    brine_in: "DŹ wejście", brine_out: "DŹ wyjście", brine_pump: "Pompa DŹ (włączona)",
    brine_pump_speed: "Pompa DŹ (moc %)", compressor: "Sprężarka (włączona)", hot_gas: "Gorący gaz",
    current: "Prąd", aux_3kw: "Grzałka 3 kW", aux_6kw: "Grzałka 6 kW", integral: "Integral",
    supply_target: "Zasilanie zadana", supply: "Zasilanie T1", return: "Powrót T2",
    supply_pump: "Pompa CO (włączona)", supply_pump_speed: "Pompa CO (moc %)",
    hotwater_production: "Grzanie CWU (zawór 3D)", hotwater: "CWU T3", room_temperature: "Temperatura pokojowa",
    setpoint: "Temperatura zadana (przyciski −/+)", indoor_target: "Zadana aktywna (r03)",
    fallback_setpoint: "Zadana awaryjna (r32)", room_factor: "Waga temp. pokojowej",
    alarm_indoor_sensor: "Alarm: czujnik pokojowy", transmit: "Nadawanie czujnika pokojowego (wyłącznik)",
    power: "Pobór mocy (W / kW)", power_max: "Skala mocy (kW)", mode: "Tryb pracy",
    animation: "Animacje (przepływ, pompy, sprężarka)",
    alarm: "Alarm ogólny", alarm_high_pressure: "Alarm: wysokie ciśnienie", alarm_low_pressure: "Alarm: niskie ciśnienie",
    alarm_motor_breaker: "Alarm: wyłącznik silnika", alarm_brine_flow: "Alarm: przepływ DŹ",
    alarm_brine_temperature: "Alarm: temperatura DŹ", alarm_outdoor_sensor: "Alarm: czujnik zewnętrzny",
    alarm_supply_sensor: "Alarm: czujnik zasilania (T1)", alarm_return_sensor: "Alarm: czujnik powrotu (T2)",
    alarm_hotwater_sensor: "Alarm: czujnik CWU", alarm_phase_order: "Alarm: kolejność faz",
    alarm_overheating: "Alarm: przegrzanie",
  },
  en: {
    title: "Title", language: "Language", layout: "Drawing layout", entities: "Entities", device: "ESPHome device (fills in the entities)", ground: "Ground loop", heat_pump: "Heat pump",
    heating_side: "Heating / hot water", room: "Room sensor", alarms: "Alarms", outdoor: "Outdoor temperature",
    heatstop: "Heating stop (heatstop)",
    brine_in: "Brine in", brine_out: "Brine out", brine_pump: "Brine pump (on/off)",
    brine_pump_speed: "Brine pump (speed %)", compressor: "Compressor (on/off)", hot_gas: "Hot gas",
    current: "Current", aux_3kw: "Aux heater 3 kW", aux_6kw: "Aux heater 6 kW", integral: "Integral",
    supply_target: "Supply target", supply: "Supply T1", return: "Return T2",
    supply_pump: "Heating pump (on/off)", supply_pump_speed: "Heating pump (speed %)",
    hotwater_production: "Hot water production (3-way valve)", hotwater: "Hot water T3",
    room_temperature: "Room temperature", setpoint: "Room setpoint (−/+ buttons)",
    indoor_target: "Active target (r03)", fallback_setpoint: "Fallback setpoint (r32)",
    room_factor: "Room factor", alarm_indoor_sensor: "Alarm: indoor sensor",
    transmit: "Room sensor transmission (switch)", power: "Power (W / kW)", power_max: "Power scale (kW)",
    mode: "Operating mode", animation: "Animations (flow, pumps, compressor)",
    alarm: "General alarm", alarm_high_pressure: "Alarm: high pressure", alarm_low_pressure: "Alarm: low pressure",
    alarm_motor_breaker: "Alarm: motor breaker", alarm_brine_flow: "Alarm: brine flow",
    alarm_brine_temperature: "Alarm: brine temperature", alarm_outdoor_sensor: "Alarm: outdoor sensor",
    alarm_supply_sensor: "Alarm: supply sensor (T1)", alarm_return_sensor: "Alarm: return sensor (T2)",
    alarm_hotwater_sensor: "Alarm: hot water sensor", alarm_phase_order: "Alarm: phase order",
    alarm_overheating: "Alarm: overheating",
  },
};

function langOf(hass) {
  const lang = (hass && hass.language) || "en";
  return lang.startsWith("pl") ? "pl" : "en";
}

// ---------- device auto-detection ----------
// 1. Card maps published by the firmware: a select whose first option is MAP_MARKER, the rest "<config key>=<name>"
//    (esphome-thermia `card_map`, esphome-thermia-room `card_map`).
// 2. For whatever is still missing: keywords (PL / EN) in the entity names, domain and a few attributes.
const MAP_MARKER = "thermia-card-map:1";
// firmware config key -> [card key, priority] (higher wins when two firmware keys map to the same card key)
const FW_TO_CARD = {
  temp_outdoor: ["outdoor", 1], setting_heating_stop_temp: ["heatstop", 1], temp_brine_in: ["brine_in", 1], temp_brine_out: ["brine_out", 1],
  brine_pump: ["brine_pump", 1], brine_pump_speed: ["brine_pump_speed", 1], compressor: ["compressor", 1],
  temp_hot_gas: ["hot_gas", 1], current: ["current", 1], aux_3kw: ["aux_3kw", 1], aux_6kw: ["aux_6kw", 1],
  integral: ["integral", 1], temp_supply: ["supply", 1], temp_return: ["return", 1],
  temp_supply_target: ["supply_target", 1], supply_pump: ["supply_pump", 1],
  supply_pump_speed: ["supply_pump_speed", 1], hotwater_production: ["hotwater_production", 1],
  temp_hotwater: ["hotwater", 1], temp_indoor_target: ["indoor_target", 1],
  setting_indoor_temp: ["fallback_setpoint", 1], setting_room_factor: ["room_factor", 1],
  alarm_indoor_sensor: ["alarm_indoor_sensor", 1],
  // every alarm the pump reports (card_map lists them all); the card's keys match the firmware's
  alarm: ["alarm", 1],
  alarm_high_pressure: ["alarm_high_pressure", 1], alarm_low_pressure: ["alarm_low_pressure", 1],
  alarm_motor_breaker: ["alarm_motor_breaker", 1], alarm_brine_flow: ["alarm_brine_flow", 1],
  alarm_brine_temperature: ["alarm_brine_temperature", 1], alarm_outdoor_sensor: ["alarm_outdoor_sensor", 1],
  alarm_supply_sensor: ["alarm_supply_sensor", 1], alarm_return_sensor: ["alarm_return_sensor", 1],
  alarm_hotwater_sensor: ["alarm_hotwater_sensor", 1], alarm_phase_order: ["alarm_phase_order", 1],
  alarm_overheating: ["alarm_overheating", 1],
  temp_indoor: ["room_temperature", 1],          // what the pump reports ...
  room_temperature: ["room_temperature", 2],     // ... loses to what thermia_room sends
  setpoint: ["setpoint", 2],
  transmit: ["transmit", 2],
  setting_main_mode: ["mode", 1],
};
const SENSORS = ["sensor", "number", "input_number"];
const BINARIES = ["binary_sensor", "switch", "input_boolean"];
const SELECTS = ["select", "input_select"];
const PUMP_DZ = /(pomp|pump).*(dz|brine|zrodl|ground)|(dz|brine|ground).*(pomp|pump)/;
const PUMP_CO = /(pomp|pump).*(obieg|\bco\b|heating|circulation|supply)|(obieg|\bco\b|heating|circulation|supply).*(pomp|pump)/;
const SPEED = /\bmoc\b|speed|predk|pwm/;
// Order matters: more specific keys first, so they are not taken by a broader pattern.
const KEYWORDS = [
  ["supply_target", SENSORS, /(zasil|supply).*(zadan|target)|(zadan|target).*(zasil|supply)/],
  ["supply", SENSORS, /zasil|supply|\bt1\b/, /zadan|target|shunt|bocznik/],
  ["return", SENSORS, /powrot|return|\bt2\b/, /zadan|target/],
  ["heatstop", SENSORS, /heat ?stop|stop grzan|heating stop/],
  ["outdoor", SENSORS, /zewn|outdoor|outside/, /stop/],
  ["brine_in", SENSORS, /(dz|brine|ground).*(wej|\bin\b|inlet)|(wej|inlet).*(dz|brine)/],
  ["brine_out", SENSORS, /(dz|brine|ground).*(wyj|\bout\b|outlet)|(wyj|outlet).*(dz|brine)/],
  ["brine_pump_speed", SENSORS, PUMP_DZ, null, (n) => SPEED.test(n)],
  ["brine_pump", BINARIES, PUMP_DZ],
  ["supply_pump_speed", SENSORS, PUMP_CO, null, (n) => SPEED.test(n)],
  ["supply_pump", BINARIES, PUMP_CO],
  ["compressor", BINARIES, /sprez|compressor/],
  ["hot_gas", SENSORS, /gorac|hot gas|tlocz|discharge/],
  ["current", SENSORS, /\bprad\b|current/, /czas|runtime/],
  ["aux_3kw", BINARIES, /\b3 ?kw\b/],
  ["aux_6kw", BINARIES, /\b6 ?kw\b/],
  ["integral", SENSORS, /integral|calka/],
  ["hotwater_production", BINARIES, /cwu|hot ?water|dhw|ciepla woda|podgrz/, /alarm/],
  ["hotwater", SENSORS, /cwu|hot ?water|dhw|ciepla woda/, /prog|start|stop|threshold|czas|runtime/],
  ["alarm_indoor_sensor", BINARIES, /alarm.*(pok|room|indoor|wewn)/],
  ["transmit", ["switch", "input_boolean"], /nadaw|transmi|wysyl/],
  ["indoor_target", SENSORS, /(wewn|indoor|pok|room).*(zadan|target)|aktywn|active/, /awaryj|fallback/],
  // the room-sensor setpoint steps by 0.5 °C, the pump's own (r32) by 1 °C
  ["setpoint", ["number", "input_number"], /zadan|setpoint/, /awaryj|fallback|aktywn|active|zasil|supply/,
    (n, st) => (Number(st && st.attributes.step) === 0.5 ? 2 : 1)],
  ["fallback_setpoint", ["number", "input_number"], /awaryj|fallback|bez czujnik|(pok|indoor|room|wewn).*zadan/,
    /zasil|supply/],
  ["room_factor", ["number", "input_number", "sensor"], /waga|room factor|wplyw/],
  ["room_temperature", ["number", "input_number", "sensor"], /emul|(pok|room|wewn|indoor).*temp/,
    /zadan|setpoint|target|awaryj|fallback|waga|factor/,
    (n, st, eid) => (eid.startsWith("number.") ? 2 : 1)],
  ["mode", SELECTS, /tryb|mode/, /smart|grid|\bsg\b|evu|map/],
  // usually from a separate meter; only with a power unit (the pump speeds, "Pompa DŹ moc", are in %)
  ["power", SENSORS, /\bmoc\b|power|pobor/, /speed|predk|max|limit|factor/,
    (n, st) => (st && (st.attributes.device_class === "power" || /^k?W$/.test(st.attributes.unit_of_measurement)) ? 1 : 0)],
];

function norm(s) {
  return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l")
    .replace(/[^a-z0-9]+/g, " ").trim();
}

function deviceEntityIds(hass, deviceId) {
  if (!hass || !hass.entities || !deviceId) return [];
  return Object.values(hass.entities).filter((e) => e.device_id === deviceId).map((e) => e.entity_id);
}

function detectEntities(hass, deviceId) {
  const result = {};
  const ids = deviceEntityIds(hass, deviceId);
  if (!ids.length) return result;
  const dev = hass.devices && hass.devices[deviceId];
  const devName = norm(dev && (dev.name_by_user || dev.name));
  // Entity name without the device prefix that has_entity_name adds to friendly_name.
  const names = {};
  for (const eid of ids) {
    const reg = hass.entities[eid];
    const st = hass.states[eid];
    let n = norm((reg && reg.name) || (st && st.attributes.friendly_name) || eid.split(".")[1]);
    if (devName && n.startsWith(`${devName} `)) n = n.slice(devName.length + 1);
    names[eid] = n;
  }
  const used = new Set();
  const prio = {};
  for (const eid of ids) {
    const opts = eid.startsWith("select.") && hass.states[eid] && hass.states[eid].attributes.options;
    if (!Array.isArray(opts) || opts[0] !== MAP_MARKER) continue;
    used.add(eid);  // the map itself is never a value
    for (const opt of opts.slice(1)) {
      const at = opt.indexOf("=");
      const target = FW_TO_CARD[opt.slice(0, at)];
      if (at < 0 || !target) continue;
      const [key, p] = target;
      const want = norm(opt.slice(at + 1));
      const match = ids.find((e) => !used.has(e) && (names[e] === want || names[e].endsWith(` ${want}`)));
      if (!match || (prio[key] || 0) >= p) continue;
      if (result[key]) used.delete(result[key]);
      result[key] = match;
      prio[key] = p;
      used.add(match);
    }
  }
  for (const [key, domains, re, not, score] of KEYWORDS) {
    if (result[key]) continue;
    let best;
    let bestScore = 0;
    for (const eid of ids) {
      if (used.has(eid) || !domains.includes(eid.split(".")[0])) continue;
      const n = names[eid];
      if (!re.test(n) || (not && not.test(n))) continue;
      const sc = score ? score(n, hass.states[eid], eid) : 1;
      if (sc > bestScore) {
        best = eid;
        bestScore = sc;
      }
    }
    if (best) {
      result[key] = best;
      used.add(best);
    }
  }
  return result;
}

// ---------- visual editor ----------
// Usually not on the pump's ESPHome device (a separate energy meter), so their lists are never limited to it.
const EXTERNAL_KEYS = ["power"];

// The list is limited to the chosen device's entities, plus the one already set: an entity outside the list would
// show as "unknown entity selected" in HA's picker.
function entitySelector(key, include, current) {
  const domain = BINARY_KEYS.includes(key) ? BINARIES : key === "mode" ? [...SELECTS, "sensor"]
    : key === "setpoint" ? ["number", "input_number"] : SENSORS;
  if (!include || !include.length || EXTERNAL_KEYS.includes(key)) return { entity: { domain } };
  const ids = current && !include.includes(current) ? [...include, current] : include;
  return { entity: { domain, include_entities: ids } };
}

function editorSchema(lang, deviceEntities, entities = {}) {
  const L = EDITOR_LABELS[lang];
  return [
    {
      type: "grid",
      name: "",
      schema: [
        { name: "title", selector: { text: {} } },
        {
          name: "language",
          selector: {
            select: { mode: "dropdown", options: [{ value: "pl", label: "Polski" }, { value: "en", label: "English" }] },
          },
        },
        {
          name: "layout",
          selector: {
            select: {
              mode: "dropdown",
              options: lang === "pl"
                ? [{ value: "auto", label: "Automatyczny" }, { value: "landscape", label: "Poziomy" },
                  { value: "portrait", label: "Pionowy (telefon)" }]
                : [{ value: "auto", label: "Auto" }, { value: "landscape", label: "Landscape" },
                  { value: "portrait", label: "Portrait (phone)" }],
            },
          },
        },
        { name: "power_max", selector: { number: { min: 0.5, max: 30, step: 0.5, mode: "box", unit_of_measurement: "kW" } } },
        { name: "animation", selector: { boolean: {} } },
      ],
    },
    { name: "device", selector: { device: { filter: { integration: "esphome" } } } },
    {
      type: "expandable",
      name: "entities",
      title: L.entities,
      expanded: true,
      schema: EDITOR_GROUPS.map(([group, keys]) => ({
        type: "expandable",
        flatten: true,
        name: group,
        title: L[group],
        schema: keys.map((key) => ({ name: key, selector: entitySelector(key, deviceEntities, entities[key]) })),
      })),
    },
  ];
}

// <ha-form> is lazy-loaded by HA; opening a built-in card editor that uses it makes sure it is defined.
async function loadHaForm() {
  if (customElements.get("ha-form") || !window.loadCardHelpers) return;
  const helpers = await window.loadCardHelpers();
  const card = await helpers.createCardElement({ type: "entities", entities: [] });
  if (card && card.constructor.getConfigElement) await card.constructor.getConfigElement();
}

// Click targets: each entity gets one invisible rectangle covering its label, value and icon, so the whole area is
// clickable, not only the glyphs. Entries are element ids, or "i18n:<key>" for a translated label.
const CLICK_GROUPS = {
  outdoor: ["outdoor"],
  heatstop: ["val-heatstop"],
  brine_in: ["i18n:brine_in", "val-brine-in"],
  brine_out: ["i18n:brine_out", "val-brine-out"],
  brine_pump: ["i18n:brine_pump", "val-brine-pwm", "brine-pump"],
  compressor: ["compressor", "st-compressor-bg"],
  hot_gas: ["val-hot-gas"],
  current: ["i18n:current", "val-current"],
  integral: ["i18n:integral", "val-integral"],
  supply_target: ["i18n:supply_target", "val-target", "val-target-now"],
  aux_3kw: ["heater", "val-aux"],
  supply: ["lbl-t1", "val-t1"],
  return: ["lbl-t2", "val-t2"],
  supply_pump: ["i18n:supply_pump", "val-supply-pwm", "supply-pump"],
  hotwater_production: ["i18n:valve", "st-valve-bg", "valve"],
  hotwater: ["lbl-t3", "val-t3"],
  room_temperature: ["ic-room", "val-room"],
  setpoint: ["ic-setpoint", "val-sp-sensor"],
  indoor_target: ["i18n:active_target", "val-sp-active"],
  fallback_setpoint: ["i18n:fallback_target", "val-sp-fallback"],
  room_factor: ["i18n:room_factor", "val-room-factor"],
  alarm_indoor_sensor: ["st-room-alarm"],
  transmit: ["ic-transmit"],
  power: ["lbl-power", "power-track", "val-power"],
  mode: ["mode"],
};
// Without a binary sensor, the pumps fall back to their speed entity.
const CLICK_FALLBACK = { brine_pump: "brine_pump_speed", supply_pump: "supply_pump_speed", aux_3kw: "aux_6kw" };

const OFF = "#c4c7cc";
const CHIP_OFF = "var(--secondary-background-color, #f1f3f4)";  // follows the HA theme (light / dark)
const STOPS = [[-5, [37, 99, 235]], [5, [6, 182, 212]], [20, [34, 197, 94]], [35, [234, 179, 8]],
  [45, [249, 115, 22]], [55, [220, 38, 38]]];

// Operating mode -> [icon colour, disc colour]. modeOf() recognises the esphome-thermia options (Off, Auto,
// Heatpump only, Heater only, Hot water only) and similar wording (PL / EN) in an input_select; anything else
// gets the cog icon and its own text.
const MODE_STYLE = {
  off: ["#5f6368", CHIP_OFF], auto: ["#1a73e8", "#e8f0fe"], heatpump: ["#137333", "#e6f4ea"],
  heater: ["#c5221f", "#fce8e6"], hotwater: ["#b06000", "#fef7e0"], other: ["#5f6368", CHIP_OFF],
};

function modeOf(state) {
  const n = norm(state);
  if (/^(off|wyl)/.test(n)) return "off";
  if (/auto/.test(n)) return "auto";
  if (/hot ?water|cwu|dhw|ciepla woda/.test(n)) return "hotwater";
  if (/heat ?pump|pompa|compressor|sprez/.test(n)) return "heatpump";
  if (/heater|grzal|electric|elektr|aux/.test(n)) return "heater";
  return "other";
}

// Same scale as src/schematic.py: -5 °C blue ... 55 °C red.
function tcol(t) {
  if (!Number.isFinite(t)) return OFF;
  let c = STOPS[0][1];
  if (t >= STOPS[STOPS.length - 1][0]) c = STOPS[STOPS.length - 1][1];
  else {
    for (let i = 0; i < STOPS.length - 1; i++) {
      const [a, ca] = STOPS[i];
      const [b, cb] = STOPS[i + 1];
      if (t >= a && t <= b) {
        const f = (t - a) / (b - a);
        c = ca.map((x, k) => Math.round(x + (cb[k] - x) * f));
        break;
      }
    }
  }
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

const STYLE = `
  :host { display: block; }
  ha-card { padding: 8px; overflow: hidden; }
  .card-title { padding: 4px 8px 8px; font-size: 1.2em; }
  svg { width: 100%; height: auto; display: block; }
  svg.portrait { max-width: 520px; margin: 0 auto; }
  svg .bg { fill: transparent; }
  svg .box { fill: var(--card-background-color, #fff); }
  svg .core { stroke: var(--card-background-color, #fff); }
  svg .panel { fill: var(--secondary-background-color, #f8f9fa); }
  svg .lbl { fill: var(--secondary-text-color, #5f6368); }
  svg .val, svg .title { fill: var(--primary-text-color, #202124); }
  svg #power-track { fill: var(--divider-color, #dadce0); }
  svg .click { cursor: pointer; }
  svg .hit { fill: transparent; cursor: pointer; }
  svg .hit:hover { fill: var(--primary-color, #03a9f4); fill-opacity: 0.08; }
  svg #btn-sp-down, svg #btn-sp-up { cursor: pointer; }
  svg.paused .spin, svg.paused .flow { animation-play-state: paused; }
  @media (prefers-reduced-motion: reduce) { svg .spin, svg .flow, #alarm-banner.pulse svg { animation: none; } }
  /* animation: false — nothing moves; the flow patterns stay as a still marking of water / refrigerant */
  svg.still .spin, svg.still .flow { animation: none; }
  svg #btn-sp-down:active circle, svg #btn-sp-up:active circle { fill: #c6dafc; }
  /* alarm banner: only visible while at least one alarm entity is on; click opens the first active one */
  #alarm-banner { display: none; align-items: center; gap: 8px; margin: 0 2px 8px; padding: 9px 12px;
    border-radius: 8px; background: #fce8e6; color: #c5221f; font-size: 14px; font-weight: 500;
    line-height: 1.35; cursor: pointer; }
  #alarm-banner.show { display: flex; }
  #alarm-banner.dark { background: rgba(220, 38, 38, 0.25); color: #f28b82; }
  #alarm-banner svg { width: 18px; height: 18px; flex: none; fill: currentColor; }
  #alarm-banner.pulse svg { animation: th-alarm-pulse 1.6s ease-in-out infinite; }
  #alarm-banner.pulse.paused svg { animation-play-state: paused; }
  @keyframes th-alarm-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
`;

class ThermiaHeatpumpCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("thermia-heatpump-card-editor");
  }

  // Exposed for the editor and for tests.
  static detectEntities(hass, deviceId) {
    return detectEntities(hass, deviceId);
  }

  static getStubConfig() {
    return { entities: {} };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    if (config.entities !== undefined && (typeof config.entities !== "object" || config.entities === null))
      throw new Error("entities: must be a map of key: entity_id");
    config = { ...config, entities: { ...(config.entities || {}) } };
    const unknown = Object.keys(config.entities).filter((k) => !ENTITY_KEYS.includes(k));
    if (unknown.length) throw new Error(`Unknown entity keys: ${unknown.join(", ")}`);
    if (config.language && !I18N[config.language]) throw new Error("language: must be pl or en");
    if (config.layout && !LAYOUTS.includes(config.layout)) throw new Error("layout: must be auto, landscape or portrait");
    if (config.device !== undefined && typeof config.device !== "string") throw new Error("device: must be a device id");
    if (config.power_max !== undefined && !(Number(config.power_max) > 0))
      throw new Error("power_max: must be a number of kW above 0");
    if (config.animation !== undefined && typeof config.animation !== "boolean")
      throw new Error("animation: must be true or false");
    this._config = config;
    this._ents = config.entities;
    this._detectedFor = undefined;
    if (this._root) this._build();
  }

  getCardSize() {
    return 6;
  }

  // Sections view: take the full width of the section (the drawing scales with the width, so a narrow card is a
  // small drawing). Widen the section itself with column_span, or use a panel view.
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 12 };
  }

  set hass(hass) {
    this._hass = hass;
    // `device:` fills in every entity that is not given explicitly. Re-run only when the registry changes.
    if (this._config.device && hass.entities !== this._detectedFor) {
      this._detectedFor = hass.entities;
      const ents = { ...detectEntities(hass, this._config.device), ...this._config.entities };
      const changed = JSON.stringify(ents) !== JSON.stringify(this._ents);
      this._ents = ents;
      if (changed && this._root) this._build();
    }
    if (!this._root) this._build();
    this._update();
  }

  get _lang() {
    const lang = this._config.language || (this._hass && this._hass.language) || "en";
    return I18N[lang] ? lang : lang.startsWith("pl") ? "pl" : "en";
  }

  _t(key) {
    return I18N[this._lang][key] || I18N.en[key] || key;
  }

  _build() {
    if (!this._root) this._root = this.attachShadow({ mode: "open" });
    const title = this._config.title ? `<div class="card-title">${this._config.title}</div>` : "";
    this._layout = this._layoutFor(this._width);
    const svg = this._layout === "portrait" ? SVG_PORTRAIT : SVG;
    this._root.innerHTML = `<style>${STYLE}</style><ha-card>${title}
      <div id="alarm-banner"><svg viewBox="0 0 24 24"><path d="M13 14H11V9H13M13 18H11V16H13M1 21H23L12 2L1 21Z"/></svg><span id="alarm-text"></span></div>
      ${svg}</ha-card>`;
    // the banner carries an icon <svg> of its own, so the drawing is the direct child of <ha-card>
    this._svg = this._root.querySelector("ha-card > svg");
    this._svg.classList.toggle("portrait", this._layout === "portrait");
    this._svg.classList.toggle("still", this._config.animation === false);
    this._svg.removeAttribute("width");
    this._svg.removeAttribute("height");
    for (const el of this._svg.querySelectorAll("[data-i18n]")) el.textContent = this._t(el.dataset.i18n);
    this._hitsDone = false;
    this._lastStates = undefined;
    this._el("btn-sp-down").addEventListener("click", () => this._stepSetpoint(-1));
    this._el("btn-sp-up").addEventListener("click", () => this._stepSetpoint(1));
    this._root.getElementById("alarm-banner").addEventListener("click", () => this._moreInfo(this._alarmKey));
  }

  // `layout: auto` (default): the portrait drawing on narrow cards (phones), the landscape one otherwise.
  _layoutFor(width) {
    const layout = this._config.layout || "auto";
    if (layout !== "auto") return layout;
    return width > 0 && width < PORTRAIT_BELOW ? "portrait" : "landscape";
  }

  connectedCallback() {
    // Switch the drawing when the card's width crosses PORTRAIT_BELOW (rotating the phone, resizing the window).
    if (!this._resizer && "ResizeObserver" in window) {
      this._resizer = new ResizeObserver((entries) => {
        this._width = entries[entries.length - 1].contentRect.width;
        if (this._root && this._layoutFor(this._width) !== this._layout) {
          this._build();
          this._update();
        }
      });
      this._resizer.observe(this);
    }
    // Pause the spinning icons while the card is off screen (another view, collapsed, scrolled away).
    if (!this._observer && "IntersectionObserver" in window) {
      this._observer = new IntersectionObserver((entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (this._svg) this._svg.classList.toggle("paused", !visible);
        const banner = this._root && this._root.getElementById("alarm-banner");
        if (banner) banner.classList.toggle("paused", !visible);
        if (visible) this._addHitAreas();
      });
      this._observer.observe(this);
    }
  }

  disconnectedCallback() {
    if (this._observer) this._observer.disconnect();
    this._observer = undefined;
    if (this._resizer) this._resizer.disconnect();
    this._resizer = undefined;
  }

  // Needs real layout (getBoundingClientRect), so it runs once the card is visible and sized.
  _addHitAreas() {
    if (this._hitsDone || !this._svg) return;
    const ctm = this._svg.getScreenCTM();
    if (!ctm || this._svg.getBoundingClientRect().width === 0) return;
    const inv = ctm.inverse();
    const NS = "http://www.w3.org/2000/svg";
    const layer = document.createElementNS(NS, "g");
    layer.setAttribute("id", "hit-layer");
    for (const [key, refs] of Object.entries(CLICK_GROUPS)) {
      const entityKey = this._ents[key] ? key : CLICK_FALLBACK[key];
      if (!entityKey || !this._ents[entityKey]) continue;
      let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
      for (const ref of refs) {
        const el = ref.startsWith("i18n:")
          ? this._svg.querySelector(`[data-i18n="${ref.slice(5)}"]`)
          : this._el(ref);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        for (const [px, py] of [[r.left, r.top], [r.right, r.bottom]]) {
          const pt = new DOMPoint(px, py).matrixTransform(inv);
          x1 = Math.min(x1, pt.x); y1 = Math.min(y1, pt.y); x2 = Math.max(x2, pt.x); y2 = Math.max(y2, pt.y);
        }
      }
      if (!Number.isFinite(x1)) continue;
      const pad = 4;
      const rect = document.createElementNS(NS, "rect");
      rect.setAttribute("class", "hit");
      rect.setAttribute("x", x1 - pad);
      rect.setAttribute("y", y1 - pad);
      rect.setAttribute("width", x2 - x1 + 2 * pad);
      rect.setAttribute("height", y2 - y1 + 2 * pad);
      rect.setAttribute("rx", 6);
      rect.dataset.entity = entityKey;
      rect.addEventListener("click", () => this._moreInfo(key === "aux_3kw" ? this._auxKey(entityKey) : entityKey));
      layer.appendChild(rect);
    }
    // On top of everything; the -/+ buttons sit outside every hit area, so they stay clickable.
    this._svg.appendChild(layer);
    this._hitsDone = true;
  }

  _el(id) {
    return this._svg.getElementById ? this._svg.getElementById(id) : this._svg.querySelector(`#${id}`);
  }

  _state(key) {
    const id = this._ents[key];
    return id && this._hass ? this._hass.states[id] : undefined;
  }

  _num(key) {
    const st = this._state(key);
    return st ? parseFloat(st.state) : NaN;
  }

  // true/false for binary entities, undefined if not configured or unavailable
  _on(key) {
    const st = this._state(key);
    if (!st || st.state === "unavailable" || st.state === "unknown") return undefined;
    return st.state === "on";
  }

  _text(id, text, color) {
    const el = this._el(id);
    if (!el) return;
    el.textContent = text;
    if (color !== undefined) el.style.fill = color;
  }

  // A pipe that is not in use is grey; its flow animation (flow-<id>, see schematic.py) runs otherwise.
  // The refrigerant's dots take the pipe's colour, the liquids' dashes stay white.
  _stroke(id, color, flowing = color !== OFF) {
    const el = this._el(id);
    if (el) el.style.stroke = color;
    this._flow(id, flowing);
    const flow = id.startsWith("ref-") && this._el(`flow-${id}`);
    if (flow) flow.style.stroke = color;
  }

  _flow(id, on) {
    const el = this._el(`flow-${id}`);
    if (el) el.classList.toggle("run", !!on);
  }

  _fill(id, color) {
    const el = this._el(id);
    if (el) el.style.fill = color;
  }

  _spin(id, on) {
    const el = this._el(id);
    if (el) el.classList.toggle("spin", !!on);
  }

  _fmt(value, decimals, unit) {
    return Number.isFinite(value) ? `${value.toFixed(decimals)}${unit}` : "—";
  }

  _temp(key, id, decimals = 1, suffix = " °C") {
    const t = this._num(key);
    this._text(id, this._fmt(t, decimals, suffix), Number.isFinite(t) ? tcol(t) : undefined);
    return t;
  }

  // Electric power in kW, whatever the entity's unit (W, kW, MW). Without a unit, values above 50 are taken as W.
  _kw(key) {
    const st = this._state(key);
    const v = st ? parseFloat(st.state) : NaN;
    const unit = st && st.attributes.unit_of_measurement;
    if (unit === "kW") return v;
    if (unit === "MW") return v * 1000;
    return unit === "W" || v > 50 ? v / 1000 : v;
  }

  // A pump runs if its binary sensor says so; without one, if its speed is above 0.
  _pumpOn(binKey, speedKey) {
    const on = this._on(binKey);
    if (on !== undefined) return on;
    const speed = this._num(speedKey);
    return Number.isFinite(speed) ? speed > 0 : undefined;
  }

  _update() {
    if (!this._svg || !this._hass) return;
    // HA calls `set hass` on every state change anywhere in the system; redraw only when one of ours changed.
    // State objects are replaced on change, so comparing references is enough.
    const dark = !!(this._hass.themes && this._hass.themes.darkMode);
    const states = [dark, ...Object.values(this._ents).map((id) => this._hass.states[id])];
    if (this._lastStates && states.length === this._lastStates.length &&
        states.every((st, i) => st === this._lastStates[i])) return;
    this._lastStates = states;
    if (!this._hitsDone) requestAnimationFrame(() => this._addHitAreas());

    // outdoor
    const outdoor = this._temp("outdoor", "val-outdoor");
    // heat stop: highlighted while the outdoor temperature is at or above it (the pump does not heat then)
    const heatstop = this._num("heatstop");
    const hsEl = this._el("val-heatstop");
    if (hsEl) hsEl.style.display = this._ents.heatstop ? "" : "none";
    const stopped = Number.isFinite(outdoor) && Number.isFinite(heatstop) && outdoor >= heatstop;
    this._text("val-heatstop-temp", this._fmt(heatstop, 0, " °C"));
    if (hsEl) {
      hsEl.style.fill = stopped ? "#e37400" : "";
      hsEl.style.fontWeight = stopped ? "bold" : "";
    }

    // ground loop
    const brineOn = this._pumpOn("brine_pump", "brine_pump_speed");
    const bi = this._temp("brine_in", "val-brine-in");
    const bo = this._temp("brine_out", "val-brine-out");
    const biCol = brineOn === false ? OFF : tcol(bi);
    const boCol = brineOn === false ? OFF : tcol(bo);
    for (const id of ["pipe-brine-in", "pipe-borehole-up", "coil-evaporator"]) this._stroke(id, biCol);
    for (const id of ["pipe-brine-out", "pipe-borehole-down"]) this._stroke(id, boCol);
    this._fill("evaporator", tcol(bi));
    this._text("val-brine-pwm", this._fmt(this._num("brine_pump_speed"), 0, " %"));
    this._fill("st-brine-pump", brineOn ? "#1a73e8" : "#9aa0a6");
    this._spin("st-brine-pump", brineOn);

    // heat pump
    const comp = this._on("compressor");
    const hotGas = this._num("hot_gas");
    const t1 = this._num("supply");
    const t2 = this._num("return");
    this._fill("st-compressor-disc", comp ? "#7cb342" : "#bdc1c6");
    this._spin("compressor-fan", comp);
    this._text("st-compressor", this._t(comp ? "compressor_on" : "compressor_off"),
      comp ? "#137333" : "var(--secondary-text-color, #5f6368)");
    this._fill("st-compressor-bg", comp ? "#e6f4ea" : CHIP_OFF);
    this._stroke("ref-suction", comp ? tcol(bo - 4) : OFF);
    this._stroke("ref-discharge", comp ? tcol(hotGas) : OFF);
    this._stroke("ref-liquid", comp ? tcol(t2) : OFF);
    this._stroke("ref-expanded", comp ? tcol(bo - 8) : OFF);
    this._text("val-hot-gas", this._fmt(hotGas, 0, " °C"), Number.isFinite(hotGas) ? tcol(hotGas) : undefined);
    this._text("val-current", this._fmt(this._num("current"), 1, " A"));
    // aux heaters: total power of the stages that are on
    const kw = (this._on("aux_3kw") ? 3 : 0) + (this._on("aux_6kw") ? 6 : 0);
    const auxKnown = this._state("aux_3kw") || this._state("aux_6kw");
    this._text("val-aux", auxKnown ? `${kw} kW` : "—", kw ? "#c5221f" : "var(--secondary-text-color, #80868b)");
    this._stroke("st-heater-coil", kw ? "#ea4335" : "#9aa0a6");
    const integral = this._num("integral");
    this._text("val-integral", this._fmt(integral, 0, " °C·min"),
      Number.isFinite(integral) && integral < 0 ? "#c5221f" : undefined);
    this._temp("supply_target", "val-target");
    this._text("val-target-now", Number.isFinite(t1) ? ` (T1 ${this._fmt(t1, 1, " °C")})` : "");
    // The current and power rows are hidden without their entity; the power row moves up into the current's place
    // and the panel gets shorter.
    const hasCurrent = !!this._ents.current;
    const hasPower = !!this._ents.power;
    const rowCurrent = this._el("row-current");
    const rowPower = this._el("row-power");
    const panel = this._el("target-panel");
    const step = panel ? Number(panel.dataset.step) : 0;
    if (rowCurrent) rowCurrent.style.display = hasCurrent ? "" : "none";
    if (rowPower) {
      rowPower.style.display = hasPower ? "" : "none";
      rowPower.setAttribute("transform", hasCurrent ? "" : `translate(0,${-step})`);
    }
    if (panel) {
      if (!panel.dataset.hFull) panel.dataset.hFull = panel.getAttribute("height");
      panel.setAttribute("height", Number(panel.dataset.hFull) - step * (!hasCurrent + !hasPower));
    }
    // power: bar on a 0..power_max kW scale (the compressor's range); above it the aux heaters run: full and red.
    const power = this._kw("power");
    const powerMax = Number(this._config.power_max) || 3;
    const over = power > powerMax;
    const track = this._el("power-track");
    const bar = this._el("power-bar");
    if (track && bar) {
      const f = Number.isFinite(power) ? Math.min(Math.max(power / powerMax, 0), 1) : 0;
      bar.setAttribute("width", (Number(track.getAttribute("width")) * f).toFixed(1));
      bar.style.fill = over ? "#ea4335" : "#1a73e8";
    }
    this._text("val-power", this._fmt(power, 2, " kW"), over ? "#c5221f" : "");
    // operating mode: icon and text of the current mode; a click opens the entity (where it can be changed)
    const modeEl = this._el("mode");
    if (modeEl) modeEl.style.display = this._ents.mode ? "" : "none";
    const modeSt = this._state("mode");
    const modeLive = modeSt && modeSt.state !== "unavailable" && modeSt.state !== "unknown";
    const mode = modeLive ? modeOf(modeSt.state) : "other";
    for (const k of Object.keys(MODE_STYLE)) {
      const ic = this._el(`ic-mode-${k}`);
      if (ic) ic.style.display = k === mode ? "inline" : "none";
    }
    this._fill("ic-mode", MODE_STYLE[mode][0]);
    this._fill("ic-mode-bg", MODE_STYLE[mode][1]);
    this._text("val-mode", !modeLive ? "—" : mode === "other" ? modeSt.state : this._t(`mode_${mode}`));

    // heating / DHW side
    const dhw = this._on("hotwater_production") === true;
    const supplyOn = this._pumpOn("supply_pump", "supply_pump_speed");
    this._temp("supply", "val-t1");
    this._temp("return", "val-t2");
    const hot = supplyOn === false ? OFF : tcol(t1);
    const ret = supplyOn === false ? OFF : tcol(t2);
    this._stroke("pipe-supply", hot);
    this._stroke("pipe-return", ret);
    this._stroke("coil-condenser", tcol(t1), supplyOn !== false && Number.isFinite(t1));
    this._fill("condenser", tcol(t1));
    this._stroke("pipe-co-supply", dhw ? OFF : hot);
    this._stroke("pipe-co-return", dhw ? OFF : ret);
    this._stroke("pipe-cwu-supply", dhw ? hot : OFF);
    this._stroke("pipe-cwu-return", dhw ? ret : OFF);
    this._stroke("pipe-cwu-coil", dhw ? hot : OFF);
    const gIn = this._el("grad-floor-in");
    const gOut = this._el("grad-floor-out");
    if (gIn) gIn.setAttribute("stop-color", dhw ? OFF : hot);
    if (gOut) gOut.setAttribute("stop-color", dhw ? OFF : ret);
    this._flow("pipe-floor", !dhw && hot !== OFF);
    this._fill("st-valve-co", dhw ? "#ffffff" : hot);
    this._fill("st-valve-cwu", dhw ? hot : "#ffffff");
    // the arrow points where the water goes in the drawing: CO right / CWU down, or CO up / CWU right in portrait
    const arrow = this._layout === "portrait" ? (dhw ? "→" : "↑") : (dhw ? "↓" : "→");
    this._text("st-valve", `${arrow} ${this._t(dhw ? "hot_water" : "heating")}`, dhw ? "#1a73e8" : "#c5221f");
    this._fill("st-valve-bg", dhw ? "#e8f0fe" : "#fce8e6");
    this._text("val-supply-pwm", this._fmt(this._num("supply_pump_speed"), 0, " %"));
    this._fill("st-supply-pump", supplyOn ? "#1a73e8" : "#9aa0a6");
    this._spin("st-supply-pump", supplyOn);
    const t3 = this._num("hotwater");
    this._text("val-t3", this._fmt(t3, 0, " °C"), Number.isFinite(t3) ? tcol(t3) : undefined);
    this._fill("fill-tank", tcol(t3));

    // room sensor
    // the display contrasts with the theme: dark on a light one, light on a dark one
    const lcdText = dark ? "#174ea6" : "#8ab4f8";
    this._fill("lcd", dark ? "#e8eaed" : "#202124");
    this._fill("ic-room", lcdText);
    this._text("val-room", this._fmt(this._num("room_temperature"), 1, "°"), lcdText);
    // While a +/- change is waiting to be sent, keep showing it instead of the old state.
    const sp = Number.isFinite(this._pendingSetpoint) ? this._pendingSetpoint : this._num("setpoint");
    this._text("val-sp-sensor", this._fmt(sp, 1, "°"));
    this._text("val-sp-active", this._fmt(this._num("indoor_target"), 1, " °C"));
    const factor = this._num("room_factor");
    this._text("val-room-factor", this._fmt(factor, 0, ""));
    // room factor 0 switches the room sensor off: the pump regulates to its own setpoint (r32), no alarm
    const ignored = factor === 0;
    // transmission to the pump: off = no frames, the display dims and the 303/304 line fades
    const txEl = this._el("ic-transmit");
    if (txEl) txEl.style.display = this._ents.transmit ? "" : "none";
    const txOff = this._on("transmit") === false;
    this._fill("ic-transmit", txOff ? "#9aa0a6" : "#1a73e8");
    const txOn = this._el("ic-transmit-on");
    const txOffIc = this._el("ic-transmit-off");
    if (txOn) txOn.style.display = txOff ? "none" : "";
    if (txOffIc) txOffIc.style.display = txOff ? "inline" : "none";
    const alarm = this._on("alarm_indoor_sensor");
    // the room sensor values are not used: dim them; the setpoint buttons still work
    const unused = txOff || ignored || alarm === true;
    for (const id of ["lcd", "ic-room", "val-room", "ic-setpoint", "val-sp-sensor", "btn-sp-down", "btn-sp-up"]) {
      const el = this._el(id);
      if (el) el.style.opacity = unused ? "0.35" : "";
    }
    const sig = this._el("sig-room");
    if (sig) sig.style.opacity = txOff ? "0.35" : "";
    // the target in use: r32 while the sensor has an alarm or is switched off
    const fbLabel = this._svg.querySelector('[data-i18n="fallback_target"]');
    if (fbLabel) fbLabel.style.fontWeight = unused ? "bold" : "";
    const fb = this._num("fallback_setpoint");
    this._text("val-sp-fallback", this._fmt(fb, 1, " °C"), unused && Number.isFinite(fb) ? "#1a73e8" : "");
    this._fill("st-room-alarm", alarm ? "#fce8e6" : ignored ? "#fef7e0" : "#e6f4ea");
    this._text("st-room-alarm-text", this._t(alarm ? "sensor_alarm" : ignored ? "sensor_ignored" : "sensor_ok"),
      alarm ? "#c5221f" : ignored ? "#b06000" : "#137333");

    // alarms: the banner above the drawing appears while any alarm entity is on and lists them all;
    // a click opens the first active one (more-info). No alarm entities configured -> nothing shows.
    const banner = this._root.getElementById("alarm-banner");
    const on = ALARM_KEYS.filter((k) => this._on(k) === true);
    // the general alarm adds nothing while a specific one is listed; on its own it shows as a bare "Alarm"
    const activeAlarms = on.some((k) => k !== "alarm") ? on.filter((k) => k !== "alarm") : on;
    banner.classList.toggle("show", activeAlarms.length > 0);
    banner.classList.toggle("dark", dark);
    banner.classList.toggle("pulse", this._config.animation !== false);
    if (activeAlarms.length) {
      this._alarmKey = activeAlarms[0];
      this._root.getElementById("alarm-text").textContent =
        `${this._t("alarm")}: ${activeAlarms.map((k) => this._t(k)).join(" · ")}`;
    }
  }

  _stepSetpoint(dir) {
    const st = this._state("setpoint");
    if (!st) return;
    const step = Number(st.attributes.step) || 0.5;
    const min = Number.isFinite(Number(st.attributes.min)) ? Number(st.attributes.min) : -Infinity;
    const max = Number.isFinite(Number(st.attributes.max)) ? Number(st.attributes.max) : Infinity;
    // Count from the last value shown, so quick repeated clicks add up before HA reports back.
    const current = Number.isFinite(this._pendingSetpoint) ? this._pendingSetpoint : parseFloat(st.state);
    if (!Number.isFinite(current)) return;
    const value = Math.min(max, Math.max(min, Math.round((current + dir * step) / step) * step));
    this._pendingSetpoint = value;
    this._text("val-sp-sensor", this._fmt(value, 1, "°"));
    clearTimeout(this._setpointTimer);
    this._setpointTimer = setTimeout(() => {
      this._hass.callService("number", "set_value", { entity_id: st.entity_id, value });
      this._pendingSetpoint = undefined;
    }, 600);
  }

  // The heater icon stands for both stages: open the one that is running (3 kW when both or neither run).
  _auxKey(fallback) {
    if (this._ents.aux_6kw && this._on("aux_6kw") && !this._on("aux_3kw")) return "aux_6kw";
    return fallback;
  }

  _moreInfo(key) {
    const entityId = this._ents[key];
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
}

class ThermiaHeatpumpCardEditor extends HTMLElement {
  // Exposed for tests.
  static schema(lang, deviceEntities, entities) {
    return editorSchema(lang, deviceEntities, entities);
  }

  setConfig(config) {
    this._config = { ...config, entities: { ...(config.entities || {}) } };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  async _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      if (this._loading) return;
      this._loading = true;
      await loadHaForm();
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => this._changed(ev.detail.value));
      this.appendChild(this._form);
    }
    this._fillMissing();
    const lang = langOf(this._hass);
    this._form.hass = this._hass;
    this._form.computeLabel = (schema) => EDITOR_LABELS[lang][schema.name] || schema.name;
    this._form.data = { ...this._config, animation: this._config.animation !== false };
    this._form.schema = editorSchema(lang, deviceEntityIds(this._hass, this._config.device), this._config.entities);
  }

  // Entities the device has but the config does not (e.g. keys added in a newer card version, or firmware
  // entities added later): fill them in once per device, so they show up in the editor and get saved.
  // The card uses them anyway at runtime (`device:` fills in every missing entity).
  _fillMissing() {
    const device = this._config.device;
    if (!device || this._filledFor === device || !this._hass.entities) return;
    this._filledFor = device;
    const detected = detectEntities(this._hass, device);
    // a key set to "" was cleared on purpose: it stays off
    const missing = Object.fromEntries(Object.entries(detected).filter(([k]) => !(k in this._config.entities)));
    if (!Object.keys(missing).length) return;
    this._config = { ...this._config, entities: { ...this._config.entities, ...missing } };
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true,
      composed: true }));
  }

  _changed(value) {
    const prev = this._config;
    // With a device, a cleared entity is kept as "" so that detection does not fill it in again (it stays hidden);
    // without one, it is simply dropped.
    // (ha-form may send a cleared picker as "" / undefined or drop the key, so the previous keys count too.)
    const picked = value.entities || {};
    const keys = new Set([...Object.keys(prev.entities || {}), ...Object.keys(picked)]);
    const cfg = { ...value, entities: Object.fromEntries([...keys]
      .filter((k) => picked[k] || (value.device && k in (prev.entities || {})))
      .map((k) => [k, picked[k] || ""])) };
    // A newly picked device: fill the entities from it, keep the user's picks that belong to the same device
    // (and the ones that usually come from elsewhere, like the power meter).
    if (cfg.device && cfg.device !== prev.device) {
      const own = new Set(deviceEntityIds(this._hass, cfg.device));
      const kept = Object.fromEntries(Object.entries(cfg.entities)
        .filter(([k, v]) => own.has(v) || EXTERNAL_KEYS.includes(k)));
      this._filledFor = cfg.device;
      cfg.entities = { ...detectEntities(this._hass, cfg.device), ...kept };
    }
    for (const k of ["device", "title", "language", "power_max"]) if (!cfg[k]) delete cfg[k];
    if (!cfg.layout || cfg.layout === "auto") delete cfg.layout;
    if (cfg.animation !== false) delete cfg.animation;   // on by default
    this._config = cfg;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
    this._render();
  }
}

customElements.define("thermia-heatpump-card", ThermiaHeatpumpCard);
customElements.define("thermia-heatpump-card-editor", ThermiaHeatpumpCardEditor);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "thermia-heatpump-card",
  name: "Thermia heat pump",
  description: "Heat pump schematic with live temperatures (esphome-thermia / esphome-thermia-room).",
  preview: false,
});
console.info(`%c THERMIA-HEATPUMP-CARD %c ${CARD_VERSION} `, "background:#1a73e8;color:#fff", "");
