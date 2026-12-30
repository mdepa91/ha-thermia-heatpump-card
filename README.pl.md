# Thermia heat pump card

[English](README.md) | **Polski**

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/mdepa91)

Karta Lovelace do Home Assistanta, która rysuje gruntową pompę ciepła Thermia / Danfoss i pokazuje, jak pracuje w tej
chwili: dolne źródło, obieg czynnika ze sprężarką, zawór trójdrogowy, ogrzewanie podłogowe (CO), zasobnik CWU
i czujnik pokojowy. Rury mają kolor zależny od temperatury, sprężarka i pompy obracają się, gdy pracują, a
temperaturę zadaną w pokoju zmienia się przyciskami − / +.

Zrobiona dla [esphome-thermia](https://github.com/mdepa91/esphome-thermia) (rejestry pompy przez port EXT) i
[esphome-thermia-room](https://github.com/mdepa91/esphome-thermia-room) (emulacja czujnika pokojowego). Działa jednak
z dowolnymi encjami: potrzebuje tylko ich identyfikatorów.

![Karta podczas startu sprężarki: ruszają pompa DŹ i sprężarka, obiegi się nagrzewają i schładzają, a kolory rur podążają za temperaturami](docs/demo.webp)

*Start sprężarki (symulacja w `test/demo.html` z wartościami z prawdziwej pompy Thermia): ruszają pompa DŹ
i sprężarka, obieg czynnika i zasilanie się nagrzewają, dolne źródło się schładza, a kolory podążają za
temperaturami.*

## Funkcje

- **Kolor rur zależy od temperatury**, w skali od −5 °C (niebieski) do 55 °C (czerwony). Gałąź, której zawór
  trójdrogowy nie używa, robi się szara, tak samo jak rury, których pompa stoi.
- **Obieg czynnika** (parownik → sprężarka → skraplacz → zawór rozprężny) jest kolorowany według temperatur
  dolnego źródła, gorącego gazu i powrotu, a szarzeje, gdy sprężarka się zatrzyma.
- **Animacja:** wentylator sprężarki i wirniki pomp obracają się, gdy pracują. Animacja przepływu odróżnia media:
  woda i glikol płyną spokojnymi kreskami, a rury czynnika są „puste” w środku i płyną w nich szybkie kropki
  w kolorze rury. Rura płynie tylko wtedy, gdy jest używana (pracuje jej pompa, zawór trójdrogowy ją zasila,
  pracuje sprężarka). `animation: false` zatrzymuje cały ruch; kreski i kropki zostają jako nieruchome oznaczenie.
- **Temperatura zadana:** przyciski − / + zmieniają temperaturę zadaną w pokoju. Kilka szybkich kliknięć idzie jako
  jedno wywołanie `number.set_value`.
- **Kliknięcie wartości, jej opisu albo ikony** otwiera okno szczegółów encji.
- **Grzałki** są narysowane na zasilaniu przed zaworem trójdrogowym, z łączną mocą włączonych stopni (0 / 3 / 6 / 9 kW).
- **Pobór mocy** (opcjonalnie, dowolny czujnik W / kW, np. licznik energii): pasek w skali 0–3 kW, czyli zakresie
  sprężarki. Powyżej skali pracują grzałki: pasek jest pełny i czerwony. Skalę zmienia się przez `power_max:`.
- **Tryb pracy** (opcjonalnie, `setting_main_mode` z esphome-thermia): ikona bieżącego trybu (wyłączona, auto, tylko
  pompa ciepła, tylko grzałki, tylko CWU). Kliknięcie otwiera encję, gdzie można zmienić tryb.
- **Baner alarmów:** gdy którakolwiek encja alarmu pompy jest włączona, czerwony baner nad rysunkiem wymienia
  aktywne alarmy (np. „Alarm: przepływ DŹ · kolejność faz”) i pulsuje, żeby zwracać uwagę; kliknięcie otwiera
  pierwszy z nich. Encja ogólna `alarm` pokazuje się tylko, gdy nie ma konkretnego alarmu. Gdy wszystkie są
  wyłączone, baner znika.
- **Telefony:** na karcie węższej niż 700 px rysunek układa się pionowo (CO / CWU na górze, pompa ciepła w środku,
  dolne źródło na dole), żeby tekst był czytelny. Wybrany układ można wymusić przez `layout:`.
- **Polski i angielski**, wybierane automatycznie według języka Home Assistanta albo wymuszane przez `language:`.
- **Podąża za motywem HA** (jasny / ciemny): tła, ramki i tekst.
- **Sama dobiera encje:** wystarczy wybrać urządzenie ESPHome, a karta uzupełni encje. Korzysta z mapy karty
  publikowanej przez esphome-thermia / esphome-thermia-room, a w razie potrzeby ze słów kluczowych w nazwach encji
  (PL / EN).
- **Edytor wizualny:** listy encji pogrupowane jak na rysunku i ograniczone do wybranego urządzenia (poza `power`,
  `system_pump` i `buffer_temperature`). Otwarcie edytora uzupełnia encje, które urządzenie ma, a konfiguracja
  karty jeszcze nie (np. po aktualizacji, która dodała nowe klucze). Edytor daje też karcie zakładkę *Układ*
  w widokach Sekcje (pełna szerokość, wysokość).

## Instalacja

**HACS:** HACS → ⋮ → Niestandardowe repozytoria → dodaj `https://github.com/mdepa91/ha-thermia-heatpump-card` jako
typ *Dashboard*. Zainstaluj, a potem odśwież przeglądarkę.

**Ręcznie:** skopiuj `dist/thermia-heatpump-card.js` do `config/www/`, a potem dodaj go w Ustawienia → Dashboardy →
⋮ → Zasoby jako `/local/thermia-heatpump-card.js` (typ *Moduł JavaScript*).

## Konfiguracja

Dodaj kartę z edytora dashboardu („Thermia heat pump”) i wybierz **urządzenie ESPHome** – encje uzupełnią się
automatycznie i można je poprawić. W YAML wystarczy samo `device:`:

```yaml
type: custom:thermia-heatpump-card
device: 0123456789abcdef0123456789abcdef   # id urządzenia (Ustawienia → Urządzenia → urządzenie; jest w adresie URL)
```

### Automatyczne wykrywanie encji

1. **Mapa karty z firmware.** esphome-thermia i esphome-thermia-room publikują diagnostyczny select
   (*Thermia card map*, *Thermia room card map*). Jego opcje wymieniają każdą skonfigurowaną encję jako
   `<klucz konfiguracji>=<nazwa encji>`, więc karta znajdzie każdą encję niezależnie od jej nazwy.
2. **Słowa kluczowe** dla tego, czego nadal brakuje, np. przy starszym firmware: polskie i angielskie słowa w nazwach
   encji (`DŹ wejście` / `Brine in`, `Zasilanie` / `Supply`, …) oraz domena encji i kilka atrybutów.

Encje podane wprost w `entities:` zawsze mają pierwszeństwo przed wykrytymi. Jeśli zmienisz nazwę encji w Home
Assistancie, mapa już jej nie znajdzie; słowa kluczowe zwykle tak, a jeśli nie, ustaw ją ręcznie. Żeby pominąć
encję, którą urządzenie ma (jej wiersz lub wartość zostanie wtedy ukryta), wyczyść ją w edytorze; zapisze się jako
`""` (np. `current: ""`) i wykrywanie nie uzupełni jej ponownie.

### Encje podane wprost

Można też wypisać encje samodzielnie:

```yaml
type: custom:thermia-heatpump-card
title: Pompa ciepła         # opcjonalnie
language: pl               # opcjonalnie: pl | en, domyślnie język Home Assistanta
layout: auto               # opcjonalnie: auto | landscape | portrait, domyślnie auto (pionowy poniżej 700 px)
power_max: 3               # opcjonalnie: skala paska mocy w kW, domyślnie 3
show_buffer: false         # bufor i dodatkowa pompa obiegowa
animation: true            # opcjonalnie: false wyłącza wszystkie animacje (przepływ, pompy, sprężarka), domyślnie true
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
  alarm: binary_sensor.thermia_alarm           # alarm ogólny; klucze szczegółowe (alarm_high_pressure, …) działają tak samo
  transmit: switch.thermia_room_sensor_transmission
  power: sensor.heat_pump_power
  mode: select.thermia_operating_mode
```

Każdy klucz jest opcjonalny. Brakująca lub niedostępna encja pokazuje `—`.

**Rozmiar:** rysunek poziomy zachowuje proporcje (ok. 990 × 562), więc jego wysokość wynika z szerokości, jaką
dashboard daje karcie. Karta prosi o pełną szerokość swojej sekcji, ale w widoku *Sekcje* sekcja jest domyślnie wąską
kolumną, a karta węższa niż 700 px pokazuje rysunek pionowy (420 × 828 lub 420 × 888 z buforem, najwyżej 520 px szerokości). Żeby dostać
rysunek poziomy, poszerz sekcję przez `column_span` albo umieść kartę w widoku *Panel*:

```yaml
views:
  - type: sections
    max_columns: 4
    sections:
      - type: grid
        column_span: 3      # 2-4; w UI: edytuj sekcję → szerokość
        cards:
          - type: custom:thermia-heatpump-card
            entities: { ... }
```

| Klucz | esphome-thermia / esphome-thermia-room | Na rysunku |
|---|---|---|
| `outdoor` | `temp_outdoor` | Temperatura zewnętrzna |
| `heatstop` | `setting_heating_stop_temp` | „stop CO ≥ 17 °C” pod temperaturą zewnętrzną, pomarańczowe, gdy temperatura zewnętrzna jest równa lub wyższa |
| `brine_in`, `brine_out` | `temp_brine_in`, `temp_brine_out` | Rury dolnego źródła |
| `brine_pump`, `brine_pump_speed` | `brine_pump`, `brine_pump_speed` | Pompa DŹ (wł./wył., %) |
| `compressor` | `compressor` | Sprężarka (obraca się, gdy pracuje) |
| `hot_gas`, `current` | `temp_hot_gas`, `current` | Gorący gaz nad rurą tłoczną; wiersz „Prąd” w panelu pod sprężarką, ukryty, gdy nie ustawiono |
| `aux_3kw`, `aux_6kw` | `aux_3kw`, `aux_6kw` | Grzałka na zasilaniu, łączna moc w kW nad nią |
| `integral` | `integral` | Integral (°C·min) |
| `supply`, `return`, `supply_target` | `temp_supply`, `temp_return`, `temp_supply_target` | T1 ↑, T2 ↓ i zadana CO, wyszarzona podczas grzania CWU |
| `supply_pump`, `supply_pump_speed` | `supply_pump`, `supply_pump_speed` | Wewnętrzna pompa obiegu (obroty, awaryjnie wł./wył.) |
| `system_pump` | Ręcznie wybrana encja binarna | Stan pompy między buforem a domem |
| `buffer_temperature` | Opcjonalny czujnik temperatury w °C | Temperatura bufora przy `show_buffer: true` |
| `hotwater_production` | `hotwater_production` | Zawór trójdrogowy: wł. = CWU, wył. = CO |
| `hotwater` | `temp_hotwater` | T3 w zasobniku |
| `room_temperature` | `room_temperature` (thermia_room) albo `temp_indoor` | Wyświetlacz czujnika pokojowego |
| `setpoint` | `setpoint` (thermia_room) – `number` | Temperatura zadana z przyciskami − / + |
| `indoor_target` | `temp_indoor_target` | Wartość zadana używana przez pompę (r03) |
| `fallback_setpoint` | `setting_indoor_temp` | Własna wartość zadana pompy (r32) |
| `room_factor` | `setting_room_factor` | Waga temperatury pokojowej. Przy 0 pompa nie korzysta z czujnika pokojowego (reguluje do r32): etykieta pokazuje „czujnik pominięty” |
| `alarm_indoor_sensor` | `alarm_indoor_sensor` | „czujnik OK” / „ALARM czujnika” |
| `alarm`, `alarm_high_pressure`, `alarm_low_pressure`, `alarm_motor_breaker`, `alarm_brine_flow`, `alarm_brine_temperature`, `alarm_outdoor_sensor`, `alarm_supply_sensor`, `alarm_return_sensor`, `alarm_hotwater_sensor`, `alarm_phase_order`, `alarm_overheating` | te same nazwy | Czerwony baner nad rysunkiem, gdy którykolwiek jest włączony; wymienia aktywne alarmy (pulsuje), kliknięcie otwiera pierwszy |
| `transmit` | `transmit` (thermia_room) – diagnostyczny `switch` | Ikona nadawania obok etykiety alarmu; gdy wyłączone, linia 303/304 blednie. Kliknięcie otwiera przełącznik |
| `power` | – (osobny licznik, W lub kW) | Wiersz „Pobór mocy” z paskiem w skali 0..`power_max` kW; powyżej czerwony (grzałki). Ukryty, gdy nie ustawiono |
| `mode` | `setting_main_mode` – `select` | Ikona trybu pracy wewnątrz pompy ciepła (poziomo) albo pod czujnikiem pokojowym (pionowo). Kliknięcie otwiera select |

Gdy pompa nie korzysta z czujnika pokojowego (alarm, waga 0 albo wyłączone nadawanie), wyświetlacz i temperatura
zadana blakną, a wyróżniona jest awaryjna wartość zadana (r32), czyli ta, której pompa faktycznie używa.

### Pompy obiegowe i bufor

Dla pompy obiegu i pompy DŹ pierwszeństwo ma odczyt obrotów, także 0%. Karta korzysta z sygnału
wł./wył. przy braku odczytu lub niedostępności encji obrotów. Przykładowo 67% podczas grzania CWU
wystarcza do pokazania pracującej pompy i aktywnego obiegu zasobnika, nawet jeśli `supply_pump` jest wyłączony.

Zaznacz **Pokaż bufor i dodatkową pompę obiegową** w edytorze karty albo ustaw `show_buffer: true`
na głównym poziomie YAML. W sekcji **Encje → CO / CWU** wybierz ręcznie sygnał `system_pump`
i opcjonalnie `buffer_temperature`. Bez sygnału pompy karta pokazuje „—” i szary obieg domowy.
Odznaczenie opcji ukrywa oba elementy i zachowuje przypisania. Jeśli pominiesz `show_buffer`,
widok z buforem włączy się tylko przy przypisanej encji `system_pump`.

Gdy przypiszesz sygnał pompy systemu, obieg domowy działa niezależnie od sprężarki
i pozycji zaworu CWU. Bez odczytu temperatury bufora jego kolor przechodzi od T1 do T2.
Gdy brakuje osobnych czujników obiegu domowego, kolory jego rur są orientacyjne.

Na telefonie rozwiń **Legenda i szczegóły**, żeby zobaczyć skalę kolorów, nastawy pokojowe, wagę i stan nadawania.
Karta określa bieżącą czynność na podstawie sygnału CWU, sprężarki, grzałek i pomp. Ikona trybu pokazuje ustawienie sterownika.

## Wydajność

- Karta niczego nie odpytuje. Home Assistant przekazuje jej każdą zmianę stanu w całym systemie, a karta
  przerysowuje się tylko wtedy, gdy zmieniła się któraś z jej encji. Jak często zmieniają się wartości, zależy od
  integracji: esphome-thermia publikuje je co `update_interval`.
- Obracające się ikony mają 30 klatek na sekundę zamiast 60. Karta z trzema obracającymi się ikonami zużywa ok.
  2,5 % jednego rdzenia CPU w Chromium bez akceleracji GPU. Animacje (także przepływ w rurach i pulsowanie banera
  alarmów) zatrzymują się, gdy karty nie widać, i wyłączają całkowicie przy systemowym ustawieniu „ogranicz ruch”
  albo przy `animation: false`.

## Rozwój

```sh
python3 build.py            # generuje src/heatpump*.svg i zapisuje dist/thermia-heatpump-card.js
```

- `src/landscape.py` i `src/portrait.py` definiują układy. Wspólne elementy SVG są w `src/components.py`.
  `src/schematic.py` generuje każdy układ z buforem i bez niego. Nie edytuj wygenerowanych SVG ręcznie.
- `test/circuits.py` sprawdza obiegi, kliknięcia i opcjonalne encje. Uruchom go tak jak `test/render.py`.
- `src/card.js` to logika karty i teksty PL / EN.
- `test/index.html` renderuje osiem scenariuszy (trzy w rozmiarze telefonu) z fałszywym obiektem `hass`.
  `test/render.py` robi ich zrzuty w Chromium i sprawdza przyciski oraz okno szczegółów. `test/demo.html` +
  `test/demo.py` nagrywają `docs/demo.webp`:

  ```sh
  docker run --rm -v $PWD:/w -w /w mcr.microsoft.com/playwright/python:v1.58.0-jammy \
    sh -c "pip install -q playwright==1.58.0 && python3 test/render.py"
  ```

## Licencja

[MIT](LICENSE)

Ikony *home-thermometer-outline*, *thermostat*, *access-point* i *access-point-off* pochodzą z
[Material Design Icons](https://pictogrammers.com/library/mdi/) (Apache 2.0).
