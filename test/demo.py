"""Record the simulated compressor start in test/demo.html as PNG frames (20 fps) in test/demo-frames/.
docker run --rm -v $PWD:/w -w /w mcr.microsoft.com/playwright/python:v1.58.0-jammy \
    sh -c "pip install -q playwright==1.58.0 && python3 test/demo.py"
then encode with Pillow (its animated WebP stores only what changes between frames, ~3 MB; ffmpeg gives ~9 MB):
python3 -c "import glob; from PIL import Image; f = [Image.open(n).convert('RGB') for n in sorted(glob.glob('test/demo-frames/*.png'))];
  f[0].save('docs/demo.webp', save_all=True, append_images=f[1:], duration=50, loop=0, quality=70, method=4,
  minimize_size=True, allow_mixed=True)"
"""
import pathlib
from playwright.sync_api import sync_playwright

FPS = 20
out = pathlib.Path("test/demo-frames")
out.mkdir(exist_ok=True)
for f in out.glob("*.png"):
    f.unlink()

with sync_playwright() as p:
    page = p.chromium.launch().new_page(viewport={"width": 960, "height": 700})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto("file:///w/test/demo.html")
    page.wait_for_timeout(500)
    end = page.evaluate("DEMO_END")
    card = page.locator("thermia-heatpump-card")
    for i in range(int(end * FPS)):
        page.evaluate(f"demoAt({i / FPS})")
        card.screenshot(path=str(out / f"{i:04d}.png"))
    print(f"{int(end * FPS)} frames, errors: {errors}")
