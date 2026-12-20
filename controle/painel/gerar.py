#!/usr/bin/env python3
"""Gera os dados do painel a partir do Buffer + arquivos do repositório.

Uso (na raiz do repo):
  python3 controle/painel/gerar.py dados      # buffer-snapshot.json -> dados.json (+ lista de mídias faltando)
  python3 controle/painel/gerar.py midia      # prepara versões leves (540px) das mídias que ainda não subiram -> .cache/
  python3 controle/painel/gerar.py manifesto <resultado_upload.json>   # grava as URLs dos assets em midia.json
  python3 controle/painel/gerar.py html       # monta painel.html (template + estado + dados + midia)

buffer-snapshot.json: {"generated_at", "posts":[{id, channel, status, due, sent, first_line, text, media[], media_kind, metrics{}}]}
"""
import glob, hashlib, json, os, re, subprocess, sys, unicodedata
from datetime import datetime, timedelta, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, 'controle', 'painel')
BRT = timezone(timedelta(hours=-3))
J = lambda f: json.load(open(f, encoding='utf-8'))


def norm(t):
    t = unicodedata.normalize('NFD', (t or '').lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in t if not unicodedata.combining(c)))[:28]


def first(t):
    return next((l.strip() for l in (t or '').split('\n') if l.strip()), '')


def resolve(url):
    """URL do repo (raw/jsDelivr, qualquer sha) -> caminho local atual."""
    m = re.search(r'gps-midia(?:@|/)[0-9a-f]{40}/(.+)$', url or '', re.I)
    if not m:
        return None
    p = m.group(1)
    cands = [p, 'arquivo/' + p, 'arquivo/instagram/' + p,
             p.replace('tiktok/semana-', 'producao/semana-'),
             p.replace('youtube/historias', 'serie-ana'),
             p.replace('instagram/', 'arquivo/instagram/'),
             p.replace('tiktok/', 'arquivo/tiktok/')]
    for c in cands:
        if os.path.exists(os.path.join(ROOT, c)):
            return c
    return None


def catalogo():
    vids, imgs, stories = {}, {}, {}
    for f in glob.glob(os.path.join(ROOT, '**', 'videos.json'), recursive=True):
        if 'node_modules' in f or 'exemplos' in f:
            continue
        d = os.path.dirname(f)
        for v in J(f):
            cap = v.get('caption') or v.get('description') or ''
            mp4 = os.path.join(d, 'videos', v['id'] + '.mp4')
            if not os.path.exists(mp4):
                continue
            meta = {k: v.get(k) for k in ('id', 'nicho', 'pilar', 'estilo', 'formato', 'narrado', 'gancho_tipo')}
            if meta['narrado'] is None:
                meta['narrado'] = any('voice' in s for s in v.get('scenes', []))
            rel = os.path.relpath(mp4, ROOT)
            for k in {norm(first(cap)), norm(v.get('title', ''))} - {''}:
                vids[k] = (rel, meta)
    for f in glob.glob(os.path.join(ROOT, '**', 'agenda.json'), recursive=True):
        for it in J(f):
            loc = [resolve(u) for u in it.get('urls', [])]
            loc = [l for l in loc if l]
            if not loc:
                continue
            slot = it.get('slot_original') or it['slot'].replace('-buffer', '')
            if slot == 'story':
                stories[it['date']] = loc
            elif slot == 'reel':
                vids.setdefault(norm(first(it['caption'])), (loc[0], {'formato': 'reel instagram'}))
            else:
                imgs[norm(first(it['caption']))] = loc
    # semana 23-27/11 (Instagram antigo)
    old = 'arquivo/instagram/semana-2026-11-23/'
    vids.setdefault(norm('Quanto sobra de um corte de R$ 30?'), (old + 'reels/5_sex_27-11_barbeiro.mp4', {'nicho': 'barbearia'}))
    imgs.setdefault(norm('Tem gente vendendo mais e ganhando menos.'), [old + 'posts/p5.jpg'])
    imgs.setdefault(norm('Barbeiro: quanto sobra de verdade de um corte de R$ 30?'), [old + 'carrosseis/c5_%d.jpg' % i for i in range(1, 8)])
    return vids, imgs, stories


def dados():
    snap = J(os.path.join(P, 'buffer-snapshot.json'))
    vids, imgs, stories = catalogo()
    grupos, faltando = {}, []
    # mesma 1ª linha em outra rede com arquivo do repo (ex.: TikTok enviado vira cópia do Buffer)
    porchave = {}
    for p in snap['posts']:
        rep = [resolve(u) for u in p['media']]
        if rep and all(rep):
            porchave.setdefault((norm(p['first_line']), p['media_kind']), rep)
    # 20/12: mídia enviada ao Buffer por upload_asset (URL do S3) -> arquivo local pelo publicacoes.json da semana
    porid = {}
    for f in glob.glob(os.path.join(ROOT, 'producao', 'semana-*', 'publicacoes.json')):
        base = os.path.relpath(os.path.dirname(f), ROOT)
        for it in J(f):
            arq = it.get('arquivo')
            arqs = arq if isinstance(arq, list) else [arq]
            loc = [a if os.path.exists(os.path.join(ROOT, a)) else os.path.join(base, a) for a in arqs if a]
            if it.get('buffer_id') and loc and all(os.path.exists(os.path.join(ROOT, l)) for l in loc):
                porid[it['buffer_id']] = loc
    for p in snap['posts']:
        due = datetime.fromisoformat(p['due'].replace('Z', '+00:00')).astimezone(BRT)
        dia = due.strftime('%Y-%m-%d')
        key = norm(p['first_line'])
        local, meta, kind = [], {}, p['media_kind']
        rep = [resolve(u) for u in p['media']]
        if p['id'] in porid:
            local = porid[p['id']]
        elif all(rep) and rep:
            local = rep
        elif key:
            local = porchave.get((key, kind), [])
        if kind == 'video':
            kind = 'video'
            hit = key if key in vids else next((k for k in vids if len(k) >= 15 and len(key) >= 15 and (key.startswith(k) or k.startswith(key))), None)
            if hit:
                local, meta = [vids[hit][0]], vids[hit][1]
            elif local:
                for k, (path, m) in vids.items():
                    if path == local[0]:
                        meta = m
        elif kind == 'image':
            if not p['text'].strip():
                kind = 'story'
                local = local or stories.get(dia, [])
            else:
                kind = 'post'
                local = local or imgs.get(key, [])
        if not local:
            faltando.append((p['channel'], p['due'], p['first_line'][:50]))
        if kind == 'story':
            gid = 'story-' + dia
        elif local:
            gid = local[0]
        else:
            gid = p['id']
        g = grupos.setdefault(gid, {'id': hashlib.md5(gid.encode()).hexdigest()[:10], 'kind': kind, 'media': local, 'meta': meta,
                                    'title': p['first_line'] or 'Stories do dia', 'text': p['text'], 'when': None, 'redes': {}})
        if kind == 'story':
            g['media'] += [m for m in local if m not in g['media']]
        elif len(local) > len(g['media']):
            g['media'] = local
        hm = due.strftime('%H:%M')
        if g['when'] is None or due.isoformat() < g['when']:
            g['when'] = due.isoformat()
        r = g['redes'].setdefault(p['channel'], {'status': p['status'], 'hora': hm, 'metrics': {}, 'n': 0, 'ids': []})
        r['n'] += 1
        r['ids'].append(p['id'])
        if p['status'] != 'sent' and r['status'] == 'sent':
            r['status'] = 'parcial'
        for k, v in (p.get('metrics') or {}).items():
            if isinstance(v, (int, float)) and p['status'] == 'sent':
                r['metrics'][k] = round(r['metrics'].get(k, 0) + v, 2) if k not in ('averageTimeWatched', 'engagementRate') else v
        if p['text'] and len(p['text']) > len(g['text'] or ''):
            g['text'] = p['text']
    out = sorted(grupos.values(), key=lambda g: g['when'])
    json.dump({'gerado': snap.get('generated_at'), 'itens': out}, open(os.path.join(P, 'dados.json'), 'w'), ensure_ascii=False, indent=1)
    print(len(out), 'itens;', sum(1 for g in out if g['kind'] == 'video'), 'vídeos')
    for f in faltando:
        print('SEM MÍDIA LOCAL:', *f)


def midia():
    d = J(os.path.join(P, 'dados.json'))
    man = J(os.path.join(P, 'midia.json')) if os.path.exists(os.path.join(P, 'midia.json')) else {}
    cache = os.path.join(P, '.cache')
    os.makedirs(cache, exist_ok=True)
    novos = []
    for g in d['itens']:
        for i, m in enumerate(g['media']):
            if m in man or (g['kind'] == 'post' and i >= 4) or any(x['src'] == m for x in novos):
                continue
            h = hashlib.md5(m.encode()).hexdigest()[:12]
            src = os.path.join(ROOT, m)
            if m.endswith('.mp4'):
                out, post = os.path.join(cache, h + '.mp4'), os.path.join(cache, h + '.jpg')
                if not os.path.exists(out):
                    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', 'scale=540:-2', '-c:v', 'libx264', '-preset', 'veryfast',
                                    '-crf', '30', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', out], check=True)
                    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '1.2', '-i', src, '-frames:v', '1', '-vf', 'scale=360:-2', '-q:v', '5', post], check=True)
                novos.append({'src': m, 'video': out, 'poster': post})
            else:
                out = os.path.join(cache, h + '.jpg')
                if not os.path.exists(out):
                    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', 'scale=540:-2', '-q:v', '5', out], check=True)
                novos.append({'src': m, 'image': out})
    json.dump(novos, open(os.path.join(cache, 'pendentes.json'), 'w'), indent=1)
    files = [x.get('video') or x.get('image') for x in novos] + [x['poster'] for x in novos if 'poster' in x]
    print(len(novos), 'mídias novas;', len(files), 'arquivos para subir')
    for i in range(0, len(files), 25):
        print('LOTE', i // 25 + 1, json.dumps([os.path.relpath(f, ROOT) for f in files[i:i + 25]]))


def manifesto(res):
    """res: JSON {"<caminho .cache relativo à raiz>": "<url do asset>"}."""
    urls = J(res)
    man = J(os.path.join(P, 'midia.json')) if os.path.exists(os.path.join(P, 'midia.json')) else {}
    pend = J(os.path.join(P, '.cache', 'pendentes.json'))
    rel = lambda f: os.path.relpath(f, ROOT)
    for x in pend:
        f = rel(x.get('video') or x.get('image'))
        if f in urls:
            e = {'url': urls[f]}
            if 'poster' in x and rel(x['poster']) in urls:
                e['poster'] = urls[rel(x['poster'])]
            man[x['src']] = e
    json.dump(man, open(os.path.join(P, 'midia.json'), 'w'), indent=1)
    print(len(man), 'mídias no manifesto')


def md_estado():
    est = open(os.path.join(ROOT, 'controle', 'ESTRATEGIA.md'), encoding='utf-8').read()
    ap = open(os.path.join(ROOT, 'controle', 'APRENDIZADOS.md'), encoding='utf-8').read()
    m = re.search(r'\n## (.*?)(?=\n## )', ap, re.S)
    return {'estrategia': est, 'ultimo_aprendizado': ('## ' + m.group(1)) if m else ''}


def html():
    tpl = open(os.path.join(P, 'template.html'), encoding='utf-8').read()
    d = J(os.path.join(P, 'dados.json'))
    man = J(os.path.join(P, 'midia.json')) if os.path.exists(os.path.join(P, 'midia.json')) else {}
    cfg = J(os.path.join(P, 'config.json'))
    blob = {'dados': d, 'midia': man, 'estado': md_estado(), 'config': cfg}
    s = json.dumps(blob, ensure_ascii=False).replace('<', '\\u003c')
    open(os.path.join(P, 'painel.html'), 'w', encoding='utf-8').write(tpl.replace('__DADOS__', s))
    print('painel.html', round(len(s) / 1024), 'KB de dados')


if __name__ == '__main__':
    {'dados': dados, 'midia': midia, 'html': html}.get(sys.argv[1], lambda: manifesto(sys.argv[2]))() if sys.argv[1] != 'manifesto' else manifesto(sys.argv[2])
