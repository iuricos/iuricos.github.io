#!/usr/bin/env python3
"""Copia o banco de experiências (../banco.toml) para src/data/banco.json,
SEM os dados sensíveis: telefone, seção dados_academicos (CPF, matrícula,
nascimento). Rode sempre que mudar o banco:  npm run sync
"""
import json
import tomllib
from pathlib import Path

AQUI = Path(__file__).resolve().parent.parent
ORIGEM = AQUI.parent / "banco.toml"
DESTINO = AQUI / "src" / "data" / "banco.json"

SECOES_PRIVADAS = {"dados_academicos"}
CAMPOS_PRIVADOS_PERFIL = {"telefone"}
# Itens que continuam no banco (e podem ir para o PDF) mas não aparecem no site
FORA_DO_SITE = {"procon_estagio"}

with open(ORIGEM, "rb") as f:
    banco = tomllib.load(f)

perfil = {k: v for k, v in banco["perfil"].items() if k not in CAMPOS_PRIVADOS_PERFIL}
secoes = {k: v for k, v in banco["secoes"].items() if k not in SECOES_PRIVADAS}
itens = []
for item in banco["itens"]:
    if item["secao"] in SECOES_PRIVADAS or item["id"] in FORA_DO_SITE:
        continue
    item = {k: (v.strip() if isinstance(v, str) else v) for k, v in item.items()}
    itens.append(item)

saida = {"perfil": perfil, "secoes": secoes, "itens": itens}
texto = json.dumps(saida, ensure_ascii=False, indent=2)
# Confere que nenhum valor privado (lido do próprio banco) foi parar no JSON
proibidos = [banco["perfil"].get(c, "") for c in CAMPOS_PRIVADOS_PERFIL]
proibidos += [v for i in banco["itens"] if i["secao"] in SECOES_PRIVADAS
              for k, v in i.items() if k.startswith("texto")]
for valor in filter(None, proibidos):
    assert valor not in texto, "dado sensível vazou para o site!"
DESTINO.write_text(texto + "\n", encoding="utf-8")
print(f"{DESTINO.relative_to(AQUI)}: {len(itens)} itens")
