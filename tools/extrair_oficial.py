#!/usr/bin/env python3
"""Extrai o texto oficial dos 50 artigos a partir do PDF e gera js/oficial.js.
Uso: python3 tools/extrair_oficial.py <ficheiro.pdf> <saida oficial.js>"""
import re, subprocess, sys, json

pdf, saida = sys.argv[1], sys.argv[2]
txt = subprocess.run(["pdftotext", "-layout", pdf, "-"], capture_output=True, text=True, check=True).stdout
linhas = txt.split("\n")

rodape = re.compile(r"Rua do Vale de Pereiro|correio@gddc\.pt|^\s*\d{1,2}\s*$")
cab = re.compile(r"^\s*Artigo (\d+)\.º\s*$")
marca = re.compile(r"^(\d+\.\s|[a-z]\)\s|[ivx]+\)\s|\d+\)\s|-\s)")

limpas = []
for l in linhas:
    if rodape.search(l):
        continue
    limpas.append(l.rstrip())

artigos, atual = {}, None
for l in limpas:
    m = cab.match(l)
    if m:
        atual = int(m.group(1)); artigos[atual] = []
        continue
    if atual is not None:
        artigos[atual].append(l)

def juntar(blocos):
    """blocos: linhas (com vazias). 1.ª linha(s) até à 1.ª vazia = título."""
    i = 0
    while i < len(blocos) and not blocos[i].strip():
        i += 1
    tit = []
    while i < len(blocos) and blocos[i].strip():
        tit.append(blocos[i].strip()); i += 1
    corpo = [b.strip() for b in blocos[i:] if b.strip()]
    pars = []
    for l in corpo:
        if not pars:
            pars.append(l); continue
        prev = pars[-1]
        novo = bool(marca.match(l)) or (re.search(r"[.:;]$", prev) and re.match(r"^[A-ZÀ-Ý0-9]", l))
        if novo:
            pars.append(l)
        elif prev.endswith("-"):
            pars[-1] = prev + l
        else:
            pars[-1] = prev + " " + l
    return " ".join(tit), pars

out, titulos = {}, {}
for n in range(1, 51):
    t, p = juntar(artigos[n])
    titulos[n] = t
    out[n] = "\n".join(p).replace("; «", ";\n«")

with open(saida, "w", encoding="utf8") as f:
    f.write("/* Texto oficial de cada artigo (versão portuguesa).\n"
            "   Gerado por tools/extrair_oficial.py a partir do PDF oficial da Convenção.\n"
            "   Fonte: Convenção sobre os Direitos das Pessoas com Deficiência, adotada a 13 de dezembro de 2006\n"
            "   (resolução A/RES/61/106) e aberta à assinatura em Nova Iorque a 30 de março de 2007.\n"
            "   Origem: PDF da tradução portuguesa do Gabinete de Documentação e Direito Comparado (PGR). Em Portugal, a Convenção foi aprovada\n"
            "   pela Resolução da Assembleia da República n.º 56/2009; os títulos e a ortografia deste PDF podem diferir da versão do Diário da República.\n"
            "   Não editar à mão: o texto deve ficar igual ao oficial. */\n")
    f.write("window.OFICIAL = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
    f.write("window.OFICIAL_TITULOS = " + json.dumps(titulos, ensure_ascii=False, indent=1) + ";\n")
print("artigos:", len(out))
