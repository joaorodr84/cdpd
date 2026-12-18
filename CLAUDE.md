# Os Meus Direitos (CDPD)

Mini site em português sobre a Convenção sobre os Direitos das Pessoas com
Deficiência: os 50 artigos, cada um com um ícone, uma explicação em Leitura
Fácil e o texto oficial. Site estático (HTML, CSS e JavaScript simples, sem
dependências), pronto para o GitHub Pages.

## Estrutura

| Caminho | O que é |
| --- | --- |
| `index.html`, `css/style.css` | Página única, navegação por `#inicio`, `#artigo-12`, `#sobre` |
| `js/data.js` | Os 50 artigos: título simples, pontos em Leitura Fácil, exemplo, palavras difíceis, grupo, ícone |
| `js/icons.js` | Os ícones SVG, desenhados para este projeto (grelha 64×64) |
| `js/oficial.js` | **Gerado.** Texto oficial de cada artigo, extraído do PDF. Não editar à mão |
| `js/app.js` | Rotas, pesquisa, tamanho de letra, contraste, "Ouvir este artigo" |
| `tools/extrair_oficial.py` | `pdftotext` → `js/oficial.js` |
| `tools/check-data.js` | Verificação dos dados (`npm test`) |
| `tools/build-single.py` | Junta tudo num único `dist/cdpd.html` (para partilhar ou publicar como página única) |

## Regras de conteúdo

- **Texto oficial é intocável.** Vem do PDF, por `tools/extrair_oficial.py`.
  Mantém a ortografia do original. Se o PDF mudar, corre o script outra vez.
- **Leitura Fácil.** Uma ideia por frase, frases curtas (verificadas por
  `npm test`: no máximo 22 palavras), palavras simples, sem metáforas. Cada
  palavra difícil vai para `w` com o significado. Cada ponto tem de se poder
  confirmar no texto oficial do artigo; o que for exemplo vai em `x`.
- **Não copiar** versões de Leitura Fácil de terceiros (por exemplo a da
  FENACERCI). As explicações são escritas de raiz.
- **Validação.** As explicações ainda não foram validadas por pessoas com
  deficiência intelectual (CDPD-2). A página "Sobre" diz isso mesmo; só se tira
  o aviso depois de a validação estar feita.
- **Datas** em texto, em português, por ordem dia, mês, ano:
  "18 de dezembro de 2026". Nunca no formato americano.
- **Ícones** originais, sem personagens nem marcas. Cor só pelas variáveis
  `--ink`, `--accent`, `--paper2` (alto contraste funciona sozinho).

## Acessibilidade

O site é sobre acessibilidade, por isso não pode falhar nisso. Qualquer
alteração à interface é vista no telemóvel e no modo de alto contraste, e com
o teclado (Tab, Enter) antes de entrar. Contraste mínimo AA, alvos com pelo
menos 44 px, foco visível, `lang="pt-PT"`, nada que dependa só da cor.

## Ramo antes de trabalhar

Cria o ramo antes da primeira edição. Quando um pedido vai mudar ficheiros
(código, texto, `TODO.md`, documentos), a primeira ação é
`git checkout -b <nome>` a partir de `develop`.

- `<nome>` é um resumo em `kebab-case` com o ID da tarefa à frente:
  `cdpd-2-validar-leitura-facil`.
- Se já estás num ramo que não é `develop` nem `main`, fica nele.
- Não crias ramo para trabalho só de leitura.
- Não peças permissão: esta regra é a autorização permanente.

`develop` e `main` são os dois ramos permanentes. Tudo o que está em curso vai
para `develop`; `main` só avança numa publicação (ver abaixo). O agente `commit`
([.claude/agents/commit.md](.claude/agents/commit.md)) trata de: commit →
passar para `develop` (fast-forward ou squash) → apagar o ramo.

## Publicação

`main` é o que está publicado (GitHub Pages). Só muda quando o dono pede
("publica", "lança a versão X"):

1. Atualiza a versão em `package.json` se ainda não foi alterada em `develop`.
2. `git checkout main && git merge --ff-only develop` e push. Se não der
   fast-forward, pára e pergunta. Nunca forçar nem fazer rebase de `main`.
3. Etiqueta `vX.Y.Z` e push da etiqueta.

## Fim de uma tarefa

1. Faz as alterações e o commit, com o ID da tarefa no assunto.
2. Faz a contabilidade no mesmo commit: passa a tarefa para Concluídas em
   `TASKS.md` (estado `done`, data de hoje) e apaga a entrada de `TODO.md`.
3. Só depois dás o resumo. A tarefa só está concluída quando esse commit existe.

## IDs de tarefa

Cada tarefa tem um ID `CDPD-<n>`, registado em [TASKS.md](TASKS.md), que tem no
topo o próximo número livre: usa-o e incrementa-o no mesmo commit.

**O ID reserva-se quando a tarefa é escrita, não quando é entregue.** Uma
entrada nova em `TODO.md` recebe logo um ID; o commit que a fecha usa o mesmo.

- Assunto do commit: `feat: Adicionar a pesquisa por assunto (CDPD-9)`.
- Ramo: `cdpd-9-pesquisa`.
- Contabilidade (gralhas, formatação, arrumar o `TODO.md`) pode ir sem número.
- Nunca renumerar, nunca reutilizar.

Se `TASKS.md` e o histórico discordarem, o histórico ganha:

```sh
git log --oneline | grep -oE 'CDPD-[0-9]+' | sort -t- -k2 -n | tail -1
```

## Mensagens de commit

[Conventional Commits 1.0.0](https://www.conventionalcommits.org/pt-br/v1.0.0/):

```text
<tipo>[âmbito][!]: <descrição> (CDPD-<n>)

[corpo]

[rodapés]
```

- **Tipo** obrigatório, em minúsculas: `feat`, `fix`, e para o que não muda
  comportamento `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.
  Mudanças só de texto de Leitura Fácil são `feat` (novo) ou `fix` (corrige erro).
- **Âmbito** diz a área (`feat(artigos):`), nunca a tarefa.
- **Descrição**: imperativo simples, com maiúscula, sem ponto final.
- **Corpo**: o que estava mal ou em falta, porquê esta abordagem, o que foi
  rejeitado e como foi verificado.

## Testes

`npm test` corre `tools/check-data.js`: 50 artigos seguidos, todos com ícone,
grupo certo, frases curtas, texto oficial presente em todos. Uma alteração aos
dados passa por aqui; uma alteração à interface é vista também num navegador.

## Onde vivem as decisões

Nos corpos dos commits e nos comentários do código. `TODO.md`, `TASKS.md`,
`CHANGELOG.md` e `HISTORY.md` são a exceção: o que está planeado, que ID tem, o
que foi entregue e a história por trás.
