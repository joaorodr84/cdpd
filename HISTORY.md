# A construção do Os Meus Direitos

**Relatório do projeto · 18 de dezembro de 2026**

A história por trás de [CHANGELOG.md](CHANGELOG.md): períodos de trabalho
ligados entre si, não uma linha por commit. Cada período diz o que se queria
resolver, o que se escolheu e o que ficou de fora, com os números que
justificaram a decisão. Escreve-se quando uma tarefa fecha, e só com o que o
corpo do commit diz.

## Do pedido ao primeiro site (18 de dezembro de 2026)

**Em palavras simples:** num só dia nasceu um site com os 50 artigos da
Convenção, cada um com ícone, Leitura Fácil e texto oficial.

A ideia veio de querer um site pequeno sobre a Convenção, "bem ilustrado e bem
formatado", com explicações para pessoas com deficiência intelectual. O termo
certo para isso é Leitura Fácil.

- **Texto oficial.** Não foi possível obtê-lo palavra por palavra pelas
  ferramentas da sessão: a leitura web só devolvia resumos e a rede não chegava
  aos sites oficiais. Resolveu-se com o PDF que o João enviou, e
  `tools/extrair_oficial.py` separa-o por artigo. As explicações foram
  confrontadas com o texto dos 50 artigos e corrigidas onde diziam mais do que o
  texto (por exemplo, no artigo 47, a revisão da Convenção, e nos artigos 34 a 39,
  onde o PDF diz "Comissão" e não "Comité").
- **Leitura Fácil.** Escrita de raiz, sem copiar a versão da FENACERCI, que tem
  direitos de autor. Frases curtas (no máximo 22 palavras, verificado) e palavras
  difíceis explicadas à parte.
- **Ícones.** 50 ícones SVG originais, todos diferentes, no mesmo estilo, em vez
  de pictogramas de terceiros, para não ter problemas de licença.
- **O que ficou de fora.** A validação com pessoas com deficiência intelectual
  (CDPD-2), o preâmbulo e o Protocolo Opcional (CDPD-8).
