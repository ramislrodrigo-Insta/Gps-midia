#!/usr/bin/env python3
"""Renderiza posts (1080x1350) e stories (1080x1920) do Instagram a partir de um JSON.

Uso: python3 motor/estatico/render_static.py producao/semana-AAAA-MM-DD/estaticos.json
Spec: {"items": [{"out": "posts/p1", "kind": "post|story", "slides": [ {...}, ... ]}]}
 - 1 slide  -> <out>.jpg ; 2+ slides -> <out>_1.jpg, <out>_2.jpg ...
Tipos de slide: cover, rows, quote, text, list, table, cta, story.
Marcação no texto: *amarelo*, _vermelho_, +verde+.
Tema padrão "rosa" (27/12/2026, pedido do Rodrigo: Instagram só confeitaria, mesma cara dos Reels do estilo "claro":
fundo rosa #FBE3EA com grade, texto vinho #2A1A20, destaque rosa #D63A6E). "tema": "escuro" (no topo do JSON
ou no item) volta à identidade antiga (azul-escuro pontilhado, amarelo #F7B731). Fontes: Anton + Inter.
Fontes locais de motor/public (embutidas em base64; Google Fonts é bloqueado no ambiente).
"""
import base64, html, json, os, re, sys
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONTS = os.path.join(ROOT, 'motor', 'public')
HANDLE = '@rodrigo_gpsdopreco'

def _font(name):
    return 'data:font/woff2;base64,' + base64.b64encode(open(os.path.join(FONTS, name), 'rb').read()).decode()


CSS = f"""
@font-face {{font-family: A; src: url({_font('anton.woff2')});}}
@font-face {{font-family: I; font-weight: 500; src: url({_font('inter-500.woff2')});}}
@font-face {{font-family: I; font-weight: 700; src: url({_font('inter-700.woff2')});}}
@font-face {{font-family: I; font-weight: 800; src: url({_font('inter-800.woff2')});}}
* {{margin:0; padding:0; box-sizing:border-box;}}
body {{width:1080px; font-family:I; color:#F4F6FB; overflow:hidden;}}
.pg {{position:relative; width:1080px; overflow:hidden;
  background: radial-gradient(ellipse at 50% 35%, #15294A 0%, #0D1B33 55%, #091428 100%);}}
.pg:before {{content:''; position:absolute; inset:0;
  background-image: radial-gradient(rgba(140,160,200,0.22) 2px, transparent 2.5px); background-size:60px 60px; background-position:30px 30px;}}
.badge {{position:absolute; left:60px; top:60px; border:3px solid #F7B731; color:#F7B731; border-radius:40px; padding:10px 22px; font-weight:800; font-size:30px;}}
.num {{position:absolute; right:60px; top:72px; color:#9FB0CC; font-weight:800; font-size:30px;}}
.foot {{position:absolute; left:0; right:0; text-align:center; color:#9FB0CC; font-weight:700; font-size:30px;}}
.ex {{position:absolute; right:60px; color:#9FB0CC; font-weight:700; font-size:28px;}}
.c {{position:absolute; left:70px; right:70px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;}}
.A {{font-family:A; text-transform:uppercase; line-height:1.1;}}
.y {{color:#F7B731;}} .r {{color:#FF5A5A;}} .g {{color:#3DDC84;}} .m {{color:#9FB0CC;}}
.row {{width:100%; display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.06); border-radius:22px; padding:26px 36px; margin-bottom:22px;}}
.row .l {{font-weight:700; font-size:38px; text-align:left;}} .row .v {{font-family:A; font-size:62px;}}
.row.tot {{border:3px solid #F7B731; background:rgba(247,183,49,0.12);}}
.li {{width:100%; display:flex; gap:28px; align-items:flex-start; text-align:left; margin-bottom:34px;}}
.li .n {{font-family:A; color:#F7B731; font-size:76px; line-height:0.95; min-width:70px;}}
.li .t {{font-weight:800; font-size:44px; line-height:1.18;}} .li .d {{font-weight:500; font-size:34px; color:#C9D3E3; margin-top:6px; line-height:1.3;}}
table {{width:100%; border-collapse:separate; border-spacing:0 14px;}}
td,th {{padding:20px 14px; font-size:42px; text-align:center;}}
th {{font-weight:800; color:#F7B731; font-size:34px;}}
td {{background:rgba(255,255,255,0.06); font-family:A; font-size:52px;}}
td:first-child {{border-radius:18px 0 0 18px; color:#C9D3E3;}} td:last-child {{border-radius:0 18px 18px 0;}}
.kw {{display:inline-block; background:#F7B731; color:#0B1830; font-family:A; font-size:84px; padding:14px 44px; border-radius:24px; margin:30px 0;}}
"""


ROSA_CSS = """
body {color:#2A1A20;}
.pg {background:#FBE3EA;}
.pg:before {background-image: linear-gradient(rgba(214,58,110,0.08) 2px, transparent 2px), linear-gradient(90deg, rgba(214,58,110,0.08) 2px, transparent 2px);
  background-size:60px 60px; background-position:0 0;}
.badge {border-color:#D63A6E; color:#D63A6E; background:#FFFFFF;}
.num, .foot, .ex, .m {color:#8C7F86;}
.y {color:#D63A6E;} .r {color:#E0393E;} .g {color:#1E9E57;}
.row {background:#FFFFFF; box-shadow:0 8px 24px rgba(80,40,50,0.10);}
.row.tot {border-color:#D63A6E; background:#FFF0F5;}
.li .n {color:#D63A6E;} .li .d {color:#6E5E66;}
th {color:#D63A6E;}
td {background:#FFFFFF;} td:first-child {color:#6E5E66;}
.kw {background:#D63A6E; color:#FFFFFF;}
"""


def themed(doc, tema):
    if tema != 'rosa':
        return doc
    doc = doc.replace('#DCE3EF', '#5A4A52').replace('#C9D3E3', '#6E5E66').replace('color:#F7B731', 'color:#D63A6E')
    return doc.replace('</style>', ROSA_CSS + '</style>', 1)


def rich(t):
    t = html.escape(t).replace('\n', '<br>')
    t = re.sub(r'\*([^*]+)\*', r'<span class="y">\1</span>', t)
    t = re.sub(r'(?<![\w/])_([^_]+)_(?![\w])', r'<span class="r">\1</span>', t)
    t = re.sub(r'\+([^+]+)\+', r'<span class="g">\1</span>', t)
    return t


def slide_html(s, kind, i, n):
    H = 1350 if kind == 'post' else 1920
    top, bot = (170, 1180) if kind == 'post' else (300, 1560)
    parts = []
    if kind == 'post':
        parts.append('<div class="badge">GPS do Preço</div>')
        if n > 1: parts.append(f'<div class="num">{i}/{n}</div>')
        parts.append(f'<div class="foot" style="top:1268px">{HANDLE}</div>')
        if s.get('ex'): parts.append('<div class="ex" style="top:1270px">valores de exemplo</div>')
    else:
        parts.append('<div class="badge" style="top:230px">GPS do Preço</div>')
        parts.append(f'<div class="foot" style="top:1640px">{HANDLE}</div>')
    t = s['t']
    box = f'top:{top}px; height:{bot - top}px'
    if t == 'cover':
        sz = s.get('size', 120)
        inner = f'<div class="A" style="font-size:{sz}px">{rich(s["title"])}</div>'
        if s.get('sub'): inner += f'<div class="y" style="font-weight:800; font-size:48px; margin-top:26px; line-height:1.2">{rich(s["sub"])}</div>'
        parts.append(f'<div class="c" style="{box}">{inner}</div>')
        if s.get('swipe', True) and n > 1:
            parts.append('<div class="foot y" style="top:1150px; color:#F7B731; font-weight:800; font-size:38px">arrasta pro lado →</div>')
    elif t == 'rows':
        inner = f'<div class="A" style="font-size:{s.get("size", 84)}px; margin-bottom:{18 if s.get("sub") else 40}px">{rich(s["title"])}</div>'
        if s.get('sub'): inner += f'<div class="y" style="font-weight:800; font-size:38px; margin-bottom:36px">{rich(s["sub"])}</div>'
        for r in s['rows']:
            col = {'bad': 'r', 'good': 'g', 'y': 'y'}.get(r.get('tone'), '')
            inner += f'<div class="row {"tot" if r.get("total") else ""}"><div class="l">{rich(r["l"])}</div><div class="v {col}">{rich(r["v"])}</div></div>'
        if s.get('note'): inner += f'<div style="font-weight:800; font-size:42px; margin-top:20px; line-height:1.25">{rich(s["note"])}</div>'
        parts.append(f'<div class="c" style="{box}">{inner}</div>')
    elif t == 'quote':
        inner = '<div class="A y" style="font-size:150px; line-height:0.7">“</div>' if s.get('mark', True) else ''
        if s.get('who'): inner += f'<div class="m" style="font-weight:800; font-size:40px; margin:20px 0 10px">{rich(s["who"])}</div>'
        inner += f'<div style="font-family:A; font-size:{s.get("size", 104)}px; line-height:1.14; margin-top:20px">{rich(s["title"])}</div>'
        if s.get('sub'): inner += f'<div class="y" style="font-weight:800; font-size:46px; margin-top:34px; line-height:1.25">{rich(s["sub"])}</div>'
        parts.append(f'<div class="c" style="{box}">{inner}</div>')
    elif t in ('text', 'story'):
        k = 1.3 if t == 'story' else 1  # story: tela maior, texto maior
        inner = ''
        if s.get('kicker'): inner += f'<div class="y" style="font-weight:800; font-size:40px; letter-spacing:2px; text-transform:uppercase; margin-bottom:30px; font-size:{round(40 * k)}px">{rich(s["kicker"])}</div>'
        if s.get('title'): inner += f'<div class="A" style="font-size:{round(s.get("size", 96) * k)}px">{rich(s["title"])}</div>'
        if s.get('body'): inner += f'<div style="font-weight:700; font-size:{round(s.get("bsize", 46) * k)}px; line-height:1.32; margin-top:34px; color:#DCE3EF">{rich(s["body"])}</div>'
        if s.get('kw'): inner += f'<div class="kw">{html.escape(s["kw"])}</div>'
        if s.get('end'): inner += f'<div class="y" style="font-weight:800; font-size:{round(44 * k)}px; margin-top:34px; line-height:1.25">{rich(s["end"])}</div>'
        parts.append(f'<div class="c" style="{box}">{inner}</div>')
    elif t == 'list':
        inner = f'<div class="A" style="font-size:{s.get("size", 80)}px; margin-bottom:46px">{rich(s["title"])}</div>'
        for k, it in enumerate(s['items'], 1):
            d = f'<div class="d">{rich(it[1])}</div>' if len(it) > 1 and it[1] else ''
            inner += f'<div class="li"><div class="n">{s.get("start", 1) + k - 1}</div><div><div class="t">{rich(it[0])}</div>{d}</div></div>'
        parts.append(f'<div class="c" style="{box}">{inner}</div>')
    elif t == 'table':
        inner = f'<div class="A" style="font-size:{s.get("size", 80)}px; margin-bottom:14px">{rich(s["title"])}</div>'
        if s.get('sub'): inner += f'<div class="y" style="font-weight:800; font-size:38px; margin-bottom:20px">{rich(s["sub"])}</div>'
        inner += '<table><tr>' + ''.join(f'<th>{rich(h)}</th>' for h in s['head']) + '</tr>'
        for r in s['rows']:
            inner += '<tr>' + ''.join(f'<td>{rich(x)}</td>' for x in r) + '</tr>'
        inner += '</table>'
        if s.get('note'): inner += f'<div style="font-weight:800; font-size:40px; margin-top:26px; line-height:1.25">{rich(s["note"])}</div>'
        parts.append(f'<div class="c" style="{box}">{inner}</div>')
    elif t == 'cta':
        inner = f'<div class="A" style="font-size:{s.get("size", 92)}px">{rich(s["title"])}</div>'
        if s.get('kw'): inner += f'<div class="kw">{html.escape(s["kw"])}</div>'
        if s.get('body'): inner += f'<div style="font-weight:700; font-size:44px; line-height:1.3; color:#DCE3EF">{rich(s["body"])}</div>'
        inner += f'<div class="y" style="font-weight:800; font-size:46px; margin-top:40px">{rich(s.get("follow", "Salva e segue " + HANDLE))}</div>'
        parts.append(f'<div class="c" style="{box}">{inner}</div>')
    else:
        raise SystemExit(f'tipo desconhecido: {t}')
    return f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="pg" style="height:{H}px">{"".join(parts)}</div></body></html>', H


def main():
    spec_path = os.path.abspath(sys.argv[1]); base = os.path.dirname(spec_path)
    only = sys.argv[2:]
    spec = json.load(open(spec_path))
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': 1080, 'height': 1920})
        for it in spec['items']:
            if only and it['out'] not in only: continue
            n = len(it['slides'])
            for i, s in enumerate(it['slides'], 1):
                doc, H = slide_html(s, it['kind'], i, n)
                doc = themed(doc, it.get('tema', spec.get('tema', 'rosa')))
                pg.set_viewport_size({'width': 1080, 'height': H})
                pg.set_content(doc); pg.evaluate('document.fonts.ready')
                pg.wait_for_timeout(80)
                out = os.path.join(base, it['out'] + (f'_{i}' if n > 1 else '') + '.jpg')
                os.makedirs(os.path.dirname(out), exist_ok=True)
                pg.screenshot(path=out, type='jpeg', quality=92, clip={'x': 0, 'y': 0, 'width': 1080, 'height': H})
                print('ok', os.path.relpath(out, ROOT))
        b.close()


if __name__ == '__main__':
    main()
