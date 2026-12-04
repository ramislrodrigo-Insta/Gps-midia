#!/usr/bin/env python3
"""Gera a narração (ElevenLabs) de cada cena com "say" e grava voz, legenda palavra a palavra e duração.

Uso: ELEVEN_API_KEY=... python3 narrate.py ../semana-AAAA-MM-DD [id ...]
- voz padrão: motor/voz.json (voice_id, modelo e ajustes; desde 04/12/2026 voz feminina). Um vídeo pode trocar com "voz": "<voice_id>".
- modo "video_inteiro" (padrão): a fala do vídeo todo é gerada numa chamada só (entonação contínua) e cortada por cena
  nas pausas entre as palavras; se algo não bater, cai para o modo antigo (uma chamada por cena).
- em qualquer objeto da cena (camada, price, gap...), "cue": "palavra" vira "at" = início da 1ª palavra falada que começa assim.
- NARRATE_SCENES=last: regrava só a última cena (CTA), mantendo as outras vozes.
- dur da cena = duração do áudio + 0,35 s (última cena + 0,8 s).
A chave nunca vai para o repositório.
"""
import base64, json, os, re, subprocess, sys, unicodedata, urllib.request

RR = 'MCCAQZLw1afRobVxJ6KM'  # voz clonada antiga do Rodrigo
CFG = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voz.json')))
HERE = os.path.dirname(os.path.abspath(__file__))
KEY = os.environ['ELEVEN_API_KEY']


def norm(t):
    t = unicodedata.normalize('NFD', t.lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in t if unicodedata.category(c) != 'Mn'))


def tts(text, voice, prev, nxt):
    body = {'text': text, 'model_id': CFG['model_id'], 'voice_settings': CFG['voice_settings']}
    if prev: body['previous_text'] = prev
    if nxt: body['next_text'] = nxt
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_128',
                                 data=json.dumps(body).encode(), headers={'xi-api-key': KEY, 'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.load(r)


def words_from(al):
    out, cur = [], None
    for ch, s, e in zip(al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']):
        if ch.isspace():
            if cur: out.append(cur); cur = None
            continue
        if cur is None: cur = {'w': ch, 's': round(s, 3), 'e': round(e, 3)}
        else: cur['w'] += ch; cur['e'] = round(e, 3)
    if cur: out.append(cur)
    return out


def set_cues(obj, words):
    if isinstance(obj, dict):
        if 'cue' in obj:
            c = norm(obj['cue'])
            hit = next((w for w in words if norm(w['w']).startswith(c)), None)
            if hit is None: raise SystemExit(f'cue "{obj["cue"]}" não encontrado na fala')
            obj['at'] = max(0, round(hit['s'] - 0.15, 3))
        for v in obj.values(): set_cues(v, words)
    elif isinstance(obj, list):
        for v in obj: set_cues(v, words)


def escolher_voz(v):
    """voz do vídeo: "voz" explícita (voice_id ou apelido) > por pilar > padrão (motor/voz.json)."""
    vz = CFG['vozes']
    if v.get('voz'):
        return vz[v['voz']]['voice_id'] if v['voz'] in vz else v['voz']
    pil = (v.get('pilar') or '').lower()
    ap = next((a for k, a in CFG['por_pilar'].items() if k in pil), CFG['padrao'])
    return vz[ap]['voice_id']


def ffdur(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).decode())


def split_points(words, counts):
    """words: lista global com s/e; counts: nº de palavras por cena -> [(ini, fim, idx0, idx1)] em segundos."""
    if sum(counts) != len(words):
        return None
    idx, cuts = 0, [0.0]
    bounds = []
    for c in counts:
        bounds.append((idx, idx + c)); idx += c
    for (a, b), (c2, _) in zip(bounds, bounds[1:]):
        cuts.append(round((words[b - 1]['e'] + words[c2]['s']) / 2, 3))
    cuts.append(None)
    return [(cuts[i], cuts[i + 1], a, b) for i, (a, b) in enumerate(bounds)]


def narrate_whole(v, voice):
    scenes = v['scenes']
    says = [s['say'].strip() for s in scenes]
    r = tts(' '.join(says), voice, None, None)
    full = os.path.join(HERE, 'public', 'voz', f"{v['id']}-full.mp3")
    open(full, 'wb').write(base64.b64decode(r['audio_base64']))
    words = words_from(r['alignment'])
    parts = split_points(words, [len(x.split()) for x in says])
    if not parts:
        print(v['id'], 'contagem de palavras não bateu; usando uma chamada por cena'); return False
    total = ffdur(full)
    for i, (s, (a, b, i0, i1)) in enumerate(zip(scenes, parts)):
        b = b if b is not None else total
        rel = f"voz/{v['id']}-{i + 1:02d}.mp3"
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-to', str(b), '-i', full, '-c:a', 'libmp3lame', '-q:a', '2',
                        os.path.join(HERE, 'public', rel)], check=True)
        w = [{'w': x['w'], 's': round(max(0, x['s'] - a), 3), 'e': round(x['e'] - a, 3)} for x in words[i0:i1]]
        s['voice'] = rel; s['words'] = w
        s['dur'] = round((b - a) + (0.8 if i == len(scenes) - 1 else 0.15), 2)
        set_cues(s, w)
        print(v['id'], i + 1, round(b - a, 2), 's')
    os.remove(full)
    return True


def main():
    week = os.path.abspath(sys.argv[1]); only = sys.argv[2:]
    path = os.path.join(week, 'videos.json'); vids = json.load(open(path))
    os.makedirs(os.path.join(HERE, 'public', 'voz'), exist_ok=True)
    for v in vids:
        if only and v['id'] not in only: continue
        voice = escolher_voz(v)
        if CFG.get('modo') == 'video_inteiro' and not os.environ.get('NARRATE_SCENES') and all(s.get('say') for s in v['scenes']):
            if narrate_whole(v, voice):
                v['narrado'] = True; v['voz_usada'] = voice
                continue
        says = [s.get('say') for s in v['scenes']]
        for i, s in enumerate(v['scenes']):
            if not s.get('say'): continue
            if os.environ.get('NARRATE_SCENES') == 'last' and i != len(v['scenes']) - 1: continue
            voice = s.get('voz') or escolher_voz(v)
            prev = ' '.join(x for x in says[:i] if x)[-300:] or None
            nxt = ' '.join(x for x in says[i + 1:] if x)[:300] or None
            r = tts(s['say'], voice, prev, nxt)
            rel = f"voz/{v['id']}-{i + 1:02d}.mp3"
            open(os.path.join(HERE, 'public', rel), 'wb').write(base64.b64decode(r['audio_base64']))
            dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(HERE, 'public', rel)]).decode())
            w = words_from(r['alignment'])
            s['voice'] = rel; s['words'] = w
            s['dur'] = round(dur + (0.8 if i == len(v['scenes']) - 1 else 0.35), 2)
            set_cues(s, w)
            print(v['id'], i + 1, round(dur, 2), 's')
        v['narrado'] = True
    json.dump(vids, open(path, 'w'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
