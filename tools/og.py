#!/usr/bin/env python3
"""Превью для соцсетей: из обложки проекта делает JPG 1200×630 в assets/og/<раздел>/<id>.jpg.
Широкие обложки обрезаются по кадру, остальные ставятся целиком на фон раздела.
Запуск: python3 tools/og.py (потом node tools/build.mjs подхватит готовые файлы)."""
import json, os, subprocess, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = r"""
const fs=require('fs'),vm=require('vm');
const load=f=>{const c={window:{}};vm.runInNewContext(fs.readFileSync(f,'utf8'),c);return c.window;};
const out=[];
(load('spotted/projects.js').PROJECTS||[]).filter(p=>!p.short&&p.cover).forEach(p=>out.push(['spotted',p.id,p.cover]));
((load('strangejell/data.js').LIZA||{}).works||[]).filter(w=>w.cover).forEach(w=>out.push(['strangejell',w.id,w.cover]));
console.log(JSON.stringify(out));
"""
BG = {"spotted": (0, 3, 10), "strangejell": (229, 228, 222)}
W, H = 1200, 630
items = json.loads(subprocess.check_output(["node", "-e", JS], cwd=ROOT))
made = 0
for sec, pid, cover in items:
    src = os.path.join(ROOT, cover.lstrip("/") + "-1600.webp")
    dst = os.path.join(ROOT, "assets/og", sec, pid + ".jpg")
    if not os.path.exists(src): print("нет обложки:", src); continue
    if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src): continue
    im = Image.open(src).convert("RGB")
    if im.width / im.height >= 1.5:                      # широкая — обрезаем по кадру
        s = max(W / im.width, H / im.height); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        l, t = (im.width - W) // 2, (im.height - H) // 2; out = im.crop((l, t, l + W, t + H))
    else:                                                # остальные — целиком на фон раздела
        s = min(W / im.width, H / im.height); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        out = Image.new("RGB", (W, H), BG[sec]); out.paste(im, ((W - im.width) // 2, (H - im.height) // 2))
    os.makedirs(os.path.dirname(dst), exist_ok=True); out.save(dst, quality=85); made += 1
print(f"готово: {made} новых превью, всего обложек {len(items)}")
