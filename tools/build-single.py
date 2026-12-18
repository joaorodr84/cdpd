#!/usr/bin/env python3
"""Junta o site num único ficheiro, dist/cdpd.html, sem dependências externas.
Uso: python3 tools/build-single.py"""
import os, re

raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def ler(p):
    with open(os.path.join(raiz, p), encoding="utf8") as f:
        return f.read()

html = ler("index.html")
css = ler("css/style.css")
html = re.sub(r'<link rel="stylesheet" href="css/style.css">', lambda m: "<style>\n" + css + "\n</style>", html)

def js(m):
    corpo = ler(m.group(1)).replace("</script", "<\\/script")
    return "<script>\n" + corpo + "\n</script>"
html = re.sub(r'<script src="(js/[^"]+)"></script>', js, html)

meta = ('<meta name="claude:search" content="Site em português sobre a Convenção sobre os Direitos das Pessoas com Deficiência. '
        'Mostra os 50 artigos, cada um com um ícone, uma explicação em Leitura Fácil e o texto oficial. '
        'Tem pesquisa, letra ajustável, alto contraste e leitura em voz alta. Também conhecido como Os Meus Direitos.">')
html = html.replace("</title>", "</title>\n" + meta, 1)

os.makedirs(os.path.join(raiz, "dist"), exist_ok=True)
saida = os.path.join(raiz, "dist", "cdpd.html")
with open(saida, "w", encoding="utf8") as f:
    f.write(html)
print(saida, len(html.encode("utf8")) // 1024, "KB")
