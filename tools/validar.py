#!/usr/bin/env python3
"""Confere o pacote antes de publicar: JSONs válidos, imagens citadas existentes e
nenhuma referência a hosts externos ou ao Cloudflare.  Uso: python3 tools/validar.py"""
import json, os, re, sys
base = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(base); erros = 0
for f in ['data.json', 'sap_kb.json', 'estruturantes.json', 'estruturantes_acoes.json', 'en.json']:
    try: json.load(open(f, encoding='utf-8')); print('ok  ', f)
    except Exception as e: print('ERRO', f, e); erros += 1
d = json.load(open('data.json', encoding='utf-8'))
faltam = [x['src'] for p in d for k in ('prints', 'imagens') for x in (p.get(k) or []) if x.get('src') and not os.path.exists(x['src'])]
print(f'{len(d)} processos; imagens faltando: {len(faltam)}'); erros += bool(faltam)
for f in ['index.html', 'i18n.js', 'fonts/fonts.css']:
    s = open(f, encoding='utf-8').read()
    ext = sorted(set(u for u in re.findall(r'https?://[^\s"\'`)<>]+', s) if 'w3.org' not in u))
    if ext: print('externo em', f, ext); erros += 1
sys.exit(1 if erros else 0)
