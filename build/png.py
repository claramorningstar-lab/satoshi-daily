# Đổi img/*.svg thành PNG 1200x675 (ảnh xem trước khi chia sẻ). Chạy: python3 build/png.py
from pathlib import Path
from playwright.sync_api import sync_playwright
d=Path(__file__).resolve().parent.parent/'img'
with sync_playwright() as p:
    g=p.chromium.launch().new_page(viewport={'width':1200,'height':675})
    for f in sorted(d.glob('*.svg')):
        g.set_content('<style>*{margin:0}svg{width:1200px;height:675px;display:block}</style>'+f.read_text());g.screenshot(path=str(f.with_suffix('.png')))
