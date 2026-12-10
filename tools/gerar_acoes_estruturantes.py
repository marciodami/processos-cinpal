#!/usr/bin/env python3
"""Regera estruturantes_acoes.json a partir da planilha 'Matriz Master de Atividades Estruturantes'
(aba Plano 5W1H, exportada como CSV separado por ponto e vírgula).

Uso:  python3 tools/gerar_acoes_estruturantes.py caminho/da/planilha.csv [estruturantes_acoes.json]

Colunas esperadas (na ordem): ID da Atividade; Atividade; Fase; Nº da Ação; O Quê; Por Quê; Quando;
Onde; Quem; Como; Entregável; Evidência; Status; Observação.
O script não altera estruturantes.json (as fichas e o mapa); ele só atualiza o plano de ação de cada ID.
Ao final, lista IDs da planilha que não aparecem em nenhuma ficha (precisam ser encaixados à mão).
"""
import csv, io, json, sys, os
if len(sys.argv) < 2: sys.exit(__doc__)
raw = open(sys.argv[1], 'rb').read()
for enc in ('utf-8-sig', 'cp1252'):
    try: txt = raw.decode(enc); break
    except UnicodeDecodeError: pass
rows = list(csv.reader(io.StringIO(txt), delimiter=';'))[1:]
ac = {}
for r in rows:
    r = [c.strip() for c in r] + [''] * 14
    if not r[0]: continue
    d = ac.setdefault(r[0], {'f': r[2], 'a': []})
    d['a'].append([r[3], r[4], r[5], r[6], r[7], r[8], r[9], r[10], r[11], r[12], r[13]])
base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(base, 'estruturantes_acoes.json')
json.dump(ac, open(out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
est = json.load(open(os.path.join(base, 'estruturantes.json'), encoding='utf-8'))
usados = {i for m in est.values() for p in m['P'] for i in p.get('ids', [])}
print(f'{len(ac)} atividades e {len(rows)} ações gravadas em {out}')
fora = sorted(set(ac) - usados)
if fora: print('Atenção: IDs sem ficha em estruturantes.json:', ', '.join(fora))
