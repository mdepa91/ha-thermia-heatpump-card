/*
 * Thermia heat pump card for Home Assistant.
 * Draws the heat pump (ground loop, refrigerant circuit, heating/DHW side, room sensor) and colours pipes by
 * temperature. Source: src/card.js + generated SVGs, built into dist/ by build.py.
 */

const CARD_VERSION = "0.7.0";
const SVG_BUFFER = `<svg xmlns="http://www.w3.org/2000/svg" width="990" height="562" viewBox="0 0 990 562" font-family="Helvetica, Arial, sans-serif" font-size="13">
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
<rect class="bg" width="990" height="562" fill="#f1f3f4"/>
<defs><linearGradient id="hpbg"><stop offset="0" stop-color="#e3f0fd"/><stop offset=".45" stop-color="#ffffff"/><stop offset=".6" stop-color="#ffffff"/><stop offset="1" stop-color="#fdebdc"/></linearGradient></defs>
<rect x="185" y="110" width="470" height="358" rx="12" fill="url(#hpbg)" stroke="#5f6368" stroke-width="2"/>
<g transform="translate(192,300) scale(3.1666666666666665)" style="color:#1a73e8" color="#1a73e8" opacity="0.13"><g transform="rotate(0 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(60 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(120 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(180 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(240 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(300 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></g>
<g transform="translate(588,298) scale(3.1666666666666665)" style="color:#e8710a" color="#e8710a" opacity="0.12"><path d="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2Z" fill="currentColor"/></g>
<g id="outdoor">
<circle cx="40" cy="38" r="14" fill="#fbbc04"/>
<path d="M30,62 a12,12 0 0 1 7,-21 a16,16 0 0 1 29,4 a10,10 0 0 1 2,20 h-34 a9,9 0 0 1 -4,-3 z" fill="#ffffff" stroke="#9aa0a6" stroke-width="1.5"/>
<text x="84" y="34" class="lbl" data-i18n="outdoor">Zewnętrzna</text>
<text id="val-outdoor" x="84" y="56" font-size="20" font-weight="bold" style="fill:#1f74e6">-3 °C</text>
</g>
<text id="val-heatstop" x="84" y="76" class="lbl" font-size="11"><tspan data-i18n="heatstop">stop CO</tspan> ≥ <tspan id="val-heatstop-temp">17 °C</tspan></text>
<path class="sig" d="M160,48 H320 V110"/>
<rect x="10" y="420" width="165" height="134" rx="6" fill="url(#soil)"/>
<rect x="10" y="414" width="165" height="8" fill="#34a853"/>
<text x="82" y="448" class="title" style="fill:#ffffff" data-i18n="ground">Dolne źródło</text>
<path id="pipe-borehole-up" class="pipe" stroke="#0f9edb" d="M70,530 Q52,550 35,530 V420"/><path id="flow-pipe-borehole-up" class="flow liquid run" d="M70,530 Q52,550 35,530 V420"/>
<path id="pipe-borehole-down" class="pipe" stroke="#1a81e3" d="M70,420 V530"/><path id="flow-pipe-borehole-down" class="flow liquid run" d="M70,420 V530"/>
<path id="pipe-brine-in" class="pipe" stroke="#0f9edb" d="M35,420 V200 H255"/><path id="flow-pipe-brine-in" class="flow liquid run" d="M35,420 V200 H255"/>
<path id="pipe-brine-out" class="pipe" stroke="#1a81e3" d="M255,280 H70 V420"/><path id="flow-pipe-brine-out" class="flow liquid run" d="M255,280 H70 V420"/>
<path data-circuit="brine-in" d="M-5,-5 L5,0 L-5,5" transform="translate(35,500) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-out" d="M-5,-5 L5,0 L-5,5" transform="translate(70,500) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-in" d="M-5,-5 L5,0 L-5,5" transform="translate(35,320) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-in" d="M-5,-5 L5,0 L-5,5" transform="translate(120,200) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-out" d="M-5,-5 L5,0 L-5,5" transform="translate(130,280) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-out" d="M-5,-5 L5,0 L-5,5" transform="translate(70,370) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<g id="brine-pump" transform="translate(217,200)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-brine-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text x="217" y="160" text-anchor="middle" class="lbl" data-i18n="brine_pump">Pompa DŹ</text>
<text id="val-brine-pwm" x="217" y="176" text-anchor="middle" class="val">65 %</text>
<text x="88" y="228" class="lbl" data-i18n="brine_in">DŹ wejście</text>
<text id="val-brine-in" x="88" y="244" class="val" style="fill:#006a99">2.1 °C</text>
<text x="88" y="308" class="lbl" data-i18n="brine_out">DŹ wyjście</text>
<text id="val-brine-out" x="88" y="324" class="val" style="fill:#075fa9">-1.4 °C</text>
<g transform="translate(-70,0)">
<path id="ref-suction" class="ref" stroke="#2563eb" d="M350,170 V150 H426"/><path id="core-ref-suction" class="core" d="M350,170 V150 H426"/><path id="flow-ref-suction" class="flow gas run" d="M350,170 V150 H426" style="stroke:#2563eb"/>
<path id="ref-discharge" class="ref" stroke="#dc2626" d="M474,150 H550 V170"/><path id="core-ref-discharge" class="core" d="M474,150 H550 V170"/><path id="flow-ref-discharge" class="flow gas run" d="M474,150 H550 V170" style="stroke:#dc2626"/>
<path id="ref-liquid" class="ref" stroke="#d6b511" d="M550,310 V350 H466"/><path id="core-ref-liquid" class="core" d="M550,310 V350 H466"/><path id="flow-ref-liquid" class="flow gas run" d="M550,310 V350 H466" style="stroke:#d6b511"/>
<path id="ref-expanded" class="ref" stroke="#2563eb" d="M434,350 H350 V310"/><path id="core-ref-expanded" class="core" d="M434,350 H350 V310"/><path id="flow-ref-expanded" class="flow gas run" d="M434,350 H350 V310" style="stroke:#2563eb"/>
<path data-ref="ref-suction" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(390,150) rotate(0)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-discharge" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(512,150) rotate(0)" fill="#dc2626" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-liquid" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(550,330) rotate(90)" fill="#d6b511" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-liquid" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(502,350) rotate(180)" fill="#d6b511" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-expanded" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(390,350) rotate(180)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-expanded" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(350,330) rotate(-90)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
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
<circle id="ic-mode-bg" cx="450" cy="232" r="18" fill="#e8f0fe"/>
<g id="ic-mode" transform="translate(439.2,221.2) scale(0.9)" fill="#1a73e8">
<path id="ic-mode-off" d="M13,3H11V13H13V3M17.83,5.17L16.41,6.59C18.05,7.91 19,9.9 19,12A7,7 0 0,1 12,19C8.14,19 5,15.88 5,12C5,9.91 5.95,7.91 7.58,6.58L6.17,5.17C2.38,8.39 1.92,14.07 5.14,17.86C8.36,21.64 14.04,22.1 17.83,18.88C19.85,17.17 21,14.65 21,12C21,9.37 19.84,6.87 17.83,5.17Z" display="none"/>
<path id="ic-mode-auto" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z"/>
<path id="ic-mode-heatpump" d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M12.75 7.08C13.57 7.2 14.32 7.5 14.95 8L12.75 10.19V7.08M11.25 7.08V10.19L9.05 8C9.68 7.5 10.43 7.2 11.25 7.08M8 9.05L10.19 11.25H7.08C7.2 10.43 7.5 9.68 8 9.05M7.08 12.75H10.19L8 14.95C7.5 14.32 7.2 13.57 7.08 12.75M11.25 16.92C10.43 16.8 9.68 16.5 9.05 16L11.25 13.81V16.92M12 13C11.45 13 11 12.55 11 12S11.45 11 12 11 13 11.45 13 12 12.55 13 12 13M12.75 16.92V13.81L14.95 16C14.32 16.5 13.57 16.8 12.75 16.92M16 14.95L13.81 12.75H16.92C16.8 13.57 16.5 14.32 16 14.95M13.81 11.25L16 9.05C16.5 9.69 16.8 10.44 16.92 11.25H13.81Z" display="none"/>
<path id="ic-mode-heater" d="M19 17C20.21 17 22 16.2 22 14S20.21 11 19 11H17V9H19C21.2 9 22 7.21 22 6C22 3.8 20.21 3 19 3H17V2H16V3H8V2H7V3H2V5H7V7H5C3.79 7 2 7.8 2 10S3.79 13 5 13H7V15H5C3.79 15 2 15.8 2 18S3.79 21 5 21H7V22H8V21H16V22H17V21H22V19H17V17H19M19 13C19.45 13 20 13.19 20 14S19.45 15 19 15H17V13H19M16 11H8V9H16V11M19 5C19.45 5 20 5.2 20 6C20 6.45 19.81 7 19 7H17V5H19M8 5H16V7H8V5M5 11C4.55 11 4 10.81 4 10S4.55 9 5 9H7V11H5M8 13H16V15H8V13M5 19C4.55 19 4 18.81 4 18S4.55 17 5 17H7V19H5M16 19H8V17H16V19Z" display="none"/>
<path id="ic-mode-hotwater" d="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z" display="none"/>
<path id="ic-mode-other" d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" display="none"/>
</g>
<text x="450" y="268" text-anchor="middle" class="lbl" font-size="11" data-i18n="mode">Tryb pracy</text>
<text id="val-mode" x="450" y="285" text-anchor="middle" class="val" font-size="13">Auto</text>
</g>
<g id="activity" transform="translate(450,300)"><rect id="activity-bg" x="-60" width="120" height="24" rx="12" fill="#fff0dc"/>
<circle id="activity-dot" cx="-48" cy="12" r="3" fill="#994500"/>
<text id="activity-text" class="val" x="5" y="16" text-anchor="middle" style="font-size:12px">Grzanie CO</text>
</g>
</g>
<path id="pipe-supply" class="pipe" stroke="#ef9f0c" d="M505,200 H612"/><path id="flow-pipe-supply" class="flow liquid run" d="M505,200 H612"/>
<path id="pipe-co-supply" class="pipe" stroke="#ef9f0c" d="M638,200 H700"/><path id="flow-pipe-co-supply" class="flow liquid run" d="M638,200 H700"/>
<path id="pipe-co-return" class="pipe" stroke="#d6b511" d="M765,206 H797 V470 H733"/><path id="flow-pipe-co-return" class="flow liquid run" d="M765,206 H797 V470 H733"/>
<path id="pipe-sys-supply" class="pipe" stroke="#ef9f0c" d="M765,146 H880"/><path id="flow-pipe-sys-supply" class="flow liquid run" d="M765,146 H880"/>
<path id="pipe-sys-return" class="pipe" stroke="#d6b511" d="M880,240 H848 V178 H765"/><path id="flow-pipe-sys-return" class="flow liquid run" d="M880,240 H848 V178 H765"/>
<path id="pipe-cwu-supply" class="pipe" stroke="#c4c7cc" d="M625,213 V240 H733 V275"/><path id="flow-pipe-cwu-supply" class="flow liquid" d="M625,213 V240 H733 V275"/>
<path id="pipe-cwu-return" class="pipe" stroke="#c4c7cc" d="M733,440 V470"/><path id="flow-pipe-cwu-return" class="flow liquid" d="M733,440 V470"/>
<path id="pipe-return" class="pipe" stroke="#d6b511" d="M733,470 H672 V280 H505"/><path id="flow-pipe-return" class="flow liquid run" d="M733,470 H672 V280 H505"/>
<path data-circuit="co-return" d="M-5,-5 L5,0 L-5,5" transform="translate(797,400) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="internal" d="M-5,-5 L5,0 L-5,5" transform="translate(702,470) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="internal" d="M-5,-5 L5,0 L-5,5" transform="translate(672,380) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="co" d="M-5,-5 L5,0 L-5,5" transform="translate(668,200) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="dhw" d="M-5,-5 L5,0 L-5,5" transform="translate(680,240) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="system" d="M-5,-5 L5,0 L-5,5" transform="translate(785,146) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="system-return" d="M-5,-5 L5,0 L-5,5" transform="translate(805,178) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<g id="supply-pump" transform="translate(555,280)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-supply-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text x="555" y="316" text-anchor="middle" class="lbl" data-i18n="supply_pump">Pompa obiegu</text>
<text id="val-supply-pwm" x="555" y="332" text-anchor="middle" class="val">40 %</text>
<g id="heater" transform="translate(-107,0)"><rect class="box" x="648" y="187" width="28" height="26" rx="5" fill="#ffffff" stroke="#5f6368" stroke-width="1.8"/><path id="st-heater-coil" d="M651,200 l3,-7 l3.5,14 l3.5,-14 l3.5,14 l3.5,-14 l3,7" fill="none" stroke="#9aa0a6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g>
<text id="val-aux" x="555" y="179" text-anchor="middle" class="tag" font-size="12" style="fill:#80868b">0 kW</text>
<text id="lbl-t1" x="517" y="236" class="lbl">T1</text><text id="val-t1" x="535" y="236" class="val" style="fill:#ef9f0c">38.2 °C</text>
<text id="lbl-t2" x="690" y="498" class="lbl">T2</text><text id="val-t2" x="708" y="498" class="val" style="fill:#d6b511">33.5 °C</text>
<g id="valve" transform="translate(625,200)"><path d="M-12,-10 L0,0 L-12,10 Z" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><path id="st-valve-co" d="M12,-10 L0,0 L12,10 Z" fill="#ef9f0c" stroke="#5f6368" stroke-width="2"/><path id="st-valve-cwu" d="M-10,12 L0,0 L10,12 Z" fill="#ffffff" stroke="#5f6368" stroke-width="2"/></g>
<rect id="st-valve-bg" x="588" y="156" width="60" height="20" rx="10" fill="#fce8e6"/>
<text id="st-valve" x="618" y="170" text-anchor="middle" class="tag" fill="#c5221f">→ CO</text>
<text x="618" y="148" text-anchor="middle" class="lbl" font-size="11" data-i18n="valve">zawór 3D</text>
<rect class="box" x="874" y="118" width="104" height="154" rx="8" fill="#ffffff" stroke="#dadce0"/>
<text x="926" y="110" text-anchor="middle" class="title" data-i18n="heating">CO</text>
<path id="pipe-floor" fill="none" stroke="url(#grad-floor)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M873,146 H963 a9.40,9.40 0 0 1 0,18.80 H893 a9.40,9.40 0 0 0 0,18.80 H963 a9.40,9.40 0 0 1 0,18.80 H893 a9.40,9.40 0 0 0 0,18.80 H963 a9.40,9.40 0 0 1 0,18.80 H893 H873"/><path id="flow-pipe-floor" class="flow liquid thin run" d="M873,146 H963 a9.40,9.40 0 0 1 0,18.80 H893 a9.40,9.40 0 0 0 0,18.80 H963 a9.40,9.40 0 0 1 0,18.80 H893 a9.40,9.40 0 0 0 0,18.80 H963 a9.40,9.40 0 0 1 0,18.80 H893 H873"/>
<defs><linearGradient id="buffer-gradient" x1="0" y1="0" x2="0" y2="1"><stop id="buffer-in" offset="0" stop-color="#ef9f0c"/><stop id="buffer-out" offset="1" stop-color="#d6b511"/></linearGradient></defs>
<g id="buffer"><rect class="box" x="697" y="122" width="72" height="102" rx="12" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<rect x="700" y="125" width="66" height="96" rx="9" fill="url(#buffer-gradient)" opacity=".3"/>
<text id="lbl-buffer" class="val" x="733.0" y="178.0" text-anchor="middle" style="font-size:13px" data-i18n="buffer">Bufor</text>
<text id="val-buffer" class="val" x="733.0" y="194.0" text-anchor="middle" style="font-size:14px"></text>
</g>
<g id="system">
<g id="system-pump" transform="translate(826,146)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-system-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text class="lbl" x="826" y="96" text-anchor="middle" style="font-size:12px" data-i18n="system_pump">Pompa systemu</text>
<text id="val-system" class="val" x="826" y="112" text-anchor="middle" style="font-size:14px">ON</text>
</g>
<rect class="box" id="target-panel" x="199" y="388" width="442" height="66" rx="10" fill="#ffffff" fill-opacity=".85" stroke="#dadce0"/>
<g id="metrics">
<path d="M286,399 v44" stroke="#dadce0"/>
<g transform="translate(206,409) scale(0.75)" style="color:#137333" color="#137333" opacity="1"><path d="M3,3 V21 H21 M6,16 L10,11 L14,14 L20,6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>
<g transform="translate(292,409) scale(0.75)" style="color:#e8710a" color="#e8710a" opacity="1"><path d="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z" fill="currentColor"/></g>
<text class="lbl" x="230" y="408" text-anchor="start" style="font-size:12px" data-i18n="integral">Integral</text>
<text id="val-integral" class="val" x="230" y="427" text-anchor="start" style="font-size:16px">-120</text>
<text class="lbl" x="230" y="442" text-anchor="start" style="font-size:11px">°C·min</text>
<text class="lbl" x="314" y="408" text-anchor="start" style="font-size:12px" data-i18n="supply">Zasilanie</text>
<text id="val-target-now" class="val" x="314" y="427" text-anchor="start" style="font-size:16px">38.2</text>
<text class="lbl" x="314" y="442" text-anchor="start" style="font-size:11px">°C (T1)</text>
<text class="lbl" x="389" y="408" text-anchor="start" style="font-size:12px" data-i18n="target">Zadana CO</text>
<text id="val-target" class="val" x="389" y="427" text-anchor="start" style="font-size:16px">39.0</text>
<text class="lbl" x="389" y="442" text-anchor="start" style="font-size:11px">°C</text>
<text id="comparison" class="val" x="370" y="427" text-anchor="start" style="font-size:18px;fill:#c65900">»</text>
</g><g id="row-current"><path d="M460,399 v44" stroke="#dadce0"/>
<g transform="translate(466,409) scale(0.75)" style="color:#1a73e8" color="#1a73e8" opacity="1"><path d="M2,12 C5,2 9,2 12,12 S19,22 22,12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></g>
<text class="lbl" x="489" y="408" text-anchor="start" style="font-size:12px" data-i18n="current">Prąd</text>
<text id="val-current" class="val" x="489" y="427" text-anchor="start" style="font-size:16px">6.2</text>
<text class="lbl" x="489" y="442" text-anchor="start" style="font-size:11px">A</text>
</g><g id="row-power"><path d="M533,399 v44" stroke="#dadce0"/>
<g transform="translate(538,409) scale(0.75)" style="color:#1a73e8" color="#1a73e8" opacity="1"><path d="M7,2V13H10V22L17,10H13L17,2H7Z" fill="currentColor"/></g>
<text id="lbl-power" class="lbl" x="562" y="408" text-anchor="start" style="font-size:12px" data-i18n="power">Pobór mocy</text>
<text id="val-power" class="val" x="562" y="427" text-anchor="start" style="font-size:15px">1.85 kW</text>
<rect id="power-track" x="562" y="435" width="70" height="6" rx="3" fill="#dadce0"/>
<rect id="power-bar" x="562" y="435" width="43.2" height="6" rx="3" fill="#1a73e8"/>
</g>
<g id="tank">
<rect class="box" x="688" y="270" width="90" height="175" rx="32" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<rect id="fill-tank" x="691" y="273" width="84" height="169" rx="29" fill="#f05c1b" opacity="0.18"/>
<g id="pipe-cwu-coil" fill="none" stroke="#c4c7cc" stroke-width="3.5" stroke-linecap="round"><path d="M753,311.5 A20,6 0 0 0 713,317.0 M753,322.5 A20,6 0 0 0 713,328.0 M753,333.5 A20,6 0 0 0 713,339.0 M753,344.5 A20,6 0 0 0 713,350.0 M753,355.5 A20,6 0 0 0 713,361.0 M753,366.5 A20,6 0 0 0 713,372.0 " stroke-opacity="0.45"/><path d="M733,269 V298 L713,306 M713,306 A20,6 0 0 0 753,311.5 M713,317 A20,6 0 0 0 753,322.5 M713,328 A20,6 0 0 0 753,333.5 M713,339 A20,6 0 0 0 753,344.5 M713,350 A20,6 0 0 0 753,355.5 M713,361 A20,6 0 0 0 753,366.5 M713,372 L733,380 V446"/></g>
<text x="710" y="296" text-anchor="middle" class="title" font-size="12" data-i18n="hot_water">CWU</text>
<text id="lbl-t3" x="710" y="400" text-anchor="middle" class="lbl">T3</text>
<text id="val-t3" x="710" y="418" text-anchor="middle" class="val" style="fill:#a5390b">48 °C</text>
</g>
<g id="room" transform="translate(-197,50)">
<rect class="box" x="1015" y="250" width="160" height="250" rx="16" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<rect id="lcd" x="1043" y="268" width="109" height="52" rx="7" fill="#202124"/>
<g id="ic-room" transform="translate(1048,283) scale(0.92)" fill="#8ab4f8" opacity="0.85"><title data-i18n="room_temp">Temperatura w pokoju</title><path d="M19 8C20.11 8 21 8.9 21 10V16.76C21.61 17.31 22 18.11 22 19C22 20.66 20.66 22 19 22C17.34 22 16 20.66 16 19C16 18.11 16.39 17.31 17 16.76V10C17 8.9 17.9 8 19 8M19 9C18.45 9 18 9.45 18 10V11H20V10C20 9.45 19.55 9 19 9M12 5.69L7 10.19V18H14.1L14 19L14.1 20H5V12H2L12 3L16.4 6.96C15.89 7.4 15.5 7.97 15.25 8.61L12 5.69Z"/></g>
<text id="val-room" x="1106" y="304" text-anchor="middle" font-size="24" font-weight="bold" style="fill:#8ab4f8">21.3°</text>
<g id="ic-setpoint" transform="translate(1086.65,366) scale(0.8625)" fill="#1a73e8"><title data-i18n="setpoint_hint">Temperatura zadana</title><path d="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z"/></g>
<g id="btn-sp-down" transform="translate(1052,356)"><circle r="19" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/><path d="M-6,0 H6" stroke="#1a73e8" stroke-width="2.5" stroke-linecap="round"/></g>
<text id="val-sp-sensor" x="1100" y="362" text-anchor="middle" class="val" font-size="17">21.5°</text>
<g id="btn-sp-up" transform="translate(1142,356)"><circle r="19" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/><path d="M-6,0 H6 M0,-6 V6" stroke="#1a73e8" stroke-width="2.5" stroke-linecap="round"/></g>
<g><style>#val-sp-active,#val-sp-fallback,#val-room-factor{font-size:12px;font-weight:normal}</style>
<text x="1027" y="404" class="lbl" font-size="11" data-i18n="active_target">Aktywna (r03)</text><text id="val-sp-active" x="1165" y="404" text-anchor="end" class="val" font-size="12">21.5 °C</text>
<text x="1027" y="426" class="lbl" font-size="11" data-i18n="fallback_target">Awaryjna (r32)</text><text id="val-sp-fallback" x="1165" y="426" text-anchor="end" class="val" font-size="12">20.0 °C</text>
<text x="1027" y="448" class="lbl" font-size="11" data-i18n="room_factor">Waga temp. pok.</text><text id="val-room-factor" x="1165" y="448" text-anchor="end" class="val" font-size="12">3</text>
</g>
<g id="ic-transmit" transform="translate(1021,466) scale(0.833)" fill="#1a73e8"><title data-i18n="transmit_hint">Nadawanie do pompy (303/304)</title><rect width="24" height="24" fill="transparent"/><path id="ic-transmit-on" d="M4.93,4.93C3.12,6.74 2,9.24 2,12C2,14.76 3.12,17.26 4.93,19.07L6.34,17.66C4.89,16.22 4,14.22 4,12C4,9.79 4.89,7.78 6.34,6.34L4.93,4.93M19.07,4.93L17.66,6.34C19.11,7.78 20,9.79 20,12C20,14.22 19.11,16.22 17.66,17.66L19.07,19.07C20.88,17.26 22,14.76 22,12C22,9.24 20.88,6.74 19.07,4.93M7.76,7.76C6.67,8.85 6,10.35 6,12C6,13.65 6.67,15.15 7.76,16.24L9.17,14.83C8.45,14.11 8,13.11 8,12C8,10.89 8.45,9.89 9.17,9.17L7.76,7.76M16.24,7.76L14.83,9.17C15.55,9.89 16,10.89 16,12C16,13.11 15.55,14.11 14.83,14.83L16.24,16.24C17.33,15.15 18,13.65 18,12C18,10.35 17.33,8.85 16.24,7.76M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10Z"/><path id="ic-transmit-off" d="M20.84 22.73L12.1 14C12.06 14 12.03 14 12 14C10.9 14 10 13.11 10 12C10 11.97 10 11.94 10 11.9L8.4 10.29C8.15 10.81 8 11.38 8 12C8 13.11 8.45 14.11 9.17 14.83L7.76 16.24C6.67 15.15 6 13.65 6 12C6 10.83 6.34 9.74 6.93 8.82L5.5 7.37C4.55 8.67 4 10.27 4 12C4 14.22 4.89 16.22 6.34 17.66L4.93 19.07C3.12 17.26 2 14.76 2 12C2 9.72 2.77 7.63 4.06 5.95L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M15.93 12.73L17.53 14.33C17.83 13.61 18 12.83 18 12C18 10.35 17.33 8.85 16.24 7.76L14.83 9.17C15.55 9.89 16 10.89 16 12C16 12.25 15.97 12.5 15.93 12.73M19.03 15.83L20.5 17.28C21.44 15.75 22 13.94 22 12C22 9.24 20.88 6.74 19.07 4.93L17.66 6.34C19.11 7.78 20 9.79 20 12C20 13.39 19.65 14.7 19.03 15.83Z" display="none"/></g>
<rect id="st-room-alarm" x="1045" y="466" width="104" height="20" rx="10" fill="#e6f4ea"/>
<text id="st-room-alarm-text" x="1097" y="480" text-anchor="middle" class="tag" fill="#137333">czujnik OK</text>
</g>
<path id="sig-room" class="sig" d="M978,420 H984 V76 H510 V110"/>
<text x="722" y="70" class="lbl" font-size="10">303/304</text>
<text x="264" y="506" class="lbl" font-size="11" data-i18n="legend">Temperatura (°C)</text>
<rect x="264" y="514" width="3" height="6" fill="#2563eb"/>
<rect x="267" y="514" width="3" height="6" fill="#226be9"/>
<rect x="270" y="514" width="3" height="6" fill="#1f74e6"/>
<rect x="273" y="514" width="3" height="6" fill="#1c7ce4"/>
<rect x="276" y="514" width="3" height="6" fill="#1984e2"/>
<rect x="279" y="514" width="3" height="6" fill="#168ce0"/>
<rect x="282" y="514" width="3" height="6" fill="#1295dd"/>
<rect x="285" y="514" width="3" height="6" fill="#0f9ddb"/>
<rect x="288" y="514" width="3" height="6" fill="#0ca5d9"/>
<rect x="291" y="514" width="3" height="6" fill="#09aed6"/>
<rect x="294" y="514" width="3" height="6" fill="#06b6d4"/>
<rect x="297" y="514" width="3" height="6" fill="#08b7cc"/>
<rect x="300" y="514" width="3" height="6" fill="#0ab8c4"/>
<rect x="303" y="514" width="3" height="6" fill="#0cb9bc"/>
<rect x="306" y="514" width="3" height="6" fill="#0dbab5"/>
<rect x="309" y="514" width="3" height="6" fill="#0fbbad"/>
<rect x="312" y="514" width="3" height="6" fill="#11bca5"/>
<rect x="315" y="514" width="3" height="6" fill="#13bd9d"/>
<rect x="318" y="514" width="3" height="6" fill="#15be95"/>
<rect x="321" y="514" width="3" height="6" fill="#17bf8d"/>
<rect x="324" y="514" width="3" height="6" fill="#19c085"/>
<rect x="327" y="514" width="3" height="6" fill="#1bc17d"/>
<rect x="330" y="514" width="3" height="6" fill="#1cc276"/>
<rect x="333" y="514" width="3" height="6" fill="#1ec36e"/>
<rect x="336" y="514" width="3" height="6" fill="#20c466"/>
<rect x="339" y="514" width="3" height="6" fill="#22c55e"/>
<rect x="342" y="514" width="3" height="6" fill="#2fc458"/>
<rect x="345" y="514" width="3" height="6" fill="#3dc353"/>
<rect x="348" y="514" width="3" height="6" fill="#4ac14d"/>
<rect x="351" y="514" width="3" height="6" fill="#57c047"/>
<rect x="354" y="514" width="3" height="6" fill="#65bf41"/>
<rect x="357" y="514" width="3" height="6" fill="#72be3c"/>
<rect x="360" y="514" width="3" height="6" fill="#7fbd36"/>
<rect x="363" y="514" width="3" height="6" fill="#8dbb30"/>
<rect x="366" y="514" width="3" height="6" fill="#9aba2a"/>
<rect x="369" y="514" width="3" height="6" fill="#a7b925"/>
<rect x="372" y="514" width="3" height="6" fill="#b5b81f"/>
<rect x="375" y="514" width="3" height="6" fill="#c2b719"/>
<rect x="378" y="514" width="3" height="6" fill="#cfb513"/>
<rect x="381" y="514" width="3" height="6" fill="#ddb40e"/>
<rect x="384" y="514" width="3" height="6" fill="#eab308"/>
<rect x="387" y="514" width="3" height="6" fill="#ecad09"/>
<rect x="390" y="514" width="3" height="6" fill="#eda60b"/>
<rect x="393" y="514" width="3" height="6" fill="#eea00c"/>
<rect x="396" y="514" width="3" height="6" fill="#f0990e"/>
<rect x="399" y="514" width="3" height="6" fill="#f2930f"/>
<rect x="402" y="514" width="3" height="6" fill="#f38d10"/>
<rect x="405" y="514" width="3" height="6" fill="#f48612"/>
<rect x="408" y="514" width="3" height="6" fill="#f68013"/>
<rect x="411" y="514" width="3" height="6" fill="#f87915"/>
<rect x="414" y="514" width="3" height="6" fill="#f97316"/>
<rect x="417" y="514" width="3" height="6" fill="#f66b18"/>
<rect x="420" y="514" width="3" height="6" fill="#f36419"/>
<rect x="423" y="514" width="3" height="6" fill="#f05c1b"/>
<rect x="426" y="514" width="3" height="6" fill="#ed541c"/>
<rect x="429" y="514" width="3" height="6" fill="#ea4c1e"/>
<rect x="432" y="514" width="3" height="6" fill="#e84520"/>
<rect x="435" y="514" width="3" height="6" fill="#e53d21"/>
<rect x="438" y="514" width="3" height="6" fill="#e23523"/>
<rect x="441" y="514" width="3" height="6" fill="#df2e24"/>
<rect x="444" y="514" width="3" height="6" fill="#dc2626"/>
<text x="264" y="536" text-anchor="middle" class="lbl" font-size="10">-5°</text>
<text x="324" y="536" text-anchor="middle" class="lbl" font-size="10">15°</text>
<text x="384" y="536" text-anchor="middle" class="lbl" font-size="10">35°</text>
<text x="444" y="536" text-anchor="middle" class="lbl" font-size="10">55°</text>
<path d="M475,517 h34" class="pipe" stroke="#c4c7cc"/><text x="517" y="521" class="lbl" font-size="11" data-i18n="inactive">nieaktywna gałąź</text>
</svg>`;
const SVG_PORTRAIT_BUFFER = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="888" viewBox="0 0 420 888" font-family="Helvetica, Arial, sans-serif" font-size="13">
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
<rect class="bg" width="420" height="888" fill="#f1f3f4"/>
<defs><linearGradient id="hpbg" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#e3f0fd"/><stop offset=".48" stop-color="#ffffff"/><stop offset="1" stop-color="#fdebdc"/></linearGradient></defs>
<path d="M6,254 Q6,240 20,240 H150 Q164,240 164,254 V290 Q164,304 178,304 H382 q14,0 14,14 v445 q0,14 -14,14 H20 q-14,0 -14,-14 Z" fill="url(#hpbg)" stroke="#5f6368" stroke-width="2"/>
<style>#val-heatstop{font-size:13px}.lbl{font-size:15px}.val{font-size:18px}.title{font-size:16px}.tag{font-size:13px}</style>
<g transform="translate(-9,-12)">
<g id="outdoor">
<circle cx="40" cy="38" r="14" fill="#fbbc04"/>
<path d="M30,62 a12,12 0 0 1 7,-21 a16,16 0 0 1 29,4 a10,10 0 0 1 2,20 h-34 a9,9 0 0 1 -4,-3 z" fill="#ffffff" stroke="#9aa0a6" stroke-width="1.5"/>
<text x="84" y="34" class="lbl" data-i18n="outdoor">Zewnętrzna</text>
<text id="val-outdoor" x="84" y="56" font-size="20" font-weight="bold" style="fill:#1f74e6">-3 °C</text>
</g>
<text id="val-heatstop" x="84" y="76" class="lbl" font-size="11"><tspan data-i18n="heatstop">stop CO</tspan> ≥ <tspan id="val-heatstop-temp">17 °C</tspan></text>
</g>
<rect class="box" x="5" y="77" width="163" height="151" rx="16" fill="#ffffff" stroke="#9aa0a6" stroke-width="1.5"/>
<rect id="lcd" x="16" y="87" width="141" height="47" rx="9" fill="#202124"/>
<g id="ic-room" transform="translate(24,98)" fill="#8ab4f8"><path d="M19 8C20.11 8 21 8.9 21 10V16.76C21.61 17.31 22 18.11 22 19C22 20.66 20.66 22 19 22C17.34 22 16 20.66 16 19C16 18.11 16.39 17.31 17 16.76V10C17 8.9 17.9 8 19 8M19 9C18.45 9 18 9.45 18 10V11H20V10C20 9.45 19.55 9 19 9M12 5.69L7 10.19V18H14.1L14 19L14.1 20H5V12H2L12 3L16.4 6.96C15.89 7.4 15.5 7.97 15.25 8.61L12 5.69Z"/></g>
<text id="val-room" class="val" x="102" y="120" text-anchor="middle" style="font-size:28px;fill:#8ab4f8">21.3°</text>
<g id="btn-sp-down"><circle cx="34" cy="167" r="23" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/>
<text class="val" x="34" y="175" text-anchor="middle" style="font-size:26px;fill:#1a73e8">−</text>
</g>
<g id="btn-sp-up"><circle cx="139" cy="167" r="23" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/>
<text class="val" x="139" y="175" text-anchor="middle" style="font-size:26px;fill:#1a73e8">+</text>
</g>
<text id="val-sp-sensor" class="val" x="87" y="173" text-anchor="middle" style="font-size:19px">21.5°</text>
<rect id="st-room-alarm" x="11" y="196" width="151" height="25" rx="12" fill="#e6f4ea"/>
<text id="st-room-alarm-text" class="val" x="86" y="214" text-anchor="middle" style="font-size:15px;fill:#137333">czujnik OK</text>
<g id="mode">
<circle id="ic-mode-bg" cx="85" cy="269" r="19" fill="#e8f0fe"/>
<g id="ic-mode" transform="translate(73.6,257.6) scale(0.95)" fill="#1a73e8">
<path id="ic-mode-off" d="M13,3H11V13H13V3M17.83,5.17L16.41,6.59C18.05,7.91 19,9.9 19,12A7,7 0 0,1 12,19C8.14,19 5,15.88 5,12C5,9.91 5.95,7.91 7.58,6.58L6.17,5.17C2.38,8.39 1.92,14.07 5.14,17.86C8.36,21.64 14.04,22.1 17.83,18.88C19.85,17.17 21,14.65 21,12C21,9.37 19.84,6.87 17.83,5.17Z" display="none"/>
<path id="ic-mode-auto" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z"/>
<path id="ic-mode-heatpump" d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M12.75 7.08C13.57 7.2 14.32 7.5 14.95 8L12.75 10.19V7.08M11.25 7.08V10.19L9.05 8C9.68 7.5 10.43 7.2 11.25 7.08M8 9.05L10.19 11.25H7.08C7.2 10.43 7.5 9.68 8 9.05M7.08 12.75H10.19L8 14.95C7.5 14.32 7.2 13.57 7.08 12.75M11.25 16.92C10.43 16.8 9.68 16.5 9.05 16L11.25 13.81V16.92M12 13C11.45 13 11 12.55 11 12S11.45 11 12 11 13 11.45 13 12 12.55 13 12 13M12.75 16.92V13.81L14.95 16C14.32 16.5 13.57 16.8 12.75 16.92M16 14.95L13.81 12.75H16.92C16.8 13.57 16.5 14.32 16 14.95M13.81 11.25L16 9.05C16.5 9.69 16.8 10.44 16.92 11.25H13.81Z" display="none"/>
<path id="ic-mode-heater" d="M19 17C20.21 17 22 16.2 22 14S20.21 11 19 11H17V9H19C21.2 9 22 7.21 22 6C22 3.8 20.21 3 19 3H17V2H16V3H8V2H7V3H2V5H7V7H5C3.79 7 2 7.8 2 10S3.79 13 5 13H7V15H5C3.79 15 2 15.8 2 18S3.79 21 5 21H7V22H8V21H16V22H17V21H22V19H17V17H19M19 13C19.45 13 20 13.19 20 14S19.45 15 19 15H17V13H19M16 11H8V9H16V11M19 5C19.45 5 20 5.2 20 6C20 6.45 19.81 7 19 7H17V5H19M8 5H16V7H8V5M5 11C4.55 11 4 10.81 4 10S4.55 9 5 9H7V11H5M8 13H16V15H8V13M5 19C4.55 19 4 18.81 4 18S4.55 17 5 17H7V19H5M16 19H8V17H16V19Z" display="none"/>
<path id="ic-mode-hotwater" d="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z" display="none"/>
<path id="ic-mode-other" d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" display="none"/>
</g>
<text x="85" y="306" text-anchor="middle" class="lbl" font-size="11" data-i18n="mode">Tryb pracy</text>
<text id="val-mode" x="85" y="325" text-anchor="middle" class="val" font-size="15">Auto</text>
</g>
<g transform="translate(85,333) scale(1.17) translate(-85,0)">
<g id="activity" transform="translate(85,0)"><rect id="activity-bg" x="-60" width="120" height="24" rx="12" fill="#fff0dc"/>
<circle id="activity-dot" cx="-48" cy="12" r="3" fill="#994500"/>
<text id="activity-text" class="val" x="5" y="16" text-anchor="middle" style="font-size:12px">Grzanie CO</text>
</g>
</g>
<g transform="translate(20,712) scale(2.25)" style="color:#1a73e8" color="#1a73e8" opacity="0.18"><g transform="rotate(0 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(60 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(120 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(180 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(240 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(300 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></g>
<g transform="translate(332,308) scale(2.1666666666666665)" style="color:#e8710a" color="#e8710a" opacity="0.17"><path d="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2Z" fill="currentColor"/></g>
<rect class="box" x="181" y="31" width="104" height="86" rx="8" fill="#ffffff" stroke="#dadce0"/>
<text x="233" y="23" text-anchor="middle" class="title" data-i18n="heating">CO</text>
<path id="pipe-floor" fill="none" stroke="url(#grad-floor)" stroke-width="5" stroke-linecap="round" d="M195,108 H264 a8.50,8.50 0 0 0 0,-17.00 H195 a8.50,8.50 0 0 1 0,-17.00 H264 a8.50,8.50 0 0 0 0,-17.00 H195 a8.50,8.50 0 0 1 0,-17.00 H264 H285"/><path id="flow-pipe-floor" class="flow liquid thin run" d="M195,108 H264 a8.50,8.50 0 0 0 0,-17.00 H195 a8.50,8.50 0 0 1 0,-17.00 H264 a8.50,8.50 0 0 0 0,-17.00 H195 a8.50,8.50 0 0 1 0,-17.00 H264 H285"/>
<path id="pipe-sys-supply" class="pipe" stroke="#ef9f0c" d="M195,158 V108"/><path id="flow-pipe-sys-supply" class="flow liquid run" d="M195,158 V108"/>
<path id="pipe-sys-return" class="pipe" stroke="#d6b511" d="M285,40 H309 V132 H260 V158"/><path id="flow-pipe-sys-return" class="flow liquid run" d="M285,40 H309 V132 H260 V158"/>
<path id="pipe-co-supply" class="pipe" stroke="#ef9f0c" d="M180,322 V275 H202 V249"/><path id="flow-pipe-co-supply" class="flow liquid run" d="M180,322 V275 H202 V249"/>
<path id="pipe-co-return" class="pipe" stroke="#d6b511" d="M279,158 H410 V294"/><path id="flow-pipe-co-return" class="flow liquid run" d="M279,158 H410 V294"/>
<defs><linearGradient id="buffer-gradient" x1="0" y1="0" x2="0" y2="1"><stop id="buffer-in" offset="0" stop-color="#ef9f0c"/><stop id="buffer-out" offset="1" stop-color="#d6b511"/></linearGradient></defs>
<g id="buffer"><rect class="box" x="180" y="147" width="102" height="108" rx="12" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<rect x="183" y="150" width="96" height="102" rx="9" fill="url(#buffer-gradient)" opacity=".3"/>
<text id="lbl-buffer" class="val" x="231.0" y="206.0" text-anchor="middle" style="font-size:16px" data-i18n="buffer">Bufor</text>
<text id="val-buffer" class="val" x="231.0" y="222.0" text-anchor="middle" style="font-size:18px"></text>
</g>
<g id="system">
<g id="system-pump" transform="translate(309,81)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-system-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text class="lbl" x="373" y="58" text-anchor="middle" style="font-size:15px" data-i18n="pump">Pompa</text>
<text class="lbl" x="373" y="75" text-anchor="middle" style="font-size:15px" data-i18n="system">systemu</text>
<text id="val-system" class="val" x="373" y="98" text-anchor="middle" style="font-size:18px">ON</text>
</g>
<path data-circuit="system" d="M-5,-5 L5,0 L-5,5" transform="translate(195,130) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="co" d="M-5,-5 L5,0 L-5,5" transform="translate(180,294) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="co-return" d="M-5,-5 L5,0 L-5,5" transform="translate(410,228) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path id="pipe-cwu-supply" class="pipe" stroke="#c4c7cc" d="M192,334 H322 V279"/><path id="flow-pipe-cwu-supply" class="flow liquid" d="M192,334 H322 V279"/>
<path id="pipe-cwu-return" class="pipe" stroke="#c4c7cc" d="M347,279 V294 H410"/><path id="flow-pipe-cwu-return" class="flow liquid" d="M347,279 V294 H410"/>
<g id="tank">
<rect class="box" x="302" y="172" width="90" height="107" rx="32" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<rect id="fill-tank" x="305" y="175" width="84" height="101" rx="29" fill="#f05c1b" opacity="0.18"/>
<g id="pipe-cwu-coil" fill="none" stroke="#c4c7cc" stroke-width="3.5" stroke-linecap="round"><path d="M367,228.5 A20,6 0 0 0 327,234.0 M367,239.5 A20,6 0 0 0 327,245.0 M367,250.5 A20,6 0 0 0 327,256.0 M367,261.5 A20,6 0 0 0 327,267.0 " stroke-opacity="0.45"/><path d="M322,279 V217 Q322,223 327,223 M327,223 A20,6 0 0 0 367,228.5 M327,234 A20,6 0 0 0 367,239.5 M327,245 A20,6 0 0 0 367,250.5 M327,256 A20,6 0 0 0 367,261.5 M327,267 L347,274 V279"/></g>
<text class="val" x="347" y="193" text-anchor="middle" style="font-size:16px" data-i18n="hot_water">CWU</text>
<text id="val-t3" class="val" x="347" y="213" text-anchor="middle" style="font-size:19px">48 °C</text>
</g>
<path id="pipe-return" class="pipe" stroke="#d6b511" d="M410,294 V370 H260 V444"/><path id="flow-pipe-return" class="flow liquid run" d="M410,294 V370 H260 V444"/>
<path id="pipe-supply" class="pipe" stroke="#ef9f0c" d="M180,444 V346"/><path id="flow-pipe-supply" class="flow liquid run" d="M180,444 V346"/>
<path data-circuit="internal" d="M-5,-5 L5,0 L-5,5" transform="translate(306,370) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="dhw" d="M-5,-5 L5,0 L-5,5" transform="translate(292,334) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<g id="valve" transform="translate(180,334) rotate(-90)"><path d="M-12,-10 L0,0 L-12,10 Z" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><path id="st-valve-co" d="M12,-10 L0,0 L12,10 Z" fill="#ef9f0c" stroke="#5f6368" stroke-width="2"/><path id="st-valve-cwu" d="M-10,12 L0,0 L10,12 Z" fill="#ffffff" stroke="#5f6368" stroke-width="2"/></g>
<rect id="st-valve-bg" x="204" y="343" width="60" height="20" rx="10" fill="#fce8e6"/>
<text id="st-valve" x="234" y="357" text-anchor="middle" class="tag" fill="#c5221f">↑ CO</text>
<text x="244" y="324" text-anchor="middle" class="lbl" font-size="11" data-i18n="valve">zawór 3D</text>
<g id="supply-pump" transform="translate(260,395)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-supply-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text x="286" y="391" text-anchor="start" class="lbl" data-i18n="supply_pump">Pompa obiegu</text>
<text id="val-supply-pwm" x="286" y="409" text-anchor="start" class="val">40 %</text>
<g id="heater" transform="translate(180,384) rotate(90) translate(-662,-200)"><rect class="box" x="648" y="187" width="28" height="26" rx="5" fill="#ffffff" stroke="#5f6368" stroke-width="1.8"/><path id="st-heater-coil" d="M651,200 l3,-7 l3.5,14 l3.5,-14 l3.5,14 l3.5,-14 l3,7" fill="none" stroke="#9aa0a6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g>
<text id="val-aux" x="153" y="389" text-anchor="end" class="tag" font-size="12" style="fill:#80868b">0 kW</text>
<text id="val-t1" class="val" x="189" y="416" text-anchor="start" style="font-size:16px">↑38.2°</text>
<text id="val-t2" class="val" x="251" y="437" text-anchor="end" style="font-size:16px">33.5°↓</text>
<path id="ref-suction" class="ref" stroke="#2563eb" d="M290,693 H370 V605"/><path id="core-ref-suction" class="core" d="M290,693 H370 V605"/><path id="flow-ref-suction" class="flow gas run" d="M290,693 H370 V605" style="stroke:#2563eb"/>
<path id="ref-discharge" class="ref" stroke="#dc2626" d="M370,557 V469 H290"/><path id="core-ref-discharge" class="core" d="M370,557 V469 H290"/><path id="flow-ref-discharge" class="flow gas run" d="M370,557 V469 H290" style="stroke:#dc2626"/>
<path id="ref-liquid" class="ref" stroke="#d6b511" d="M150,469 H40 V565"/><path id="core-ref-liquid" class="core" d="M150,469 H40 V565"/><path id="flow-ref-liquid" class="flow gas run" d="M150,469 H40 V565" style="stroke:#d6b511"/>
<path id="ref-expanded" class="ref" stroke="#2563eb" d="M40,597 V693 H150"/><path id="core-ref-expanded" class="core" d="M40,597 V693 H150"/><path id="flow-ref-expanded" class="flow gas run" d="M40,597 V693 H150" style="stroke:#2563eb"/>
<path data-ref="ref-suction" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(330,693) rotate(0)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-suction" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(370,633) rotate(-90)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-discharge" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(370,529) rotate(-90)" fill="#dc2626" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-discharge" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(330,469) rotate(180)" fill="#dc2626" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-liquid" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(110,469) rotate(180)" fill="#d6b511" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-liquid" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(40,529) rotate(90)" fill="#d6b511" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-expanded" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(40,633) rotate(90)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-expanded" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(110,693) rotate(0)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<g transform="translate(220,693) rotate(-90) translate(-350,-240)">
<rect id="evaporator" x="325" y="170" width="50" height="140" rx="10" fill="#0f9edb" fill-opacity="0.25" stroke="#5f6368" stroke-width="1.5"/>
<path id="coil-evaporator" d="M325,200 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H345 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H325" fill="none" stroke="#0f9edb" stroke-width="4" stroke-linejoin="round"/><path id="flow-coil-evaporator" class="flow liquid thin run" d="M325,200 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H345 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H325"/>
</g>
<g transform="translate(220,469) rotate(-90) translate(-590,-240)">
<rect id="condenser" x="565" y="170" width="50" height="140" rx="10" fill="#ef9f0c" fill-opacity="0.25" stroke="#5f6368" stroke-width="1.5"/>
<path id="coil-condenser" d="M615,200 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H595 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H615" fill="none" stroke="#ef9f0c" stroke-width="4" stroke-linejoin="round"/><path id="flow-coil-condenser" class="flow liquid thin rev run" d="M615,200 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H595 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H615"/>
</g>
<text x="24" y="581" transform="rotate(-90,24,581)" text-anchor="middle" class="lbl" style="font-size:13px" data-i18n="expansion_valve">zawór rozprężny</text>
<text class="lbl" x="144" y="514" text-anchor="middle" style="font-size:14px" data-i18n="condenser">skraplacz</text>
<text class="lbl" x="220" y="662" text-anchor="middle" style="font-size:14px" data-i18n="evaporator">parownik</text>
<g id="compressor" transform="translate(370,581)"><circle id="st-compressor-disc" r="24" fill="#7cb342" stroke="#ffffff" stroke-width="3"/><g id="compressor-fan" class="fan spin" fill="#ffffff"><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(45)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(135)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(225)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(270)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(315)"/><circle r="3.5" fill="#ffffff"/></g></g>
<g id="expansion-valve" transform="translate(40,581) rotate(90)"><rect x="-16" y="-9" width="32" height="18" rx="4" fill="#e8eaed" stroke="#5f6368" stroke-width="1.5"/><path d="M-9,-9 V9 M9,-9 V9" stroke="#9aa0a6"/></g>
<text id="st-compressor" class="val" x="260" y="514" text-anchor="middle" style="font-size:14px;fill:#137333">SPRĘŻARKA ON</text>
<text id="val-hot-gas" x="331" y="459" text-anchor="middle" class="val" style="fill:#dc2626">72 °C</text>
<rect class="box" id="target-panel" x="62" y="522" width="280" height="124" rx="12" fill="#ffffff" fill-opacity=".92" stroke="#dadce0"/>
<path d="M150,531 v50 M236,531 v50" stroke="#dadce0"/>
<text class="lbl" x="106" y="542" text-anchor="middle" style="font-size:15px" data-i18n="integral">Integral</text>
<text id="val-integral" class="val" x="106" y="564" text-anchor="middle" style="font-size:21px">-120</text>
<text class="lbl" x="106" y="582" text-anchor="middle" style="font-size:14px">°C·min</text>
<text class="lbl" x="193" y="542" text-anchor="middle" style="font-size:15px" data-i18n="supply">Zasilanie</text>
<text id="val-target-now" class="val" x="193" y="564" text-anchor="middle" style="font-size:21px">38.2</text>
<text class="lbl" x="193" y="582" text-anchor="middle" style="font-size:14px">°C (T1)</text>
<text class="lbl" x="290" y="542" text-anchor="middle" style="font-size:15px" data-i18n="target">Zadana CO</text>
<text id="val-target" class="val" x="290" y="564" text-anchor="middle" style="font-size:21px">39.0</text>
<text class="lbl" x="290" y="582" text-anchor="middle" style="font-size:14px">°C</text>
<circle id="comparison-bg" cx="236" cy="558" r="11" fill="#ffffff"/>
<text id="comparison" class="val" x="236" y="564" text-anchor="middle" style="font-size:20px;fill:#c65900">»</text>
<path id="metrics-rule" d="M70,590 h264" stroke="#dadce0"/>
<path id="power-rule" d="M182,598 v40" stroke="#dadce0"/>
<g id="row-current">
<g transform="translate(70,607) scale(0.875)" style="color:#1a73e8" color="#1a73e8" opacity="1"><path d="M2,12 C5,2 9,2 12,12 S19,22 22,12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></g>
<text class="lbl" x="131" y="611" text-anchor="middle" style="font-size:15px" data-i18n="current">Prąd</text>
<text id="val-current" class="val" x="131" y="634" text-anchor="middle" style="font-size:19px">6.2 A</text>
</g><g id="row-power">
<g transform="translate(190,607) scale(0.875)" style="color:#1a73e8" color="#1a73e8" opacity="1"><path d="M7,2V13H10V22L17,10H13L17,2H7Z" fill="currentColor"/></g>
<text id="lbl-power" class="lbl" x="270" y="608" text-anchor="middle" style="font-size:15px" data-i18n="power">Pobór mocy</text>
<text id="val-power" class="val" x="270" y="629" text-anchor="middle" style="font-size:19px">1.85 kW</text>
<rect id="power-track" x="218" y="635" width="104" height="6" rx="3" fill="#dadce0"/>
<rect id="power-bar" x="218" y="635" width="64.1" height="6" rx="3" fill="#1a73e8"/>
</g>
<rect x="10" y="833" width="400" height="45" rx="6" fill="url(#soil)"/>
<rect x="10" y="827" width="400" height="8" fill="#34a853"/>
<text x="284" y="859" class="title" style="fill:#ffffff" data-i18n="ground">Dolne źródło</text>
<path id="pipe-borehole-up" class="pipe" stroke="#0f9edb" d="M260,852 Q220,876 180,852 V833"/><path id="flow-pipe-borehole-up" class="flow liquid run" d="M260,852 Q220,876 180,852 V833"/>
<path id="pipe-borehole-down" class="pipe" stroke="#1a81e3" d="M260,833 V852"/><path id="flow-pipe-borehole-down" class="flow liquid run" d="M260,833 V852"/>
<path id="pipe-brine-in" class="pipe" stroke="#0f9edb" d="M180,833 V718"/><path id="flow-pipe-brine-in" class="flow liquid run" d="M180,833 V718"/>
<path id="pipe-brine-out" class="pipe" stroke="#1a81e3" d="M260,718 V833"/><path id="flow-pipe-brine-out" class="flow liquid run" d="M260,718 V833"/>
<path data-circuit="brine-in" d="M-5,-5 L5,0 L-5,5" transform="translate(180,843) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-out" d="M-5,-5 L5,0 L-5,5" transform="translate(260,843) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-in" d="M-5,-5 L5,0 L-5,5" transform="translate(180,799) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-out" d="M-5,-5 L5,0 L-5,5" transform="translate(260,752) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<g id="brine-pump" transform="translate(180,752)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-brine-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text x="154" y="748" text-anchor="end" class="lbl" data-i18n="brine_pump">Pompa DŹ</text>
<text id="val-brine-pwm" x="154" y="766" text-anchor="end" class="val">65 %</text>
<text x="154" y="796" text-anchor="end" class="lbl" data-i18n="brine_in">DŹ wejście</text>
<text id="val-brine-in" x="154" y="815" text-anchor="end" class="val" style="fill:#006a99">2.1 °C</text>
<text x="280" y="796" class="lbl" data-i18n="brine_out">DŹ wyjście</text>
<text id="val-brine-out" x="280" y="815" class="val" style="fill:#075fa9">-1.4 °C</text>
</svg>`;
const SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="990" height="562" viewBox="0 0 990 562" font-family="Helvetica, Arial, sans-serif" font-size="13">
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
<rect class="bg" width="990" height="562" fill="#f1f3f4"/>
<defs><linearGradient id="hpbg"><stop offset="0" stop-color="#e3f0fd"/><stop offset=".45" stop-color="#ffffff"/><stop offset=".6" stop-color="#ffffff"/><stop offset="1" stop-color="#fdebdc"/></linearGradient></defs>
<rect x="185" y="110" width="470" height="358" rx="12" fill="url(#hpbg)" stroke="#5f6368" stroke-width="2"/>
<g transform="translate(192,300) scale(3.1666666666666665)" style="color:#1a73e8" color="#1a73e8" opacity="0.13"><g transform="rotate(0 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(60 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(120 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(180 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(240 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(300 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></g>
<g transform="translate(588,298) scale(3.1666666666666665)" style="color:#e8710a" color="#e8710a" opacity="0.12"><path d="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2Z" fill="currentColor"/></g>
<g id="outdoor">
<circle cx="40" cy="38" r="14" fill="#fbbc04"/>
<path d="M30,62 a12,12 0 0 1 7,-21 a16,16 0 0 1 29,4 a10,10 0 0 1 2,20 h-34 a9,9 0 0 1 -4,-3 z" fill="#ffffff" stroke="#9aa0a6" stroke-width="1.5"/>
<text x="84" y="34" class="lbl" data-i18n="outdoor">Zewnętrzna</text>
<text id="val-outdoor" x="84" y="56" font-size="20" font-weight="bold" style="fill:#1f74e6">-3 °C</text>
</g>
<text id="val-heatstop" x="84" y="76" class="lbl" font-size="11"><tspan data-i18n="heatstop">stop CO</tspan> ≥ <tspan id="val-heatstop-temp">17 °C</tspan></text>
<path class="sig" d="M160,48 H320 V110"/>
<rect x="10" y="420" width="165" height="134" rx="6" fill="url(#soil)"/>
<rect x="10" y="414" width="165" height="8" fill="#34a853"/>
<text x="82" y="448" class="title" style="fill:#ffffff" data-i18n="ground">Dolne źródło</text>
<path id="pipe-borehole-up" class="pipe" stroke="#0f9edb" d="M70,530 Q52,550 35,530 V420"/><path id="flow-pipe-borehole-up" class="flow liquid run" d="M70,530 Q52,550 35,530 V420"/>
<path id="pipe-borehole-down" class="pipe" stroke="#1a81e3" d="M70,420 V530"/><path id="flow-pipe-borehole-down" class="flow liquid run" d="M70,420 V530"/>
<path id="pipe-brine-in" class="pipe" stroke="#0f9edb" d="M35,420 V200 H255"/><path id="flow-pipe-brine-in" class="flow liquid run" d="M35,420 V200 H255"/>
<path id="pipe-brine-out" class="pipe" stroke="#1a81e3" d="M255,280 H70 V420"/><path id="flow-pipe-brine-out" class="flow liquid run" d="M255,280 H70 V420"/>
<path data-circuit="brine-in" d="M-5,-5 L5,0 L-5,5" transform="translate(35,500) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-out" d="M-5,-5 L5,0 L-5,5" transform="translate(70,500) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-in" d="M-5,-5 L5,0 L-5,5" transform="translate(35,320) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-in" d="M-5,-5 L5,0 L-5,5" transform="translate(120,200) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-out" d="M-5,-5 L5,0 L-5,5" transform="translate(130,280) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-out" d="M-5,-5 L5,0 L-5,5" transform="translate(70,370) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<g id="brine-pump" transform="translate(217,200)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-brine-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text x="217" y="160" text-anchor="middle" class="lbl" data-i18n="brine_pump">Pompa DŹ</text>
<text id="val-brine-pwm" x="217" y="176" text-anchor="middle" class="val">65 %</text>
<text x="88" y="228" class="lbl" data-i18n="brine_in">DŹ wejście</text>
<text id="val-brine-in" x="88" y="244" class="val" style="fill:#006a99">2.1 °C</text>
<text x="88" y="308" class="lbl" data-i18n="brine_out">DŹ wyjście</text>
<text id="val-brine-out" x="88" y="324" class="val" style="fill:#075fa9">-1.4 °C</text>
<g transform="translate(-70,0)">
<path id="ref-suction" class="ref" stroke="#2563eb" d="M350,170 V150 H426"/><path id="core-ref-suction" class="core" d="M350,170 V150 H426"/><path id="flow-ref-suction" class="flow gas run" d="M350,170 V150 H426" style="stroke:#2563eb"/>
<path id="ref-discharge" class="ref" stroke="#dc2626" d="M474,150 H550 V170"/><path id="core-ref-discharge" class="core" d="M474,150 H550 V170"/><path id="flow-ref-discharge" class="flow gas run" d="M474,150 H550 V170" style="stroke:#dc2626"/>
<path id="ref-liquid" class="ref" stroke="#d6b511" d="M550,310 V350 H466"/><path id="core-ref-liquid" class="core" d="M550,310 V350 H466"/><path id="flow-ref-liquid" class="flow gas run" d="M550,310 V350 H466" style="stroke:#d6b511"/>
<path id="ref-expanded" class="ref" stroke="#2563eb" d="M434,350 H350 V310"/><path id="core-ref-expanded" class="core" d="M434,350 H350 V310"/><path id="flow-ref-expanded" class="flow gas run" d="M434,350 H350 V310" style="stroke:#2563eb"/>
<path data-ref="ref-suction" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(390,150) rotate(0)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-discharge" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(512,150) rotate(0)" fill="#dc2626" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-liquid" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(550,330) rotate(90)" fill="#d6b511" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-liquid" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(502,350) rotate(180)" fill="#d6b511" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-expanded" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(390,350) rotate(180)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-expanded" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(350,330) rotate(-90)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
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
<circle id="ic-mode-bg" cx="450" cy="232" r="18" fill="#e8f0fe"/>
<g id="ic-mode" transform="translate(439.2,221.2) scale(0.9)" fill="#1a73e8">
<path id="ic-mode-off" d="M13,3H11V13H13V3M17.83,5.17L16.41,6.59C18.05,7.91 19,9.9 19,12A7,7 0 0,1 12,19C8.14,19 5,15.88 5,12C5,9.91 5.95,7.91 7.58,6.58L6.17,5.17C2.38,8.39 1.92,14.07 5.14,17.86C8.36,21.64 14.04,22.1 17.83,18.88C19.85,17.17 21,14.65 21,12C21,9.37 19.84,6.87 17.83,5.17Z" display="none"/>
<path id="ic-mode-auto" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z"/>
<path id="ic-mode-heatpump" d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M12.75 7.08C13.57 7.2 14.32 7.5 14.95 8L12.75 10.19V7.08M11.25 7.08V10.19L9.05 8C9.68 7.5 10.43 7.2 11.25 7.08M8 9.05L10.19 11.25H7.08C7.2 10.43 7.5 9.68 8 9.05M7.08 12.75H10.19L8 14.95C7.5 14.32 7.2 13.57 7.08 12.75M11.25 16.92C10.43 16.8 9.68 16.5 9.05 16L11.25 13.81V16.92M12 13C11.45 13 11 12.55 11 12S11.45 11 12 11 13 11.45 13 12 12.55 13 12 13M12.75 16.92V13.81L14.95 16C14.32 16.5 13.57 16.8 12.75 16.92M16 14.95L13.81 12.75H16.92C16.8 13.57 16.5 14.32 16 14.95M13.81 11.25L16 9.05C16.5 9.69 16.8 10.44 16.92 11.25H13.81Z" display="none"/>
<path id="ic-mode-heater" d="M19 17C20.21 17 22 16.2 22 14S20.21 11 19 11H17V9H19C21.2 9 22 7.21 22 6C22 3.8 20.21 3 19 3H17V2H16V3H8V2H7V3H2V5H7V7H5C3.79 7 2 7.8 2 10S3.79 13 5 13H7V15H5C3.79 15 2 15.8 2 18S3.79 21 5 21H7V22H8V21H16V22H17V21H22V19H17V17H19M19 13C19.45 13 20 13.19 20 14S19.45 15 19 15H17V13H19M16 11H8V9H16V11M19 5C19.45 5 20 5.2 20 6C20 6.45 19.81 7 19 7H17V5H19M8 5H16V7H8V5M5 11C4.55 11 4 10.81 4 10S4.55 9 5 9H7V11H5M8 13H16V15H8V13M5 19C4.55 19 4 18.81 4 18S4.55 17 5 17H7V19H5M16 19H8V17H16V19Z" display="none"/>
<path id="ic-mode-hotwater" d="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z" display="none"/>
<path id="ic-mode-other" d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" display="none"/>
</g>
<text x="450" y="268" text-anchor="middle" class="lbl" font-size="11" data-i18n="mode">Tryb pracy</text>
<text id="val-mode" x="450" y="285" text-anchor="middle" class="val" font-size="13">Auto</text>
</g>
<g id="activity" transform="translate(450,300)"><rect id="activity-bg" x="-60" width="120" height="24" rx="12" fill="#fff0dc"/>
<circle id="activity-dot" cx="-48" cy="12" r="3" fill="#994500"/>
<text id="activity-text" class="val" x="5" y="16" text-anchor="middle" style="font-size:12px">Grzanie CO</text>
</g>
</g>
<path id="pipe-supply" class="pipe" stroke="#ef9f0c" d="M505,200 H612"/><path id="flow-pipe-supply" class="flow liquid run" d="M505,200 H612"/>
<path id="pipe-co-supply" class="pipe" stroke="#ef9f0c" d="M638,200 H690 V150 H880"/><path id="flow-pipe-co-supply" class="flow liquid run" d="M638,200 H690 V150 H880"/>
<path id="pipe-co-return" class="pipe" stroke="#d6b511" d="M880,240 H797 V470 H733"/><path id="flow-pipe-co-return" class="flow liquid run" d="M880,240 H797 V470 H733"/>
<path id="pipe-cwu-supply" class="pipe" stroke="#c4c7cc" d="M625,213 V240 H733 V275"/><path id="flow-pipe-cwu-supply" class="flow liquid" d="M625,213 V240 H733 V275"/>
<path id="pipe-cwu-return" class="pipe" stroke="#c4c7cc" d="M733,440 V470"/><path id="flow-pipe-cwu-return" class="flow liquid" d="M733,440 V470"/>
<path id="pipe-return" class="pipe" stroke="#d6b511" d="M733,470 H672 V280 H505"/><path id="flow-pipe-return" class="flow liquid run" d="M733,470 H672 V280 H505"/>
<path data-circuit="co-return" d="M-5,-5 L5,0 L-5,5" transform="translate(797,400) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="internal" d="M-5,-5 L5,0 L-5,5" transform="translate(702,470) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="internal" d="M-5,-5 L5,0 L-5,5" transform="translate(672,380) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="co" d="M-5,-5 L5,0 L-5,5" transform="translate(668,200) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="dhw" d="M-5,-5 L5,0 L-5,5" transform="translate(680,240) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="co" d="M-5,-5 L5,0 L-5,5" transform="translate(775,150) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="co-return" d="M-5,-5 L5,0 L-5,5" transform="translate(830,240) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<g id="supply-pump" transform="translate(555,280)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-supply-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text x="555" y="316" text-anchor="middle" class="lbl" data-i18n="supply_pump">Pompa obiegu</text>
<text id="val-supply-pwm" x="555" y="332" text-anchor="middle" class="val">40 %</text>
<g id="heater" transform="translate(-107,0)"><rect class="box" x="648" y="187" width="28" height="26" rx="5" fill="#ffffff" stroke="#5f6368" stroke-width="1.8"/><path id="st-heater-coil" d="M651,200 l3,-7 l3.5,14 l3.5,-14 l3.5,14 l3.5,-14 l3,7" fill="none" stroke="#9aa0a6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g>
<text id="val-aux" x="555" y="179" text-anchor="middle" class="tag" font-size="12" style="fill:#80868b">0 kW</text>
<text id="lbl-t1" x="517" y="236" class="lbl">T1</text><text id="val-t1" x="535" y="236" class="val" style="fill:#ef9f0c">38.2 °C</text>
<text id="lbl-t2" x="690" y="498" class="lbl">T2</text><text id="val-t2" x="708" y="498" class="val" style="fill:#d6b511">33.5 °C</text>
<g id="valve" transform="translate(625,200)"><path d="M-12,-10 L0,0 L-12,10 Z" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><path id="st-valve-co" d="M12,-10 L0,0 L12,10 Z" fill="#ef9f0c" stroke="#5f6368" stroke-width="2"/><path id="st-valve-cwu" d="M-10,12 L0,0 L10,12 Z" fill="#ffffff" stroke="#5f6368" stroke-width="2"/></g>
<rect id="st-valve-bg" x="588" y="156" width="60" height="20" rx="10" fill="#fce8e6"/>
<text id="st-valve" x="618" y="170" text-anchor="middle" class="tag" fill="#c5221f">→ CO</text>
<text x="618" y="148" text-anchor="middle" class="lbl" font-size="11" data-i18n="valve">zawór 3D</text>
<rect class="box" x="874" y="118" width="104" height="154" rx="8" fill="#ffffff" stroke="#dadce0"/>
<text x="926" y="110" text-anchor="middle" class="title" data-i18n="heating">CO</text>
<path id="pipe-floor" fill="none" stroke="url(#grad-floor)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M873,150 H963 a9.00,9.00 0 0 1 0,18.00 H893 a9.00,9.00 0 0 0 0,18.00 H963 a9.00,9.00 0 0 1 0,18.00 H893 a9.00,9.00 0 0 0 0,18.00 H963 a9.00,9.00 0 0 1 0,18.00 H893 H873"/><path id="flow-pipe-floor" class="flow liquid thin run" d="M873,150 H963 a9.00,9.00 0 0 1 0,18.00 H893 a9.00,9.00 0 0 0 0,18.00 H963 a9.00,9.00 0 0 1 0,18.00 H893 a9.00,9.00 0 0 0 0,18.00 H963 a9.00,9.00 0 0 1 0,18.00 H893 H873"/>
<rect class="box" id="target-panel" x="199" y="388" width="442" height="66" rx="10" fill="#ffffff" fill-opacity=".85" stroke="#dadce0"/>
<g id="metrics">
<path d="M286,399 v44" stroke="#dadce0"/>
<g transform="translate(206,409) scale(0.75)" style="color:#137333" color="#137333" opacity="1"><path d="M3,3 V21 H21 M6,16 L10,11 L14,14 L20,6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>
<g transform="translate(292,409) scale(0.75)" style="color:#e8710a" color="#e8710a" opacity="1"><path d="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z" fill="currentColor"/></g>
<text class="lbl" x="230" y="408" text-anchor="start" style="font-size:12px" data-i18n="integral">Integral</text>
<text id="val-integral" class="val" x="230" y="427" text-anchor="start" style="font-size:16px">-120</text>
<text class="lbl" x="230" y="442" text-anchor="start" style="font-size:11px">°C·min</text>
<text class="lbl" x="314" y="408" text-anchor="start" style="font-size:12px" data-i18n="supply">Zasilanie</text>
<text id="val-target-now" class="val" x="314" y="427" text-anchor="start" style="font-size:16px">38.2</text>
<text class="lbl" x="314" y="442" text-anchor="start" style="font-size:11px">°C (T1)</text>
<text class="lbl" x="389" y="408" text-anchor="start" style="font-size:12px" data-i18n="target">Zadana CO</text>
<text id="val-target" class="val" x="389" y="427" text-anchor="start" style="font-size:16px">39.0</text>
<text class="lbl" x="389" y="442" text-anchor="start" style="font-size:11px">°C</text>
<text id="comparison" class="val" x="370" y="427" text-anchor="start" style="font-size:18px;fill:#c65900">»</text>
</g><g id="row-current"><path d="M460,399 v44" stroke="#dadce0"/>
<g transform="translate(466,409) scale(0.75)" style="color:#1a73e8" color="#1a73e8" opacity="1"><path d="M2,12 C5,2 9,2 12,12 S19,22 22,12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></g>
<text class="lbl" x="489" y="408" text-anchor="start" style="font-size:12px" data-i18n="current">Prąd</text>
<text id="val-current" class="val" x="489" y="427" text-anchor="start" style="font-size:16px">6.2</text>
<text class="lbl" x="489" y="442" text-anchor="start" style="font-size:11px">A</text>
</g><g id="row-power"><path d="M533,399 v44" stroke="#dadce0"/>
<g transform="translate(538,409) scale(0.75)" style="color:#1a73e8" color="#1a73e8" opacity="1"><path d="M7,2V13H10V22L17,10H13L17,2H7Z" fill="currentColor"/></g>
<text id="lbl-power" class="lbl" x="562" y="408" text-anchor="start" style="font-size:12px" data-i18n="power">Pobór mocy</text>
<text id="val-power" class="val" x="562" y="427" text-anchor="start" style="font-size:15px">1.85 kW</text>
<rect id="power-track" x="562" y="435" width="70" height="6" rx="3" fill="#dadce0"/>
<rect id="power-bar" x="562" y="435" width="43.2" height="6" rx="3" fill="#1a73e8"/>
</g>
<g id="tank">
<rect class="box" x="688" y="270" width="90" height="175" rx="32" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<rect id="fill-tank" x="691" y="273" width="84" height="169" rx="29" fill="#f05c1b" opacity="0.18"/>
<g id="pipe-cwu-coil" fill="none" stroke="#c4c7cc" stroke-width="3.5" stroke-linecap="round"><path d="M753,311.5 A20,6 0 0 0 713,317.0 M753,322.5 A20,6 0 0 0 713,328.0 M753,333.5 A20,6 0 0 0 713,339.0 M753,344.5 A20,6 0 0 0 713,350.0 M753,355.5 A20,6 0 0 0 713,361.0 M753,366.5 A20,6 0 0 0 713,372.0 " stroke-opacity="0.45"/><path d="M733,269 V298 L713,306 M713,306 A20,6 0 0 0 753,311.5 M713,317 A20,6 0 0 0 753,322.5 M713,328 A20,6 0 0 0 753,333.5 M713,339 A20,6 0 0 0 753,344.5 M713,350 A20,6 0 0 0 753,355.5 M713,361 A20,6 0 0 0 753,366.5 M713,372 L733,380 V446"/></g>
<text x="710" y="296" text-anchor="middle" class="title" font-size="12" data-i18n="hot_water">CWU</text>
<text id="lbl-t3" x="710" y="400" text-anchor="middle" class="lbl">T3</text>
<text id="val-t3" x="710" y="418" text-anchor="middle" class="val" style="fill:#a5390b">48 °C</text>
</g>
<g id="room" transform="translate(-197,50)">
<rect class="box" x="1015" y="250" width="160" height="250" rx="16" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<rect id="lcd" x="1043" y="268" width="109" height="52" rx="7" fill="#202124"/>
<g id="ic-room" transform="translate(1048,283) scale(0.92)" fill="#8ab4f8" opacity="0.85"><title data-i18n="room_temp">Temperatura w pokoju</title><path d="M19 8C20.11 8 21 8.9 21 10V16.76C21.61 17.31 22 18.11 22 19C22 20.66 20.66 22 19 22C17.34 22 16 20.66 16 19C16 18.11 16.39 17.31 17 16.76V10C17 8.9 17.9 8 19 8M19 9C18.45 9 18 9.45 18 10V11H20V10C20 9.45 19.55 9 19 9M12 5.69L7 10.19V18H14.1L14 19L14.1 20H5V12H2L12 3L16.4 6.96C15.89 7.4 15.5 7.97 15.25 8.61L12 5.69Z"/></g>
<text id="val-room" x="1106" y="304" text-anchor="middle" font-size="24" font-weight="bold" style="fill:#8ab4f8">21.3°</text>
<g id="ic-setpoint" transform="translate(1086.65,366) scale(0.8625)" fill="#1a73e8"><title data-i18n="setpoint_hint">Temperatura zadana</title><path d="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z"/></g>
<g id="btn-sp-down" transform="translate(1052,356)"><circle r="19" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/><path d="M-6,0 H6" stroke="#1a73e8" stroke-width="2.5" stroke-linecap="round"/></g>
<text id="val-sp-sensor" x="1100" y="362" text-anchor="middle" class="val" font-size="17">21.5°</text>
<g id="btn-sp-up" transform="translate(1142,356)"><circle r="19" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/><path d="M-6,0 H6 M0,-6 V6" stroke="#1a73e8" stroke-width="2.5" stroke-linecap="round"/></g>
<g><style>#val-sp-active,#val-sp-fallback,#val-room-factor{font-size:12px;font-weight:normal}</style>
<text x="1027" y="404" class="lbl" font-size="11" data-i18n="active_target">Aktywna (r03)</text><text id="val-sp-active" x="1165" y="404" text-anchor="end" class="val" font-size="12">21.5 °C</text>
<text x="1027" y="426" class="lbl" font-size="11" data-i18n="fallback_target">Awaryjna (r32)</text><text id="val-sp-fallback" x="1165" y="426" text-anchor="end" class="val" font-size="12">20.0 °C</text>
<text x="1027" y="448" class="lbl" font-size="11" data-i18n="room_factor">Waga temp. pok.</text><text id="val-room-factor" x="1165" y="448" text-anchor="end" class="val" font-size="12">3</text>
</g>
<g id="ic-transmit" transform="translate(1021,466) scale(0.833)" fill="#1a73e8"><title data-i18n="transmit_hint">Nadawanie do pompy (303/304)</title><rect width="24" height="24" fill="transparent"/><path id="ic-transmit-on" d="M4.93,4.93C3.12,6.74 2,9.24 2,12C2,14.76 3.12,17.26 4.93,19.07L6.34,17.66C4.89,16.22 4,14.22 4,12C4,9.79 4.89,7.78 6.34,6.34L4.93,4.93M19.07,4.93L17.66,6.34C19.11,7.78 20,9.79 20,12C20,14.22 19.11,16.22 17.66,17.66L19.07,19.07C20.88,17.26 22,14.76 22,12C22,9.24 20.88,6.74 19.07,4.93M7.76,7.76C6.67,8.85 6,10.35 6,12C6,13.65 6.67,15.15 7.76,16.24L9.17,14.83C8.45,14.11 8,13.11 8,12C8,10.89 8.45,9.89 9.17,9.17L7.76,7.76M16.24,7.76L14.83,9.17C15.55,9.89 16,10.89 16,12C16,13.11 15.55,14.11 14.83,14.83L16.24,16.24C17.33,15.15 18,13.65 18,12C18,10.35 17.33,8.85 16.24,7.76M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10Z"/><path id="ic-transmit-off" d="M20.84 22.73L12.1 14C12.06 14 12.03 14 12 14C10.9 14 10 13.11 10 12C10 11.97 10 11.94 10 11.9L8.4 10.29C8.15 10.81 8 11.38 8 12C8 13.11 8.45 14.11 9.17 14.83L7.76 16.24C6.67 15.15 6 13.65 6 12C6 10.83 6.34 9.74 6.93 8.82L5.5 7.37C4.55 8.67 4 10.27 4 12C4 14.22 4.89 16.22 6.34 17.66L4.93 19.07C3.12 17.26 2 14.76 2 12C2 9.72 2.77 7.63 4.06 5.95L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M15.93 12.73L17.53 14.33C17.83 13.61 18 12.83 18 12C18 10.35 17.33 8.85 16.24 7.76L14.83 9.17C15.55 9.89 16 10.89 16 12C16 12.25 15.97 12.5 15.93 12.73M19.03 15.83L20.5 17.28C21.44 15.75 22 13.94 22 12C22 9.24 20.88 6.74 19.07 4.93L17.66 6.34C19.11 7.78 20 9.79 20 12C20 13.39 19.65 14.7 19.03 15.83Z" display="none"/></g>
<rect id="st-room-alarm" x="1045" y="466" width="104" height="20" rx="10" fill="#e6f4ea"/>
<text id="st-room-alarm-text" x="1097" y="480" text-anchor="middle" class="tag" fill="#137333">czujnik OK</text>
</g>
<path id="sig-room" class="sig" d="M978,420 H984 V76 H510 V110"/>
<text x="722" y="70" class="lbl" font-size="10">303/304</text>
<text x="264" y="506" class="lbl" font-size="11" data-i18n="legend">Temperatura (°C)</text>
<rect x="264" y="514" width="3" height="6" fill="#2563eb"/>
<rect x="267" y="514" width="3" height="6" fill="#226be9"/>
<rect x="270" y="514" width="3" height="6" fill="#1f74e6"/>
<rect x="273" y="514" width="3" height="6" fill="#1c7ce4"/>
<rect x="276" y="514" width="3" height="6" fill="#1984e2"/>
<rect x="279" y="514" width="3" height="6" fill="#168ce0"/>
<rect x="282" y="514" width="3" height="6" fill="#1295dd"/>
<rect x="285" y="514" width="3" height="6" fill="#0f9ddb"/>
<rect x="288" y="514" width="3" height="6" fill="#0ca5d9"/>
<rect x="291" y="514" width="3" height="6" fill="#09aed6"/>
<rect x="294" y="514" width="3" height="6" fill="#06b6d4"/>
<rect x="297" y="514" width="3" height="6" fill="#08b7cc"/>
<rect x="300" y="514" width="3" height="6" fill="#0ab8c4"/>
<rect x="303" y="514" width="3" height="6" fill="#0cb9bc"/>
<rect x="306" y="514" width="3" height="6" fill="#0dbab5"/>
<rect x="309" y="514" width="3" height="6" fill="#0fbbad"/>
<rect x="312" y="514" width="3" height="6" fill="#11bca5"/>
<rect x="315" y="514" width="3" height="6" fill="#13bd9d"/>
<rect x="318" y="514" width="3" height="6" fill="#15be95"/>
<rect x="321" y="514" width="3" height="6" fill="#17bf8d"/>
<rect x="324" y="514" width="3" height="6" fill="#19c085"/>
<rect x="327" y="514" width="3" height="6" fill="#1bc17d"/>
<rect x="330" y="514" width="3" height="6" fill="#1cc276"/>
<rect x="333" y="514" width="3" height="6" fill="#1ec36e"/>
<rect x="336" y="514" width="3" height="6" fill="#20c466"/>
<rect x="339" y="514" width="3" height="6" fill="#22c55e"/>
<rect x="342" y="514" width="3" height="6" fill="#2fc458"/>
<rect x="345" y="514" width="3" height="6" fill="#3dc353"/>
<rect x="348" y="514" width="3" height="6" fill="#4ac14d"/>
<rect x="351" y="514" width="3" height="6" fill="#57c047"/>
<rect x="354" y="514" width="3" height="6" fill="#65bf41"/>
<rect x="357" y="514" width="3" height="6" fill="#72be3c"/>
<rect x="360" y="514" width="3" height="6" fill="#7fbd36"/>
<rect x="363" y="514" width="3" height="6" fill="#8dbb30"/>
<rect x="366" y="514" width="3" height="6" fill="#9aba2a"/>
<rect x="369" y="514" width="3" height="6" fill="#a7b925"/>
<rect x="372" y="514" width="3" height="6" fill="#b5b81f"/>
<rect x="375" y="514" width="3" height="6" fill="#c2b719"/>
<rect x="378" y="514" width="3" height="6" fill="#cfb513"/>
<rect x="381" y="514" width="3" height="6" fill="#ddb40e"/>
<rect x="384" y="514" width="3" height="6" fill="#eab308"/>
<rect x="387" y="514" width="3" height="6" fill="#ecad09"/>
<rect x="390" y="514" width="3" height="6" fill="#eda60b"/>
<rect x="393" y="514" width="3" height="6" fill="#eea00c"/>
<rect x="396" y="514" width="3" height="6" fill="#f0990e"/>
<rect x="399" y="514" width="3" height="6" fill="#f2930f"/>
<rect x="402" y="514" width="3" height="6" fill="#f38d10"/>
<rect x="405" y="514" width="3" height="6" fill="#f48612"/>
<rect x="408" y="514" width="3" height="6" fill="#f68013"/>
<rect x="411" y="514" width="3" height="6" fill="#f87915"/>
<rect x="414" y="514" width="3" height="6" fill="#f97316"/>
<rect x="417" y="514" width="3" height="6" fill="#f66b18"/>
<rect x="420" y="514" width="3" height="6" fill="#f36419"/>
<rect x="423" y="514" width="3" height="6" fill="#f05c1b"/>
<rect x="426" y="514" width="3" height="6" fill="#ed541c"/>
<rect x="429" y="514" width="3" height="6" fill="#ea4c1e"/>
<rect x="432" y="514" width="3" height="6" fill="#e84520"/>
<rect x="435" y="514" width="3" height="6" fill="#e53d21"/>
<rect x="438" y="514" width="3" height="6" fill="#e23523"/>
<rect x="441" y="514" width="3" height="6" fill="#df2e24"/>
<rect x="444" y="514" width="3" height="6" fill="#dc2626"/>
<text x="264" y="536" text-anchor="middle" class="lbl" font-size="10">-5°</text>
<text x="324" y="536" text-anchor="middle" class="lbl" font-size="10">15°</text>
<text x="384" y="536" text-anchor="middle" class="lbl" font-size="10">35°</text>
<text x="444" y="536" text-anchor="middle" class="lbl" font-size="10">55°</text>
<path d="M475,517 h34" class="pipe" stroke="#c4c7cc"/><text x="517" y="521" class="lbl" font-size="11" data-i18n="inactive">nieaktywna gałąź</text>
</svg>`;
const SVG_PORTRAIT = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="828" viewBox="0 0 420 828" font-family="Helvetica, Arial, sans-serif" font-size="13">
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
<rect class="bg" width="420" height="828" fill="#f1f3f4"/>
<defs><linearGradient id="hpbg" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#e3f0fd"/><stop offset=".48" stop-color="#ffffff"/><stop offset="1" stop-color="#fdebdc"/></linearGradient></defs>
<path d="M6,258 q0,-14 14,-14 H382 q14,0 14,14 v445 q0,14 -14,14 H20 q-14,0 -14,-14 Z" fill="url(#hpbg)" stroke="#5f6368" stroke-width="2"/>
<style>#val-heatstop{font-size:13px}.lbl{font-size:15px}.val{font-size:18px}.title{font-size:16px}.tag{font-size:13px}</style>
<g transform="translate(-9,-12)">
<g id="outdoor">
<circle cx="40" cy="38" r="14" fill="#fbbc04"/>
<path d="M30,62 a12,12 0 0 1 7,-21 a16,16 0 0 1 29,4 a10,10 0 0 1 2,20 h-34 a9,9 0 0 1 -4,-3 z" fill="#ffffff" stroke="#9aa0a6" stroke-width="1.5"/>
<text x="84" y="34" class="lbl" data-i18n="outdoor">Zewnętrzna</text>
<text id="val-outdoor" x="84" y="56" font-size="20" font-weight="bold" style="fill:#1f74e6">-3 °C</text>
</g>
<text id="val-heatstop" x="84" y="76" class="lbl" font-size="11"><tspan data-i18n="heatstop">stop CO</tspan> ≥ <tspan id="val-heatstop-temp">17 °C</tspan></text>
</g>
<rect class="box" x="5" y="77" width="163" height="151" rx="16" fill="#ffffff" stroke="#9aa0a6" stroke-width="1.5"/>
<rect id="lcd" x="16" y="87" width="141" height="47" rx="9" fill="#202124"/>
<g id="ic-room" transform="translate(24,98)" fill="#8ab4f8"><path d="M19 8C20.11 8 21 8.9 21 10V16.76C21.61 17.31 22 18.11 22 19C22 20.66 20.66 22 19 22C17.34 22 16 20.66 16 19C16 18.11 16.39 17.31 17 16.76V10C17 8.9 17.9 8 19 8M19 9C18.45 9 18 9.45 18 10V11H20V10C20 9.45 19.55 9 19 9M12 5.69L7 10.19V18H14.1L14 19L14.1 20H5V12H2L12 3L16.4 6.96C15.89 7.4 15.5 7.97 15.25 8.61L12 5.69Z"/></g>
<text id="val-room" class="val" x="102" y="120" text-anchor="middle" style="font-size:28px;fill:#8ab4f8">21.3°</text>
<g id="btn-sp-down"><circle cx="34" cy="167" r="23" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/>
<text class="val" x="34" y="175" text-anchor="middle" style="font-size:26px;fill:#1a73e8">−</text>
</g>
<g id="btn-sp-up"><circle cx="139" cy="167" r="23" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/>
<text class="val" x="139" y="175" text-anchor="middle" style="font-size:26px;fill:#1a73e8">+</text>
</g>
<text id="val-sp-sensor" class="val" x="87" y="173" text-anchor="middle" style="font-size:19px">21.5°</text>
<rect id="st-room-alarm" x="11" y="196" width="151" height="25" rx="12" fill="#e6f4ea"/>
<text id="st-room-alarm-text" class="val" x="86" y="214" text-anchor="middle" style="font-size:15px;fill:#137333">czujnik OK</text>
<g id="mode">
<circle id="ic-mode-bg" cx="38" cy="272" r="18" fill="#e8f0fe"/>
<g id="ic-mode" transform="translate(27.2,261.2) scale(0.9)" fill="#1a73e8">
<path id="ic-mode-off" d="M13,3H11V13H13V3M17.83,5.17L16.41,6.59C18.05,7.91 19,9.9 19,12A7,7 0 0,1 12,19C8.14,19 5,15.88 5,12C5,9.91 5.95,7.91 7.58,6.58L6.17,5.17C2.38,8.39 1.92,14.07 5.14,17.86C8.36,21.64 14.04,22.1 17.83,18.88C19.85,17.17 21,14.65 21,12C21,9.37 19.84,6.87 17.83,5.17Z" display="none"/>
<path id="ic-mode-auto" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z"/>
<path id="ic-mode-heatpump" d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M12.75 7.08C13.57 7.2 14.32 7.5 14.95 8L12.75 10.19V7.08M11.25 7.08V10.19L9.05 8C9.68 7.5 10.43 7.2 11.25 7.08M8 9.05L10.19 11.25H7.08C7.2 10.43 7.5 9.68 8 9.05M7.08 12.75H10.19L8 14.95C7.5 14.32 7.2 13.57 7.08 12.75M11.25 16.92C10.43 16.8 9.68 16.5 9.05 16L11.25 13.81V16.92M12 13C11.45 13 11 12.55 11 12S11.45 11 12 11 13 11.45 13 12 12.55 13 12 13M12.75 16.92V13.81L14.95 16C14.32 16.5 13.57 16.8 12.75 16.92M16 14.95L13.81 12.75H16.92C16.8 13.57 16.5 14.32 16 14.95M13.81 11.25L16 9.05C16.5 9.69 16.8 10.44 16.92 11.25H13.81Z" display="none"/>
<path id="ic-mode-heater" d="M19 17C20.21 17 22 16.2 22 14S20.21 11 19 11H17V9H19C21.2 9 22 7.21 22 6C22 3.8 20.21 3 19 3H17V2H16V3H8V2H7V3H2V5H7V7H5C3.79 7 2 7.8 2 10S3.79 13 5 13H7V15H5C3.79 15 2 15.8 2 18S3.79 21 5 21H7V22H8V21H16V22H17V21H22V19H17V17H19M19 13C19.45 13 20 13.19 20 14S19.45 15 19 15H17V13H19M16 11H8V9H16V11M19 5C19.45 5 20 5.2 20 6C20 6.45 19.81 7 19 7H17V5H19M8 5H16V7H8V5M5 11C4.55 11 4 10.81 4 10S4.55 9 5 9H7V11H5M8 13H16V15H8V13M5 19C4.55 19 4 18.81 4 18S4.55 17 5 17H7V19H5M16 19H8V17H16V19Z" display="none"/>
<path id="ic-mode-hotwater" d="M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z" display="none"/>
<path id="ic-mode-other" d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" display="none"/>
</g>
<text x="107" y="267" text-anchor="middle" class="lbl" font-size="11" data-i18n="mode">Tryb pracy</text>
<text id="val-mode" x="107" y="288" text-anchor="middle" class="val" font-size="17">Auto</text>
</g>
<g transform="translate(85,297) scale(1.17) translate(-85,0)">
<g id="activity" transform="translate(85,0)"><rect id="activity-bg" x="-60" width="120" height="24" rx="12" fill="#fff0dc"/>
<circle id="activity-dot" cx="-48" cy="12" r="3" fill="#994500"/>
<text id="activity-text" class="val" x="5" y="16" text-anchor="middle" style="font-size:12px">Grzanie CO</text>
</g>
</g>
<g transform="translate(20,652) scale(2.25)" style="color:#1a73e8" color="#1a73e8" opacity="0.18"><g transform="rotate(0 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(60 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(120 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(180 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(240 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(300 12 12)"><path d="M12,12 V2 M9,4.5 L12,7.5 L15,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g></g>
<g transform="translate(332,248) scale(2.1666666666666665)" style="color:#e8710a" color="#e8710a" opacity="0.17"><path d="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2Z" fill="currentColor"/></g>
<rect class="box" x="181" y="31" width="104" height="86" rx="8" fill="#ffffff" stroke="#dadce0"/>
<text x="233" y="23" text-anchor="middle" class="title" data-i18n="heating">CO</text>
<path id="pipe-floor" fill="none" stroke="url(#grad-floor)" stroke-width="5" stroke-linecap="round" d="M195,108 H264 a8.50,8.50 0 0 0 0,-17.00 H195 a8.50,8.50 0 0 1 0,-17.00 H264 a8.50,8.50 0 0 0 0,-17.00 H195 a8.50,8.50 0 0 1 0,-17.00 H264 H285"/><path id="flow-pipe-floor" class="flow liquid thin run" d="M195,108 H264 a8.50,8.50 0 0 0 0,-17.00 H195 a8.50,8.50 0 0 1 0,-17.00 H264 a8.50,8.50 0 0 0 0,-17.00 H195 a8.50,8.50 0 0 1 0,-17.00 H264 H285"/>
<path id="pipe-co-supply" class="pipe" stroke="#ef9f0c" d="M180,262 V138 H195 V108"/><path id="flow-pipe-co-supply" class="flow liquid run" d="M180,262 V138 H195 V108"/>
<path id="pipe-co-return" class="pipe" stroke="#d6b511" d="M285,40 H410 V234"/><path id="flow-pipe-co-return" class="flow liquid run" d="M285,40 H410 V234"/>
<path data-circuit="co" d="M-5,-5 L5,0 L-5,5" transform="translate(180,234) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="co-return" d="M-5,-5 L5,0 L-5,5" transform="translate(410,168) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path id="pipe-cwu-supply" class="pipe" stroke="#c4c7cc" d="M192,274 H322 V219"/><path id="flow-pipe-cwu-supply" class="flow liquid" d="M192,274 H322 V219"/>
<path id="pipe-cwu-return" class="pipe" stroke="#c4c7cc" d="M347,219 V234 H410"/><path id="flow-pipe-cwu-return" class="flow liquid" d="M347,219 V234 H410"/>
<g id="tank">
<rect class="box" x="302" y="112" width="90" height="107" rx="32" fill="#ffffff" stroke="#5f6368" stroke-width="2"/>
<rect id="fill-tank" x="305" y="115" width="84" height="101" rx="29" fill="#f05c1b" opacity="0.18"/>
<g id="pipe-cwu-coil" fill="none" stroke="#c4c7cc" stroke-width="3.5" stroke-linecap="round"><path d="M367,168.5 A20,6 0 0 0 327,174.0 M367,179.5 A20,6 0 0 0 327,185.0 M367,190.5 A20,6 0 0 0 327,196.0 M367,201.5 A20,6 0 0 0 327,207.0 " stroke-opacity="0.45"/><path d="M322,219 V157 Q322,163 327,163 M327,163 A20,6 0 0 0 367,168.5 M327,174 A20,6 0 0 0 367,179.5 M327,185 A20,6 0 0 0 367,190.5 M327,196 A20,6 0 0 0 367,201.5 M327,207 L347,214 V219"/></g>
<text class="val" x="347" y="133" text-anchor="middle" style="font-size:16px" data-i18n="hot_water">CWU</text>
<text id="val-t3" class="val" x="347" y="153" text-anchor="middle" style="font-size:19px">48 °C</text>
</g>
<path id="pipe-return" class="pipe" stroke="#d6b511" d="M410,234 V310 H260 V384"/><path id="flow-pipe-return" class="flow liquid run" d="M410,234 V310 H260 V384"/>
<path id="pipe-supply" class="pipe" stroke="#ef9f0c" d="M180,384 V286"/><path id="flow-pipe-supply" class="flow liquid run" d="M180,384 V286"/>
<path data-circuit="internal" d="M-5,-5 L5,0 L-5,5" transform="translate(306,310) rotate(180)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="dhw" d="M-5,-5 L5,0 L-5,5" transform="translate(292,274) rotate(0)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<g id="valve" transform="translate(180,274) rotate(-90)"><path d="M-12,-10 L0,0 L-12,10 Z" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><path id="st-valve-co" d="M12,-10 L0,0 L12,10 Z" fill="#ef9f0c" stroke="#5f6368" stroke-width="2"/><path id="st-valve-cwu" d="M-10,12 L0,0 L10,12 Z" fill="#ffffff" stroke="#5f6368" stroke-width="2"/></g>
<rect id="st-valve-bg" x="204" y="283" width="60" height="20" rx="10" fill="#fce8e6"/>
<text id="st-valve" x="234" y="297" text-anchor="middle" class="tag" fill="#c5221f">↑ CO</text>
<text x="244" y="264" text-anchor="middle" class="lbl" font-size="11" data-i18n="valve">zawór 3D</text>
<g id="supply-pump" transform="translate(260,335)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-supply-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text x="286" y="331" text-anchor="start" class="lbl" data-i18n="supply_pump">Pompa obiegu</text>
<text id="val-supply-pwm" x="286" y="349" text-anchor="start" class="val">40 %</text>
<g id="heater" transform="translate(180,324) rotate(90) translate(-662,-200)"><rect class="box" x="648" y="187" width="28" height="26" rx="5" fill="#ffffff" stroke="#5f6368" stroke-width="1.8"/><path id="st-heater-coil" d="M651,200 l3,-7 l3.5,14 l3.5,-14 l3.5,14 l3.5,-14 l3,7" fill="none" stroke="#9aa0a6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g>
<text id="val-aux" x="153" y="344" text-anchor="end" class="tag" font-size="12" style="fill:#80868b">0 kW</text>
<text id="val-t1" class="val" x="189" y="356" text-anchor="start" style="font-size:16px">↑38.2°</text>
<text id="val-t2" class="val" x="251" y="377" text-anchor="end" style="font-size:16px">33.5°↓</text>
<path id="ref-suction" class="ref" stroke="#2563eb" d="M290,633 H370 V545"/><path id="core-ref-suction" class="core" d="M290,633 H370 V545"/><path id="flow-ref-suction" class="flow gas run" d="M290,633 H370 V545" style="stroke:#2563eb"/>
<path id="ref-discharge" class="ref" stroke="#dc2626" d="M370,497 V409 H290"/><path id="core-ref-discharge" class="core" d="M370,497 V409 H290"/><path id="flow-ref-discharge" class="flow gas run" d="M370,497 V409 H290" style="stroke:#dc2626"/>
<path id="ref-liquid" class="ref" stroke="#d6b511" d="M150,409 H40 V505"/><path id="core-ref-liquid" class="core" d="M150,409 H40 V505"/><path id="flow-ref-liquid" class="flow gas run" d="M150,409 H40 V505" style="stroke:#d6b511"/>
<path id="ref-expanded" class="ref" stroke="#2563eb" d="M40,537 V633 H150"/><path id="core-ref-expanded" class="core" d="M40,537 V633 H150"/><path id="flow-ref-expanded" class="flow gas run" d="M40,537 V633 H150" style="stroke:#2563eb"/>
<path data-ref="ref-suction" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(330,633) rotate(0)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-suction" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(370,573) rotate(-90)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-discharge" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(370,469) rotate(-90)" fill="#dc2626" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-discharge" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(330,409) rotate(180)" fill="#dc2626" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-liquid" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(110,409) rotate(180)" fill="#d6b511" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-liquid" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(40,469) rotate(90)" fill="#d6b511" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-expanded" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(40,573) rotate(90)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path data-ref="ref-expanded" d="M-7,-9 L9,0 L-7,9 Z" transform="translate(110,633) rotate(0)" fill="#2563eb" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<g transform="translate(220,633) rotate(-90) translate(-350,-240)">
<rect id="evaporator" x="325" y="170" width="50" height="140" rx="10" fill="#0f9edb" fill-opacity="0.25" stroke="#5f6368" stroke-width="1.5"/>
<path id="coil-evaporator" d="M325,200 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H345 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H325" fill="none" stroke="#0f9edb" stroke-width="4" stroke-linejoin="round"/><path id="flow-coil-evaporator" class="flow liquid thin run" d="M325,200 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H345 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H358 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H325"/>
</g>
<g transform="translate(220,409) rotate(-90) translate(-590,-240)">
<rect id="condenser" x="565" y="170" width="50" height="140" rx="10" fill="#ef9f0c" fill-opacity="0.25" stroke="#5f6368" stroke-width="1.5"/>
<path id="coil-condenser" d="M615,200 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H595 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H615" fill="none" stroke="#ef9f0c" stroke-width="4" stroke-linejoin="round"/><path id="flow-coil-condenser" class="flow liquid thin rev run" d="M615,200 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H595 a13.333333333333334,13.333333333333334 0 0 1 0,26.67 H582 a13.333333333333334,13.333333333333334 0 0 0 0,26.67 H615"/>
</g>
<text x="24" y="521" transform="rotate(-90,24,521)" text-anchor="middle" class="lbl" style="font-size:13px" data-i18n="expansion_valve">zawór rozprężny</text>
<text class="lbl" x="144" y="454" text-anchor="middle" style="font-size:14px" data-i18n="condenser">skraplacz</text>
<text class="lbl" x="220" y="602" text-anchor="middle" style="font-size:14px" data-i18n="evaporator">parownik</text>
<g id="compressor" transform="translate(370,521)"><circle id="st-compressor-disc" r="24" fill="#7cb342" stroke="#ffffff" stroke-width="3"/><g id="compressor-fan" class="fan spin" fill="#ffffff"><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(45)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(135)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(225)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(270)"/><path d="M0,0 C3,-6 9,-12 4,-18 C0,-12 -3,-6 0,0 Z" transform="rotate(315)"/><circle r="3.5" fill="#ffffff"/></g></g>
<g id="expansion-valve" transform="translate(40,521) rotate(90)"><rect x="-16" y="-9" width="32" height="18" rx="4" fill="#e8eaed" stroke="#5f6368" stroke-width="1.5"/><path d="M-9,-9 V9 M9,-9 V9" stroke="#9aa0a6"/></g>
<text id="st-compressor" class="val" x="260" y="454" text-anchor="middle" style="font-size:14px;fill:#137333">SPRĘŻARKA ON</text>
<text id="val-hot-gas" x="331" y="399" text-anchor="middle" class="val" style="fill:#dc2626">72 °C</text>
<rect class="box" id="target-panel" x="62" y="462" width="280" height="124" rx="12" fill="#ffffff" fill-opacity=".92" stroke="#dadce0"/>
<path d="M150,471 v50 M236,471 v50" stroke="#dadce0"/>
<text class="lbl" x="106" y="482" text-anchor="middle" style="font-size:15px" data-i18n="integral">Integral</text>
<text id="val-integral" class="val" x="106" y="504" text-anchor="middle" style="font-size:21px">-120</text>
<text class="lbl" x="106" y="522" text-anchor="middle" style="font-size:14px">°C·min</text>
<text class="lbl" x="193" y="482" text-anchor="middle" style="font-size:15px" data-i18n="supply">Zasilanie</text>
<text id="val-target-now" class="val" x="193" y="504" text-anchor="middle" style="font-size:21px">38.2</text>
<text class="lbl" x="193" y="522" text-anchor="middle" style="font-size:14px">°C (T1)</text>
<text class="lbl" x="290" y="482" text-anchor="middle" style="font-size:15px" data-i18n="target">Zadana CO</text>
<text id="val-target" class="val" x="290" y="504" text-anchor="middle" style="font-size:21px">39.0</text>
<text class="lbl" x="290" y="522" text-anchor="middle" style="font-size:14px">°C</text>
<circle id="comparison-bg" cx="236" cy="498" r="11" fill="#ffffff"/>
<text id="comparison" class="val" x="236" y="504" text-anchor="middle" style="font-size:20px;fill:#c65900">»</text>
<path id="metrics-rule" d="M70,530 h264" stroke="#dadce0"/>
<path id="power-rule" d="M182,538 v40" stroke="#dadce0"/>
<g id="row-current">
<g transform="translate(70,547) scale(0.875)" style="color:#1a73e8" color="#1a73e8" opacity="1"><path d="M2,12 C5,2 9,2 12,12 S19,22 22,12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></g>
<text class="lbl" x="131" y="551" text-anchor="middle" style="font-size:15px" data-i18n="current">Prąd</text>
<text id="val-current" class="val" x="131" y="574" text-anchor="middle" style="font-size:19px">6.2 A</text>
</g><g id="row-power">
<g transform="translate(190,547) scale(0.875)" style="color:#1a73e8" color="#1a73e8" opacity="1"><path d="M7,2V13H10V22L17,10H13L17,2H7Z" fill="currentColor"/></g>
<text id="lbl-power" class="lbl" x="270" y="548" text-anchor="middle" style="font-size:15px" data-i18n="power">Pobór mocy</text>
<text id="val-power" class="val" x="270" y="569" text-anchor="middle" style="font-size:19px">1.85 kW</text>
<rect id="power-track" x="218" y="575" width="104" height="6" rx="3" fill="#dadce0"/>
<rect id="power-bar" x="218" y="575" width="64.1" height="6" rx="3" fill="#1a73e8"/>
</g>
<rect x="10" y="773" width="400" height="45" rx="6" fill="url(#soil)"/>
<rect x="10" y="767" width="400" height="8" fill="#34a853"/>
<text x="284" y="799" class="title" style="fill:#ffffff" data-i18n="ground">Dolne źródło</text>
<path id="pipe-borehole-up" class="pipe" stroke="#0f9edb" d="M260,792 Q220,816 180,792 V773"/><path id="flow-pipe-borehole-up" class="flow liquid run" d="M260,792 Q220,816 180,792 V773"/>
<path id="pipe-borehole-down" class="pipe" stroke="#1a81e3" d="M260,773 V792"/><path id="flow-pipe-borehole-down" class="flow liquid run" d="M260,773 V792"/>
<path id="pipe-brine-in" class="pipe" stroke="#0f9edb" d="M180,773 V658"/><path id="flow-pipe-brine-in" class="flow liquid run" d="M180,773 V658"/>
<path id="pipe-brine-out" class="pipe" stroke="#1a81e3" d="M260,658 V773"/><path id="flow-pipe-brine-out" class="flow liquid run" d="M260,658 V773"/>
<path data-circuit="brine-in" d="M-5,-5 L5,0 L-5,5" transform="translate(180,783) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-out" d="M-5,-5 L5,0 L-5,5" transform="translate(260,783) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-in" d="M-5,-5 L5,0 L-5,5" transform="translate(180,739) rotate(-90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path data-circuit="brine-out" d="M-5,-5 L5,0 L-5,5" transform="translate(260,692) rotate(90)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<g id="brine-pump" transform="translate(180,692)"><circle r="19" fill="#ffffff" stroke="#5f6368" stroke-width="2"/><g id="st-brine-pump" class="impeller spin" fill="#1a73e8"><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(0)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(90)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(180)"/><path d="M0,0 C6,-2 10,-8 9,-14 C4,-12 1,-6 0,0 Z" transform="rotate(270)"/><circle r="3" fill="#ffffff" stroke="#5f6368"/></g></g>
<text x="154" y="688" text-anchor="end" class="lbl" data-i18n="brine_pump">Pompa DŹ</text>
<text id="val-brine-pwm" x="154" y="706" text-anchor="end" class="val">65 %</text>
<text x="154" y="736" text-anchor="end" class="lbl" data-i18n="brine_in">DŹ wejście</text>
<text id="val-brine-in" x="154" y="755" text-anchor="end" class="val" style="fill:#006a99">2.1 °C</text>
<text x="280" y="736" class="lbl" data-i18n="brine_out">DŹ wyjście</text>
<text id="val-brine-out" x="280" y="755" class="val" style="fill:#075fa9">-1.4 °C</text>
</svg>`;
// Below this card width (px) the portrait drawing is used (layout: auto).
const PORTRAIT_BELOW = 700;
const LAYOUTS = ["auto", "landscape", "portrait"];

const I18N = {
  pl: {
    short_mode: "Tryb pracy", short_heatpump: "Tylko PC", short_hotwater: "Tylko CWU", short_heater: "Grzałki",
    supply: "Zasilanie", target: "Zadana CO", system_pump: "Pompa systemu", buffer: "Bufor", pump: "Pompa", system: "systemu",
    running_co: "Grzanie CO", running_dhw: "Grzanie CWU", circulating: "Obieg z bufora", idle: "Postój", circulation: "Obieg",
    details: "Legenda i szczegóły", pipes: "T1 ↑ zasilanie · T2 ↓ powrót · T3 CWU", transmit: "Nadawanie",
    outdoor: "Zewnętrzna", heatstop: "stop CO", ground: "Dolne źródło", brine_pump: "Pompa DŹ", brine_in: "DŹ wejście",
    brine_out: "DŹ wyjście", heat_pump: "Pompa ciepła", evaporator: "parownik", condenser: "skraplacz",
    expansion_valve: "zawór rozprężny", hot_gas: "Gorący gaz", current: "Prąd", integral: "Integral",
    supply_target: "Zasilanie zadana", aux_heaters: "grzałki", supply_pump: "Pompa obiegu", valve: "zawór 3D",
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
    short_mode: "Mode", short_heatpump: "HP only", short_hotwater: "DHW only", short_heater: "Heaters",
    supply: "Supply", target: "Heat target", system_pump: "System pump", buffer: "Buffer", pump: "System", system: "pump",
    running_co: "Heating", running_dhw: "Heating DHW", circulating: "Buffer flow", idle: "Idle", circulation: "Circulation",
    details: "Legend and details", pipes: "T1 ↑ supply · T2 ↓ return · T3 DHW", transmit: "Transmission",
    outdoor: "Outdoor", heatstop: "heat stop", ground: "Ground loop", brine_pump: "Brine pump", brine_in: "Brine in",
    brine_out: "Brine out", heat_pump: "Heat pump", evaporator: "evaporator", condenser: "condenser",
    expansion_valve: "expansion valve", hot_gas: "Hot gas", current: "Current", integral: "Integral",
    supply_target: "Supply target", aux_heaters: "aux heaters", supply_pump: "Circ. pump", valve: "3-way valve",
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
  "system_pump", "buffer_temperature", "hotwater_production", "hotwater", "room_temperature", "setpoint", "indoor_target", "fallback_setpoint",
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
  ["heating_side", ["supply", "return", "supply_pump", "supply_pump_speed", "system_pump", "buffer_temperature", "hotwater_production", "hotwater"]],
  ["room", ["room_temperature", "setpoint", "indoor_target", "fallback_setpoint", "room_factor", "transmit"]],
  ["alarms", ["alarm", "alarm_high_pressure", "alarm_low_pressure", "alarm_motor_breaker", "alarm_brine_flow",
    "alarm_brine_temperature", "alarm_outdoor_sensor", "alarm_supply_sensor", "alarm_return_sensor",
    "alarm_hotwater_sensor", "alarm_indoor_sensor", "alarm_phase_order", "alarm_overheating"]],
];
const BINARY_KEYS = ["system_pump", "brine_pump", "compressor", "aux_3kw", "aux_6kw", "supply_pump", "hotwater_production",
  "alarm_indoor_sensor", "transmit", ...ALARM_KEYS];
const EDITOR_LABELS = {
  pl: {
    title: "Tytuł", language: "Język", layout: "Układ rysunku", entities: "Encje", device: "Urządzenie ESPHome (automatyczny dobór encji)", ground: "Dolne źródło", heat_pump: "Pompa ciepła",
    heating_side: "CO / CWU", room: "Czujnik pokojowy", alarms: "Alarms", outdoor: "Temperatura zewnętrzna",
    heatstop: "Stop grzania CO (Heatstop)",
    brine_in: "DŹ wejście", brine_out: "DŹ wyjście", brine_pump: "Pompa DŹ (włączona)",
    brine_pump_speed: "Pompa DŹ (moc %)", compressor: "Sprężarka (włączona)", hot_gas: "Gorący gaz",
    current: "Prąd", aux_3kw: "Grzałka 3 kW", aux_6kw: "Grzałka 6 kW", integral: "Integral",
    show_buffer: "Pokaż bufor i dodatkową pompę obiegową",
    system_pump: "Pompa systemu (wł./wył.)", buffer_temperature: "Temperatura bufora",
    supply_target: "Zasilanie zadana", supply: "Zasilanie T1", return: "Powrót T2",
    supply_pump: "Pompa obiegu (sygnał zapasowy)", supply_pump_speed: "Pompa obiegu (obroty %)",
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
    show_buffer: "Show buffer tank and additional circulation pump",
    system_pump: "System pump (on/off)", buffer_temperature: "Buffer temperature",
    supply_target: "Supply target", supply: "Supply T1", return: "Return T2",
    supply_pump: "Circulation pump (on/off fallback)", supply_pump_speed: "Circulation pump (speed %)",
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
const BUFFER_KEYS = ["system_pump", "buffer_temperature"];
const EXTERNAL_KEYS = ["power", ...BUFFER_KEYS];

function showBuffer(config) {
  // Honour configurations written before the explicit checkbox was added.
  return config.show_buffer ?? !!config.entities?.system_pump;
}

// The list is limited to the chosen device's entities, plus the one already set: an entity outside the list would
// show as "unknown entity selected" in HA's picker.
function entitySelector(key, include, current) {
  const domain = BINARY_KEYS.includes(key) ? BINARIES : key === "mode" ? [...SELECTS, "sensor"]
    : key === "setpoint" ? ["number", "input_number"] : SENSORS;
  if (!include || !include.length || EXTERNAL_KEYS.includes(key)) return { entity: { domain } };
  const ids = current && !include.includes(current) ? [...include, current] : include;
  return { entity: { domain, include_entities: ids } };
}

function editorSchema(lang, deviceEntities, entities = {}, buffered = false) {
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
        schema: keys.filter((key) => buffered || !BUFFER_KEYS.includes(key))
          .map((key) => ({ name: key, selector: entitySelector(key, deviceEntities, entities[key]) })),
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
  supply_target: ["i18n:target", "val-target"],
  system_pump: ["system"],
  buffer_temperature: ["buffer"],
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
// Pumps prefer a valid speed reading. A missing binary sensor can also fall back to the speed entity.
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
  svg .core { stroke: #fff; }
  svg .panel { fill: var(--secondary-background-color, #f8f9fa); }
  svg .lbl { fill: var(--secondary-text-color, #5f6368); }
  svg .val, svg .title { fill: var(--primary-text-color, #202124); }
  svg #power-track { fill: var(--divider-color, #dadce0); }
  svg.dark #hpbg stop:first-child { stop-color: #162f49; }
  svg.dark #hpbg stop:last-child { stop-color: #452e25; }
  svg.dark #hpbg stop:not(:first-child):not(:last-child) { stop-color: #242b33; }
  svg.dark .box { stroke: #84909f; }
  svg.dark [id$="-pump"] > circle { fill: #242b33; stroke: #bac4d0; }
  svg.dark #comparison-bg { fill: #242b33; }
  svg.dark #target-panel { fill: #242b33; stroke: #485260; }
  svg.dark .lbl { fill: #bac4d0; }
  svg #val-mode { font-weight: bold; }
  svg.portrait #st-valve { font-size: 11px; }
  svg.portrait #val-outdoor { font-size: 19px; }
  details { font-size: 14px; padding: 4px; color: var(--secondary-text-color); }
  summary { cursor: pointer; padding: 8px; color: var(--primary-color, #1976d2); }
  details button { background: transparent; color: inherit; border: 0; font: inherit; cursor: pointer;
    display: flex; justify-content: space-between; width: 100%; padding: 10px 4px; }
  details i { display: inline-block; width: 95px; height: 8px;
    background: linear-gradient(90deg, #2563eb, #06b6d4, #22c55e, #eab308, #f97316, #dc2626); }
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
    if (config.show_buffer !== undefined && typeof config.show_buffer !== "boolean")
      throw new Error("show_buffer: must be true or false");
    if (config.animation !== undefined && typeof config.animation !== "boolean")
      throw new Error("animation: must be true or false");
    this._config = config;
    this._ents = config.entities;
    this._detectedFor = undefined;
    if (this._root) { this._build(); this._update(); }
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
    const portrait = this._layout === "portrait";
    const buffered = showBuffer(this._config);
    this._buffered = buffered;
    const svg = portrait ? (buffered ? SVG_PORTRAIT_BUFFER : SVG_PORTRAIT) : (buffered ? SVG_BUFFER : SVG);
    this._root.innerHTML = `<style>${STYLE}</style><ha-card>${title}
      <div id="alarm-banner"><svg viewBox="0 0 24 24"><path d="M13 14H11V9H13M13 18H11V16H13M1 21H23L12 2L1 21Z"/></svg><span id="alarm-text"></span></div>
      ${svg}</ha-card>`;
    if (portrait) this._buildDetails();
    // the banner carries an icon <svg> of its own, so the drawing is the direct child of <ha-card>
    this._svg = this._root.querySelector("ha-card > svg");
    this._svg.classList.toggle("portrait", this._layout === "portrait");
    this._svg.classList.toggle("still", this._config.animation === false);
    this._svg.removeAttribute("width");
    this._svg.removeAttribute("height");
    this._panel();
    for (const el of this._svg.querySelectorAll("[data-i18n]")) el.textContent = this._t(el.dataset.i18n);
    if (portrait && !buffered) this._svg.querySelector('[data-i18n="mode"]').textContent = this._t("short_mode");
    this._hitsDone = false;
    this._lastStates = undefined;
    this._el("btn-sp-down").addEventListener("click", () => this._stepSetpoint(-1));
    this._el("btn-sp-up").addEventListener("click", () => this._stepSetpoint(1));
    this._root.getElementById("alarm-banner").addEventListener("click", () => this._moreInfo(this._alarmKey));
  }

  _buildDetails() {
    const details = document.createElement("details");
    details.innerHTML = `<summary>${this._t("details")}</summary>
      <div>−5 °C <i></i> 55 °C · ━ ${this._t("inactive")}</div><p>${this._t("pipes")}</p>`;
    for (const [key, label] of [["indoor_target", "active_target"], ["fallback_setpoint", "fallback_target"],
      ["room_factor", "room_factor"], ["transmit", "transmit"]]) {
      if (!this._ents[key]) continue;
      const button = document.createElement("button");
      button.innerHTML = `${this._t(label)}<b id="detail-${key}"></b>`;
      button.addEventListener("click", () => this._moreInfo(key));
      details.appendChild(button);
    }
    this._root.querySelector("ha-card").appendChild(details);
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
    // Disconnected readings must not create one giant rectangle over the intervening controls.
    const groups = [...Object.entries(CLICK_GROUPS), ["supply", ["i18n:supply", "val-target-now"]],
      ["compressor", ["st-compressor"]]];
    for (const [key, refs] of groups) {
      const speed = CLICK_FALLBACK[key];
      const preferSpeed = key.endsWith("_pump") && speed && Number.isFinite(this._num(speed));
      const entityKey = preferSpeed ? speed : this._ents[key] ? key : speed;
      if (!entityKey || !this._ents[entityKey]) continue;
      let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
      for (const ref of refs) {
        const el = ref.startsWith("i18n:")
          ? this._svg.querySelector(`[data-i18n="${ref.slice(5)}"]`)
          : this._el(ref);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        for (const [px, py] of [[r.left, r.top], [r.right, r.bottom]]) {
          const pt = new DOMPoint(px, py).matrixTransform(inv);
          x1 = Math.min(x1, pt.x); y1 = Math.min(y1, pt.y); x2 = Math.max(x2, pt.x); y2 = Math.max(y2, pt.y);
        }
      }
      if (!Number.isFinite(x1)) continue;
      const pad = this._layout === "portrait" ? 1 : 3;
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
    if (el) el.style.stroke = color === OFF && this._dark ? "#596370" : color;
    this._flow(id, flowing);
    const flow = id.startsWith("ref-") && this._el(`flow-${id}`);
    if (flow) {
      flow.style.stroke = color;
      this._el(`core-${id}`).style.display = flowing ? "" : "none";
      for (const arrow of this._svg.querySelectorAll(`[data-ref="${id}"]`)) {
        arrow.style.display = flowing ? "" : "none";
        arrow.style.fill = color;
      }
    }
  }

  _flow(id, on) {
    const el = this._el(`flow-${id}`);
    if (el) el.classList.toggle("run", !!on);
  }

  _fill(id, color) {
    const el = this._el(id);
    if (el) el.style.fill = color;
  }

  _arrows(circuit, active) {
    for (const el of this._svg.querySelectorAll(`[data-circuit="${circuit}"]`)) {
      el.style.display = active ? "" : "none";
    }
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
    this._text(id, this._fmt(t, decimals, suffix), this._ink(t));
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

  // A binary contact can describe a different pump. Zero is also a valid speed.
  _pumpOn(binKey, speedKey) {
    const speed = this._num(speedKey);
    return Number.isFinite(speed) ? speed > 0 : this._on(binKey);
  }

  _ink(t) {
    if (!Number.isFinite(t)) return "";
    if (t < 10) return this._dark ? "#75dbff" : "#0768a0";
    if (t < 25) return this._dark ? "#86dfbc" : "#137353";
    if (t < 45) return this._dark ? "#ffc266" : "#915100";
    return this._dark ? "#ff9c77" : "#ab3a0c";
  }

  _fitText(id, maxWidth) {
    const label = this._el(id);
    if (!label || label.dataset.fitted === label.textContent) return;
    label.removeAttribute("textLength");
    const width = label.getComputedTextLength();
    if (!width) return;
    if (width > maxWidth) {
      label.setAttribute("lengthAdjust", "spacingAndGlyphs");
      label.setAttribute("textLength", maxWidth);
    }
    label.dataset.fitted = label.textContent;
  }

  _panel() {
    const current = !!this._ents.current;
    const power = !!this._ents.power;
    const phone = this._layout === "portrait";
    const row = this._el("row-current");
    const watts = this._el("row-power");
    row.style.display = current ? "" : "none";
    watts.style.display = power ? "" : "none";
    if (phone) {
      this._el("metrics-rule").style.display = current || power ? "" : "none";
      this._el("power-rule").style.display = current && power ? "" : "none";
      this._el("target-panel").setAttribute("height", current || power ? 124 : 68);
      row.setAttribute("transform", power ? "" : "translate(80,0)");
      watts.setAttribute("transform", current ? "" : "translate(-60,0)");
    } else {
      const offset = (current ? 0 : 36) + (power ? 0 : 54);
      this._el("metrics").setAttribute("transform", `translate(${offset},0)`);
      row.setAttribute("transform", `translate(${offset},0)`);
      watts.setAttribute("transform", `translate(${current ? 0 : -36},0)`);
    }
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
    const speedSources = ["brine_pump_speed", "supply_pump_speed"]
      .map((key) => Number.isFinite(this._num(key))).join();
    if (speedSources !== this._speedSources) {
      this._speedSources = speedSources;
      this._el("hit-layer")?.remove();
      this._hitsDone = false;
    }
    if (!this._hitsDone) requestAnimationFrame(() => this._addHitAreas());

    this._dark = dark;
    this._svg.classList.toggle("dark", dark);
    const phone = this._layout === "portrait";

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

    const bo = this._updateBrine();
    const comp = this._on("compressor");
    const kw = (this._on("aux_3kw") ? 3 : 0) + (this._on("aux_6kw") ? 6 : 0);
    const t1 = this._num("supply");
    const t2 = this._num("return");
    this._updateHeatPump(comp, kw, bo, t1, t2);
    this._updateMode();
    this._updateHeating(comp, kw, t1, t2);
    this._updateRoom();
    this._updateAlarms();
    this._fitText("val-mode", phone ? (this._buffered ? 136 : 98) : 140);
    this._fitText("val-t1", phone ? 51 : 83);
    this._fitText("val-t2", phone ? 61 : 83);
    this._fitText("val-buffer", phone ? 94 : 64);
    this._fitText("val-power", phone ? 114 : 73);
    this._fitText("val-current", phone ? 82 : 40);
    this._fitText("val-integral", phone ? 78 : 53);
    this._fitText("st-room-alarm-text", phone ? 143 : 98);
    this._fitText("val-hot-gas", phone ? 74 : 85);
    this._fitText("val-heatstop", phone ? 99 : 145);
  }

  _updateBrine() {
    const dark = this._dark;
    const brineOn = this._pumpOn("brine_pump", "brine_pump_speed");
    const bi = this._temp("brine_in", "val-brine-in");
    const bo = this._temp("brine_out", "val-brine-out");
    const biCol = brineOn === false ? OFF : tcol(bi);
    const boCol = brineOn === false ? OFF : tcol(bo);
    for (const id of ["pipe-brine-in", "pipe-borehole-up", "coil-evaporator"]) this._stroke(id, biCol);
    for (const id of ["pipe-brine-out", "pipe-borehole-down"]) this._stroke(id, boCol);
    this._arrows("brine-in", biCol !== OFF);
    this._arrows("brine-out", boCol !== OFF);
    this._fill("evaporator", tcol(bi));
    this._text("val-brine-pwm", this._fmt(this._num("brine_pump_speed"), 0, " %"));
    this._fill("st-brine-pump", brineOn ? (dark ? "#71b4ff" : "#1a73e8") : "#9aa0a6");
    this._spin("st-brine-pump", brineOn);

    return bo;
  }

  _updateHeatPump(comp, kw, bo, t1, t2) {
    const dark = this._dark;
    const phone = this._layout === "portrait";
    const hotGas = this._num("hot_gas");
    this._fill("st-compressor-disc", comp ? "#7cb342" : "#bdc1c6");
    this._spin("compressor-fan", comp);
    this._text("st-compressor", this._t(comp ? "compressor_on" : "compressor_off"),
      comp ? (dark ? "#8fe6ae" : "#137333") : "var(--secondary-text-color, #5f6368)");
    this._fill("st-compressor-bg", comp ? (dark ? "#193e32" : "#e6f4ea") : CHIP_OFF);
    this._stroke("ref-suction", comp ? tcol(bo - 4) : OFF);
    this._stroke("ref-discharge", comp ? tcol(hotGas) : OFF);
    this._stroke("ref-liquid", comp ? tcol(t2) : OFF);
    this._stroke("ref-expanded", comp ? tcol(bo - 8) : OFF);
    this._text("val-hot-gas", this._fmt(hotGas, 0, " °C"), this._ink(hotGas));
    this._text("val-current", this._fmt(this._num("current"), 1, phone ? " A" : ""));
    // aux heaters: total power of the stages that are on
    const auxKnown = this._state("aux_3kw") || this._state("aux_6kw");
    this._text("val-aux", auxKnown ? `${kw} kW` : "—", kw ? (dark ? "#ff9c77" : "#c5221f") : "var(--secondary-text-color, #80868b)");
    this._stroke("st-heater-coil", kw ? "#ea4335" : "#9aa0a6");
    const integral = this._num("integral");
    this._text("val-integral", this._fmt(integral, 0, ""));
    this._text("val-target-now", this._fmt(t1, 1, ""), this._ink(t1));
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
    this._text("val-power", this._fmt(power, 2, " kW"), over ? (dark ? "#ff9c77" : "#c5221f") : "");
  }

  _updateMode() {
    const phone = this._layout === "portrait";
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
    const inlineMode = phone && !this._buffered;
    const compactMode = inlineMode && ["heatpump", "heater", "hotwater"].includes(mode);
    const modeLabel = mode === "other" ? modeSt?.state : this._t(`${compactMode ? "short" : "mode"}_${mode}`);
    this._text("val-mode", modeLive ? modeLabel : "—");
  }

  _updateHeating(comp, kw, t1, t2) {
    const dark = this._dark;
    const phone = this._layout === "portrait";
    // heating / DHW side
    const dhw = this._on("hotwater_production") === true;
    const supplyOn = this._pumpOn("supply_pump", "supply_pump_speed");
    const heating = !dhw && supplyOn !== false && !!(comp || kw);
    const target = this._num("supply_target");
    this._text("val-target", this._fmt(target, 1, ""), heating ? this._ink(target) : "var(--secondary-text-color, #69717c)");
    const compare = heating && Number.isFinite(t1) && Number.isFinite(target);
    this._el("comparison").style.visibility = compare ? "" : "hidden";
    if (phone) this._el("comparison-bg").style.visibility = compare ? "" : "hidden";
    this._fill("comparison", t1 < target ? (dark ? "#ffad5c" : "#c65900") : "var(--secondary-text-color, #69717c)");
    this._text("val-t1", (phone && Number.isFinite(t1) ? "↑" : "") + this._fmt(t1, 1, phone ? "°" : " °C"), this._ink(t1));
    this._text("val-t2", this._fmt(t2, 1, phone ? "°↓" : " °C"), this._ink(t2));
    const hot = supplyOn === false ? OFF : tcol(t1);
    const ret = supplyOn === false ? OFF : tcol(t2);
    this._stroke("pipe-supply", hot);
    this._stroke("pipe-return", ret);
    this._stroke("coil-condenser", hot);
    this._fill("condenser", tcol(t1));
    this._stroke("pipe-co-supply", dhw ? OFF : hot);
    this._stroke("pipe-co-return", dhw ? OFF : ret);
    this._stroke("pipe-cwu-supply", dhw ? hot : OFF);
    this._stroke("pipe-cwu-return", dhw ? ret : OFF);
    this._stroke("pipe-cwu-coil", dhw ? hot : OFF);
    const buffered = this._buffered;
    const system = buffered ? this._on("system_pump") : undefined;
    const buffer = this._num("buffer_temperature");
    const measured = Number.isFinite(buffer);
    const floorOn = buffered ? system === true : !dhw && supplyOn !== false;
    const floorIn = floorOn ? tcol(buffered && measured ? buffer : t1) : OFF;
    const floorOut = floorOn ? tcol(t2) : OFF;
    if (buffered) {
      this._el("buffer-in").setAttribute("stop-color", tcol(measured ? buffer : t1));
      this._el("buffer-out").setAttribute("stop-color", tcol(measured ? buffer : t2));
      this._el("lbl-buffer").setAttribute("dy", this._ents.buffer_temperature ? -10 : 0);
      this._text("val-buffer", this._ents.buffer_temperature ? this._fmt(buffer, 1, " °C") : "", this._ink(buffer));
      this._spin("st-system-pump", system);
      this._fill("st-system-pump", system ? (dark ? "#71b4ff" : "#1a73e8") : "#9aa0a6");
      this._text("val-system", system === undefined ? "—" : system ? "ON" : "OFF",
        system ? "" : "var(--secondary-text-color, #69717c)");
      this._stroke("pipe-sys-supply", floorIn);
      this._stroke("pipe-sys-return", floorOut);
    }
    for (const [end, color] of [["in", floorIn], ["out", floorOut]]) {
      this._el(`grad-floor-${end}`).setAttribute("stop-color", dark && color === OFF ? "#596370" : color);
    }
    this._flow("pipe-floor", floorOn && floorIn !== OFF);
    this._arrows("internal", ret !== OFF);
    this._arrows("co", !dhw && hot !== OFF);
    this._arrows("co-return", !dhw && ret !== OFF);
    this._arrows("dhw", dhw && hot !== OFF);
    this._arrows("system", system && floorIn !== OFF);
    this._arrows("system-return", system && floorOut !== OFF);
    const unknown = !dhw && !heating && !system && !supplyOn &&
      (supplyOn === undefined || (buffered && system === undefined));
    const activity = unknown ? null : dhw ? "running_dhw" : heating ? "running_co" : system ? "circulating"
      : supplyOn ? "circulation" : "idle";
    const [ink, bg] = dhw ? ["#1359a8", "#e8f0fe"] : heating ? ["#994500", "#fff0dc"]
      : system || supplyOn ? ["#12634a", "#e1f4ec"] : ["#5f6368", "#f1f3f4"];
    this._fill("activity-dot", ink);
    this._fill("activity-bg", bg);
    this._text("activity-text", activity ? this._t(activity) : "—", ink);
    this._fill("st-valve-co", dhw ? "var(--card-background-color, #fff)" : hot);
    this._fill("st-valve-cwu", dhw ? hot : "var(--card-background-color, #fff)");
    // the arrow points where the water goes in the drawing: CO right / CWU down, or CO up / CWU right in portrait
    const arrow = this._layout === "portrait" ? (dhw ? "→" : "↑") : (dhw ? "↓" : "→");
    this._text("st-valve", `${arrow} ${this._t(dhw ? "hot_water" : "heating")}`, dhw ? "#1a73e8" : "#c5221f");
    this._fill("st-valve-bg", dhw ? "#e8f0fe" : "#fce8e6");
    this._text("val-supply-pwm", this._fmt(this._num("supply_pump_speed"), 0, " %"));
    this._fill("st-supply-pump", supplyOn ? (dark ? "#71b4ff" : "#1a73e8") : "#9aa0a6");
    this._spin("st-supply-pump", supplyOn);
    const t3 = this._num("hotwater");
    this._text("val-t3", this._fmt(t3, 0, " °C"), this._ink(t3));
    this._fill("fill-tank", tcol(t3));
  }

  _updateRoom() {
    const dark = this._dark;
    const phone = this._layout === "portrait";
    const lcdText = "#8ab4f8";
    this._fill("lcd", dark ? "#10161d" : "#202124");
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

    if (phone) {
      for (const [key, value] of Object.entries({
        indoor_target: this._fmt(this._num("indoor_target"), 1, " °C"),
        fallback_setpoint: this._fmt(fb, 1, " °C"), room_factor: this._fmt(factor, 0, ""),
        transmit: this._on("transmit") === undefined ? "—" : txOff ? "OFF" : "ON",
      })) {
        const el = this._root.getElementById(`detail-${key}`);
        if (el) {
          el.textContent = value;
          el.style.color = key === "fallback_setpoint" && unused ? "var(--primary-color, #1976d2)" : "";
        }
      }
    }
  }

  _updateAlarms() {
    const dark = this._dark;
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
  static schema(lang, deviceEntities, entities, buffered) {
    return editorSchema(lang, deviceEntities, entities, buffered);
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
      const label = document.createElement("label");
      label.style.cssText = "display:flex;align-items:center;gap:10px;min-height:48px;cursor:pointer";
      this._bufferCheckbox = document.createElement("input");
      this._bufferCheckbox.type = "checkbox";
      this._bufferCheckbox.name = "show_buffer";
      this._bufferCheckbox.style.cssText = "width:20px;height:20px;accent-color:var(--primary-color);cursor:pointer";
      this._bufferLabel = document.createElement("span");
      label.append(this._bufferCheckbox, this._bufferLabel);
      this._bufferCheckbox.addEventListener("change", () => {
        this._changed({ ...this._config, show_buffer: this._bufferCheckbox.checked });
      });
      this.appendChild(label);
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => this._changed({ ...ev.detail.value, show_buffer: this._bufferCheckbox.checked }));
      this.appendChild(this._form);
    }
    this._fillMissing();
    const lang = langOf(this._hass);
    const buffered = showBuffer(this._config);
    this._bufferCheckbox.checked = buffered;
    this._bufferLabel.textContent = EDITOR_LABELS[lang].show_buffer;
    this._form.hass = this._hass;
    this._form.computeLabel = (schema) => EDITOR_LABELS[lang][schema.name] || schema.name;
    this._form.data = { ...this._config, animation: this._config.animation !== false };
    this._form.schema = editorSchema(lang, deviceEntityIds(this._hass, this._config.device), this._config.entities, buffered);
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
    const picked = { ...value.entities };
    // Hidden pickers may be absent from the ha-form event. Preserve both assignments.
    if (!showBuffer(value)) {
      for (const key of BUFFER_KEYS) {
        if (key in prev.entities) picked[key] = prev.entities[key];
      }
    }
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
