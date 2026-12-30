/*
 * Thermia heat pump card for Home Assistant.
 * Draws the heat pump (ground loop, refrigerant circuit, heating/DHW side, room sensor) and colours pipes by
 * temperature. Source: src/card.js + generated SVGs, built into dist/ by build.py.
 */

const CARD_VERSION = "__VERSION__";
const SVG_BUFFER = `__SVG_BUFFER__`;
const SVG_PORTRAIT_BUFFER = `__SVG_PORTRAIT_BUFFER__`;
const SVG = `__SVG__`;
const SVG_PORTRAIT = `__SVG_PORTRAIT__`;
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
