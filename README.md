# Os Meus Direitos

Um mini site sobre a **Convenção sobre os Direitos das Pessoas com Deficiência**
(Nações Unidas, 2006). Tem os 50 artigos, cada um com:

- um ícone;
- uma explicação em **Leitura Fácil**: frases curtas, uma ideia de cada vez e
  palavras difíceis explicadas;
- o texto oficial.

Tem também pesquisa por assunto, tamanho de letra ajustável, modo de alto
contraste, leitura em voz alta e impressão.

> As explicações em Leitura Fácil ainda não foram validadas por pessoas com
> deficiência intelectual. Não substituem o texto oficial.

## Ver o site

Abre `index.html` no navegador, ou:

```sh
npm run serve   # http://localhost:8080
```

Não tem dependências. Para um único ficheiro partilhável: `npm run build`
(cria `dist/cdpd.html`).

## Trabalhar no projeto

As regras do projeto estão em [CLAUDE.md](CLAUDE.md). O que falta fazer está em
[TODO.md](TODO.md), e o que já foi feito em [CHANGELOG.md](CHANGELOG.md).

```sh
npm test   # verifica os 50 artigos, os ícones e o texto oficial
```

Para atualizar o texto oficial a partir de um PDF:

```sh
python3 tools/extrair_oficial.py caminho/para/convencao.pdf js/oficial.js
```

(precisa de `pdftotext`, do pacote `poppler-utils`).

## Fonte do texto oficial

Convenção sobre os Direitos das Pessoas com Deficiência, adotada pelas Nações
Unidas em 13 de dezembro de 2006 e aberta à assinatura em Nova Iorque em 30 de
março de 2007. Versão portuguesa: tradução do Gabinete de Documentação e Direito
Comparado (Procuradoria-Geral da República). Em Portugal, foi aprovada pela
Resolução da Assembleia da República n.º 56/2009.
