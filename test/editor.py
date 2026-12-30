"""Check the visual editor: element, schema (all keys, device picker, PL/EN labels) and tolerant setConfig."""
import json
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    page = p.chromium.launch().new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto("file:///w/test/index.html")
    res = page.evaluate("""() => {
      const C = customElements.get('thermia-heatpump-card');
      const E = customElements.get('thermia-heatpump-card-editor');
      const schema = E.schema('pl', ['sensor.a', 'sensor.b']);
      const ents = schema.find(s => s.name === 'entities');
      const fields = ents.schema.flatMap(g => g.schema);
      const c = document.createElement('thermia-heatpump-card');
      let noEntities = 'ok'; try { c.setConfig({type: 'custom:thermia-heatpump-card'}); } catch (e) { noEntities = e.message; }
      let badKey = 'accepted'; try { c.setConfig({entities: {nope: 'sensor.x'}}); } catch (e) { badKey = e.message; }
      return {editor_tag: C.getConfigElement().tagName.toLowerCase(),
              top: schema.map(s => s.name || s.type), groups: ents.schema.map(g => g.title),
              n_keys: fields.length, unique: new Set(fields.map(f => f.name)).size,
              device_selector: schema.find(s => s.name === 'device').selector,
              filtered_to_device: fields.filter(f => !['power','system_pump','buffer_temperature'].includes(f.name))
                .every(f => (f.selector.entity.include_entities || []).length === 2),
              power_unfiltered: !fields.find(f => f.name === 'power').selector.entity.include_entities,
              set_entity_kept_in_list: E.schema('pl', ['sensor.a'], {outdoor: 'sensor.weather'}).find(s => s.name === 'entities')
                .schema[0].schema.find(f => f.name === 'outdoor').selector.entity.include_entities,
              unfiltered_without_device: E.schema('en', []).find(s => s.name === 'entities').schema[0].schema[0].selector,
              noEntities, badKey, grid: new C().getGridOptions()};
    }""")
    res["errors"] = errors
    print(json.dumps(res, ensure_ascii=False, indent=1))

    # Click the actual checkbox and feed the same events as HA's entity selectors.
    page.evaluate("""() => {
      const editor = document.createElement('thermia-heatpump-card-editor');
      editor.id = 'editor';
      document.body.prepend(editor);
      const card = document.querySelector('#pl-phone thermia-heatpump-card');
      editor.addEventListener('config-changed', e => {
        window.saved = e.detail.config;
        card.setConfig(window.saved);
      });
      editor.setConfig({type:'custom:thermia-heatpump-card', entities:{}});
      editor.hass = card._hass;
      window.fields = () => editor.querySelector('ha-form').schema.find(x=>x.name==='entities')
        .schema.flatMap(group => group.schema.map(f=>f.name));
      window.pick = entities => editor.querySelector('ha-form').dispatchEvent(
        new CustomEvent('value-changed', {detail:{value:{entities}}}));
    }""")
    box = page.locator('#editor input[name="show_buffer"]')
    card = page.locator("#pl-phone thermia-heatpump-card")
    assert not box.is_checked()
    assert "system_pump" not in page.evaluate("fields()")
    box.check()
    assert page.evaluate("saved.show_buffer")
    assert {"system_pump", "buffer_temperature"} <= set(page.evaluate("fields()"))
    assert card.locator("#val-system").text_content() == "—"
    assert card.locator("#buffer").is_visible()
    selected = {"system_pump": "binary_sensor.supply_pump", "buffer_temperature": "sensor.t1"}
    page.evaluate("pick", selected)
    assert card.locator("#val-system").text_content() == "ON"
    box.uncheck()
    page.evaluate("pick", {})
    assert not page.evaluate("saved.show_buffer")
    assert page.evaluate("saved.entities") == selected
    assert "buffer_temperature" not in page.evaluate("fields()")
    assert not card.locator("#system-pump, #buffer").count()
    box.check()
    assert card.locator("#val-buffer").text_content() == "38.2 °C"
    assert not errors, errors
    print("Buffer checkbox and retained entity assignments OK")
