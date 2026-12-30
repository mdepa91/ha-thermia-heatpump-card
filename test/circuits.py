"""Regression tests for the two heating circuits. Run like test/render.py."""

from playwright.sync_api import sync_playwright


def configure(card, layout, buffered=True, sensor=True, omit=()):
    card.evaluate(
        """(c, args) => {
        const [layout,buffered,sensor,omit] = args;
        const map = {...entities};
        if (buffered) map.system_pump = "binary_sensor.system";
        if (sensor) map.buffer_temperature = "sensor.buffer";
        for (const key of omit) delete map[key];
        c.setConfig({layout, entities:map, animation:false, language:c._config.language});
    }""",
        [layout, buffered, sensor, omit],
    )


def update(card, **changes):
    card.evaluate(
        """(c, changes) => {
        const states = {...c._hass.states};
        for (const [key,value] of Object.entries(changes)) states[c._ents[key]] = E(value);
        c.hass = {...c._hass,states};
    }""",
        changes,
    )


def running(card, *ids):
    return card.evaluate("""(c,ids) => ids.filter(id => c._el(id).matches('.run,.spin'))""", ids)


def click(card, element, expected):
    card.scroll_into_view_if_needed()
    card.page.evaluate("window.moreInfo = []")
    box = card.locator("#" + element).bounding_box()
    card.page.mouse.click(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    assert card.page.evaluate("window.moreInfo") == [expected], element


with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page(viewport={"width": 1040, "height": 1200})
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.goto("file:///w/test/index.html")
    for layout in ("portrait", "landscape"):
        for lang in ("pl", "en"):
            sid = (
                ("pl-phone" if lang == "pl" else "en-phone-dark")
                if layout == "portrait"
                else ("pl-heating" if lang == "pl" else "en-dhw-dark")
            )
            card = page.locator(f"#{sid} thermia-heatpump-card")
            configure(card, layout)
            card.evaluate("c => c.setConfig({...c._config, show_buffer:false})")
            update(card, system_pump="on", supply_pump_speed=0, compressor="off", hotwater_production="off")
            assert not card.locator("#buffer, #system-pump").count()
            assert not running(card, "flow-pipe-floor")
            assert card.locator("#activity-text").text_content() in ("Postój", "Idle")
            card.evaluate("c => c.setConfig({...c._config, show_buffer:true})")
            update(
                card,
                compressor="on",
                supply_pump="off",
                supply_pump_speed=67,
                hotwater_production="on",
                brine_pump="off",
                brine_pump_speed=65,
                system_pump="off",
                buffer_temperature=36.5,
            )
            page.wait_for_function(
                """sid => document.querySelector('#'+sid+' thermia-heatpump-card')._hitsDone""", arg=sid
            )
            pumps = ("st-supply-pump", "st-brine-pump", "st-system-pump")
            flows = (
                "flow-pipe-cwu-supply",
                "flow-pipe-return",
                "flow-pipe-co-return",
                "flow-pipe-sys-supply",
                "flow-pipe-floor",
            )
            assert running(card, *pumps) == list(pumps[:2])
            assert running(card, *flows) == list(flows[:2])
            assert card.locator("#val-buffer").text_content() == "36.5 °C"
            assert not card.locator("#comparison").is_visible()
            assert card.locator('[data-circuit="co"]:visible').count() == 0
            assert card.locator("#val-supply-pwm").text_content() == "67 %"
            card.screenshot(path=f"test/out-{layout}-{lang}-buffer.png")
            for element, expected in [
                ("buffer", "sensor.buffer"),
                ("system-pump", "binary_sensor.system"),
                ("supply-pump", "sensor.supply_pump_speed"),
                ("val-t1", "sensor.t1"),
                ("val-t2", "sensor.t2"),
                ("val-target-now", "sensor.t1"),
                ("val-target", "sensor.supply_target"),
                ("val-mode", "select.mode"),
            ]:
                click(card, element, expected)
            update(card, system_pump="on")
            assert running(card, *flows) == [flows[i] for i in (0, 1, 3, 4)]
            update(
                card,
                compressor="off",
                hotwater_production="off",
                supply_pump="on",
                supply_pump_speed=0,
                brine_pump="on",
                brine_pump_speed=0,
                aux_3kw="off",
            )
            assert running(card, *pumps) == [pumps[2]]
            assert running(card, *flows) == list(flows[3:])
            assert card.locator("#activity-text").text_content() == (
                "Obieg z bufora" if lang == "pl" else "Buffer flow"
            )
            assert card.locator("[data-ref]:visible").count() == 0
            update(card, supply_pump_speed="unavailable", brine_pump_speed="unknown")
            assert running(card, *pumps) == list(pumps)
            configure(card, layout, sensor=False, omit=["supply_pump_speed"])
            assert running(card, *pumps) == list(pumps)
            assert card.locator("#val-buffer").text_content() == ""
            assert card.locator("#buffer-in").get_attribute("stop-color") != card.locator("#buffer-out").get_attribute(
                "stop-color"
            )
            update(card, compressor="on", supply=38.2, supply_target=39)
            assert card.locator("#comparison").is_visible()
            for omitted in [["current"], ["power"], ["current", "power"], []]:
                configure(card, layout, buffered=False, omit=omitted)
                assert not card.locator("#buffer, #system-pump").count()
                for key in ["current", "power"]:
                    assert card.locator("#row-" + key).is_visible() == (key not in omitted)
                assert running(card, *flows[:3], flows[-1]) == [flows[1], flows[2], flows[-1]]
            if layout == "portrait":
                card.locator("summary").click()
                assert card.locator("#detail-indoor_target").is_visible()
                click(card, "detail-room_factor", "number.room_factor")
    # Use the same margins as the phone preview. The optional details are below the drawing.
    page.evaluate("""() => {
        for (const w of document.querySelectorAll('.wrap:not(#pl-phone)')) w.remove();
        document.body.style.cssText = "padding:56px 0 0;margin:0";
        document.querySelector('#pl-phone').style.width = 'auto';
    }""")
    card = page.locator("#pl-phone thermia-heatpump-card")
    configure(card, "auto")
    update(card, mode="Auto", system_pump="on", supply_pump_speed=40, brine_pump_speed=65)
    for width, height in [(360, 800), (390, 844), (430, 932)]:
        page.set_viewport_size({"width": width, "height": height})
        page.wait_for_function("() => document.querySelector('thermia-heatpump-card')._layout === 'portrait'")
        page.evaluate("window.scrollTo(0,0)")
        drawing = card.locator("ha-card > svg").bounding_box()
        assert drawing["height"] + drawing["y"] <= height, drawing
        for label in ["#val-t1", "#val-t2"]:
            value = card.locator(label).bounding_box()
            pump = card.locator("#val-supply-pwm").bounding_box()
            assert value["x"] + value["width"] < pump["x"]
    card.screenshot(path="test/out-phone-heating-buffer.png")
    assert not errors, errors
    print("Both layouts and languages passed")
