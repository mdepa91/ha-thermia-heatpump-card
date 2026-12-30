# Thermia heat pump card

**English** | [Polski](README.pl.md)

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/mdepa91)

A Home Assistant Lovelace card that draws a Thermia / Danfoss ground-source heat pump and shows how it works right
now. It covers the ground loop, the refrigerant circuit with the compressor, the 3-way valve, floor heating, the
hot water tank and the room sensor. Pipes are coloured by temperature, the compressor and pumps spin while they
run, and the room setpoint can be changed with − / +.

Made for [esphome-thermia](https://github.com/mdepa91/esphome-thermia) (pump registers over the EXT port) and
[esphome-thermia-room](https://github.com/mdepa91/esphome-thermia-room) (room sensor emulation). It works with any
entities, though: it only needs their entity IDs.

![The card during a compressor start: the brine pump and the compressor start, the circuits warm up and cool down, and the pipe colours follow the temperatures](docs/demo.webp)

*A compressor start (simulated in `test/demo.html` with values from a real Thermia pump): the brine pump and the
compressor start, the refrigerant circuit and the supply line warm up, the ground loop cools down, and the colours
follow the temperatures.*

## Features

- **Pipe colours follow the temperature**, on a scale from −5 °C (blue) to 55 °C (red). The branch the 3-way valve
  does not use turns grey, and so do pipes whose pump is stopped.
- **The refrigerant circuit** (evaporator → compressor → condenser → expansion valve) is coloured from the brine,
  hot gas and return temperatures, and turns grey when the compressor stops.
- **Animation:** the compressor fan and the pump impellers spin while they run. The flow animation tells the media
  apart: brine and heating water move as slow soft dashes, while the refrigerant pipes are drawn as hollow tubes
  with fast dots of the pipe's colour inside. A pipe flows only while it is in use (its pump runs, the 3-way valve
  feeds it, the compressor runs). `animation: false` stops all motion; the dashes and dots stay as a still marking.
- **Setpoint:** the − / + buttons change the room setpoint. Quick repeated clicks are sent as one
  `number.set_value` call.
- **Click a value, its label or its icon** to open the more-info dialog of its entity.
- **Aux heaters** are drawn in the supply line before the 3-way valve, with the total power on (0 / 3 / 6 / 9 kW).
- **Power draw** (optional, any W / kW sensor, e.g. an energy meter): a bar on a 0–3 kW scale, the compressor's
  range. Above the scale the aux heaters run: the bar is full and red. Change the scale with `power_max:`.
- **Operating mode** (optional, esphome-thermia `setting_main_mode`): an icon for the current mode (off, auto, heat
  pump only, heaters only, hot water only). Click it to open the entity and change the mode.
- **Alarm banner:** while any of the pump's alarm entities is on, a red banner above the drawing lists the active
  ones (e.g. “Alarm: high pressure · brine flow”) and pulses to draw attention; a click opens the first one. The
  general `alarm` entity is shown only when no specific alarm is active. Hidden while all are off.
- **Phones:** on a card narrower than 700 px the card switches to a portrait drawing (heating on top, heat pump in
  the middle, ground loop at the bottom), so the text stays readable. Force either one with `layout:`.
- **Polish and English**, chosen automatically from the Home Assistant language, or forced with `language:`.
- **Follows the HA theme** (light / dark) for backgrounds, frames and text.
- **Picks the entities for you:** choose the ESPHome device and the card fills in the entities. It uses the card
  map published by esphome-thermia / esphome-thermia-room, and falls back to keywords in the entity names (PL / EN).
- **Visual editor:** entity lists grouped like the drawing and limited to the chosen device (except
  `power`, `system_pump` and `buffer_temperature`). Opening the editor fills in entities the device has but the
  card config does not yet (e.g. after an update that added new keys). The editor also gives
  the card the *Layout* tab in Sections views (full width, height).

## Installation

**HACS:** HACS → ⋮ → Custom repositories → add `https://github.com/mdepa91/ha-thermia-heatpump-card` as type
*Dashboard*. Install it, then reload the browser.

**Manually:** copy `dist/thermia-heatpump-card.js` to `config/www/`, then add it under Settings → Dashboards → ⋮ →
Resources as `/local/thermia-heatpump-card.js` (type *JavaScript module*).

## Configuration

Add the card from the dashboard editor ("Thermia heat pump") and pick the **ESPHome device** – the entities are
filled in automatically and can be adjusted. In YAML, `device:` alone is enough as well:

```yaml
type: custom:thermia-heatpump-card
device: 0123456789abcdef0123456789abcdef   # device id (Settings → Devices → the device; it is in the URL)
```

### Automatic entity detection

1. **Card map from the firmware.** esphome-thermia and esphome-thermia-room publish a diagnostic select
   (*Thermia card map*, *Thermia room card map*). Its options list every configured entity as
   `<config key>=<entity name>`, so the card finds each entity whatever it is named.
2. **Keywords** for whatever is still missing, for example with older firmware: Polish and English words in the entity
   names (`DŹ wejście` / `Brine in`, `Zasilanie` / `Supply`, …), plus the entity domain and a few attributes.

Entities given explicitly under `entities:` always win over detected ones. If you rename an entity in Home
Assistant, the map can no longer find it; the keywords usually still do, otherwise set it by hand. To leave out
an entity the device has (its row or value is then hidden), clear it in the editor; it is saved as `""`
(e.g. `current: ""`), which detection does not fill in again.

### Explicit entities

Or list the entities yourself:

```yaml
type: custom:thermia-heatpump-card
title: Heat pump            # optional
language: pl               # optional: pl | en, default = Home Assistant language
layout: auto               # optional: auto | landscape | portrait, default auto (portrait below 700 px)
power_max: 3               # optional: power bar scale in kW, default 3
show_buffer: false         # buffer tank and additional circulation pump
animation: true            # optional: false stops every animation (flow, pumps, compressor), default true
entities:
  outdoor: sensor.thermia_temp_outdoor
  heatstop: number.thermia_setting_heating_stop_temp
  brine_in: sensor.thermia_brine_in
  brine_out: sensor.thermia_brine_out
  brine_pump: binary_sensor.thermia_brine_pump
  brine_pump_speed: sensor.thermia_brine_pump_speed
  compressor: binary_sensor.thermia_compressor
  hot_gas: sensor.thermia_hot_gas
  current: sensor.thermia_current
  aux_3kw: binary_sensor.thermia_aux_3kw
  aux_6kw: binary_sensor.thermia_aux_6kw
  integral: sensor.thermia_integral
  supply: sensor.thermia_supply_t1
  return: sensor.thermia_return_t2
  supply_target: sensor.thermia_supply_target
  supply_pump: binary_sensor.thermia_supply_pump
  supply_pump_speed: sensor.thermia_supply_pump_speed
  # system_pump: binary_sensor.heating_system_pump
  # buffer_temperature: sensor.heating_buffer_temperature
  hotwater_production: binary_sensor.thermia_hotwater_production
  hotwater: sensor.thermia_hotwater_t3
  room_temperature: number.thermia_room_temperature
  setpoint: number.thermia_room_setpoint
  indoor_target: sensor.thermia_indoor_target
  fallback_setpoint: number.thermia_setting_indoor_temp
  room_factor: number.thermia_room_factor
  alarm_indoor_sensor: binary_sensor.thermia_alarm_indoor_sensor
  alarm: binary_sensor.thermia_alarm           # general alarm; the specific keys (alarm_high_pressure, ...) work the same way
  transmit: switch.thermia_room_sensor_transmission
  power: sensor.heat_pump_power
  mode: select.thermia_operating_mode
```

Every key is optional. A missing or unavailable entity shows `—`.

**Size:** the landscape drawing keeps its proportions (about 990 × 562), so its height follows the width the dashboard gives
the card. The card asks for the full width of its section, but in a *Sections* view a section is a narrow column by
default, and a card narrower than 700 px shows the portrait drawing (420 × 828 or 420 × 888 with a buffer, at most 520 px wide) instead.
For the landscape drawing, widen the section with `column_span`, or put the card in a *Panel* view:

```yaml
views:
  - type: sections
    max_columns: 4
    sections:
      - type: grid
        column_span: 3      # 2-4; in the UI: edit section → width
        cards:
          - type: custom:thermia-heatpump-card
            entities: { ... }
```

| Key | esphome-thermia / esphome-thermia-room | Shown as |
|---|---|---|
| `outdoor` | `temp_outdoor` | Outdoor temperature |
| `heatstop` | `setting_heating_stop_temp` | "heat stop ≥ 17 °C" under the outdoor temperature, orange while the outdoor temperature is at or above it |
| `brine_in`, `brine_out` | `temp_brine_in`, `temp_brine_out` | Ground loop pipes |
| `brine_pump`, `brine_pump_speed` | `brine_pump`, `brine_pump_speed` | Brine pump (on/off, %) |
| `compressor` | `compressor` | Compressor (spins when on) |
| `hot_gas`, `current` | `temp_hot_gas`, `current` | Hot gas over the discharge pipe; "Current" row in the panel under the compressor, hidden when not set |
| `aux_3kw`, `aux_6kw` | `aux_3kw`, `aux_6kw` | Heater in the supply line, total kW above it |
| `integral` | `integral` | Integral (°C·min) |
| `supply`, `return`, `supply_target` | `temp_supply`, `temp_return`, `temp_supply_target` | T1 ↑, T2 ↓ and heating target, dimmed during hot water production |
| `supply_pump`, `supply_pump_speed` | `supply_pump`, `supply_pump_speed` | Internal circulation pump (speed first, then on/off) |
| `system_pump` | Manually selected binary entity | Pump status between the buffer and the house |
| `buffer_temperature` | Optional temperature sensor in °C | Buffer reading with `show_buffer: true` |
| `hotwater_production` | `hotwater_production` | 3-way valve: on = hot water, off = heating |
| `hotwater` | `temp_hotwater` | T3 in the tank |
| `room_temperature` | `room_temperature` (thermia_room) or `temp_indoor` | Room sensor display |
| `setpoint` | `setpoint` (thermia_room) – a `number` | Setpoint with − / + buttons |
| `indoor_target` | `temp_indoor_target` | Target the pump uses (r03) |
| `fallback_setpoint` | `setting_indoor_temp` | Pump's own setpoint (r32) |
| `room_factor` | `setting_room_factor` | Room factor. At 0 the pump does not use the room sensor (it regulates to r32): the chip says "sensor ignored" |
| `alarm_indoor_sensor` | `alarm_indoor_sensor` | "sensor OK" / "sensor ALARM" |
| `alarm`, `alarm_high_pressure`, `alarm_low_pressure`, `alarm_motor_breaker`, `alarm_brine_flow`, `alarm_brine_temperature`, `alarm_outdoor_sensor`, `alarm_supply_sensor`, `alarm_return_sensor`, `alarm_hotwater_sensor`, `alarm_phase_order`, `alarm_overheating` | same names | Red banner above the drawing while any is on, listing the active alarms (pulsing); a click opens the first one |
| `transmit` | `transmit` (thermia_room) – a diagnostic `switch` | Transmission icon next to the alarm chip; while it is off the 303/304 line fades. A click opens the switch |
| `power` | – (a separate meter, W or kW) | "Power" row with a bar on a 0..`power_max` kW scale; red above it (aux heaters). Hidden when not set |
| `mode` | `setting_main_mode` – a `select` | Operating mode icon inside the heat pump (landscape) or under the room sensor (portrait). A click opens the select |

While the pump does not use the room sensor (alarm, room factor 0 or transmission off), the display and the setpoint
fade and the fallback setpoint (r32), the target in use, is highlighted.

### Circulation pumps and buffer

For the internal circulation pump and the brine pump, a valid speed reading takes priority, including 0%.
The binary sensor is a fallback when speed is missing or unavailable. For example, 67% during DHW production
keeps the circulation pump and the tank circuit active even if `supply_pump` is off.

Check **Show buffer tank and additional circulation pump** in the editor or set `show_buffer: true`
at the top level of the card YAML. Under **Entities → Heating / hot water**, manually select `system_pump`
and optionally `buffer_temperature`. Without a pump signal the card shows “—” and a grey house circuit.
Unchecking the option hides both components and keeps the selected entities. If you omit `show_buffer`,
the buffer appears only when `system_pump` is configured.

The house circuit follows the system pump
independently of the compressor and the DHW valve. Without a buffer reading the tank colour interpolates
between T1 and T2. Pipe colours are illustrative when there are no separate house circuit sensors.

On phones, expand **Legend and details** for the colour scale, room targets, room factor and transmission.
The activity label is inferred from the DHW signal, compressor, heaters and pumps. The mode icon shows the selected setting.

## Performance

- The card does not poll. Home Assistant hands it every state change in the whole system, and the card redraws
  only when one of its own entities has changed. How often the values change depends on the integration:
  esphome-thermia publishes them every `update_interval`.
- The spinning icons rotate at 30 frames per second instead of 60. A card with three spinning icons costs about
  2.5 % of one CPU core in Chromium without GPU acceleration. The animations (also the pipe flow and the alarm
  pulse) pause while the card is off screen, and stop completely with the system setting "reduce motion" or with
  `animation: false`.

## Development

```sh
python3 build.py            # regenerates src/heatpump*.svg and writes dist/thermia-heatpump-card.js
```

- `src/landscape.py` and `src/portrait.py` define the layouts. Shared SVG components live in `src/components.py`.
  `src/schematic.py` generates both layouts with and without a buffer. Do not edit the generated SVGs by hand.
- `test/circuits.py` checks the circuits, click targets and optional entities. Run it like `test/render.py`.
- `src/card.js` is the card logic and the PL / EN texts.
- `test/index.html` renders eight scenarios (three of them phone-sized) with a fake `hass` object. `test/render.py` screenshots them in Chromium
  and checks the buttons and the more-info dialog. `test/demo.html` + `test/demo.py` record `docs/demo.webp`:

  ```sh
  docker run --rm -v $PWD:/w -w /w mcr.microsoft.com/playwright/python:v1.58.0-jammy \
    sh -c "pip install -q playwright==1.58.0 && python3 test/render.py"
  ```

## License

[MIT](LICENSE)

The *home-thermometer-outline*, *thermostat*, *access-point* and *access-point-off* icons are from [Material Design Icons](https://pictogrammers.com/library/mdi/) (Apache 2.0).
