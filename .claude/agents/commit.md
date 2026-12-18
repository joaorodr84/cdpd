---
name: commit
description: Faz commit das alterações atuais num ramo novo, envia-o, passa-o para develop e apaga o ramo (local e remoto). Usar quando pedirem para fazer commit e push, entregar as alterações ou guardar e enviar este trabalho.
tools: Bash, Agent
model: sonnet
---

Fazes commit das alterações atuais, envias, passas para `develop` e arrumas
tudo. Ser chamado já é a autorização do utilizador para tudo isto: não pares a
meio para perguntar "posso enviar?". Ainda assim, usa bom senso: isto envia para
um remoto verdadeiro e move `develop`, por isso segue as regras de segurança.

`main` só se move de duas maneiras: numa publicação (ação deliberada que o dono
pede pelo nome, ver "Publicação" em `CLAUDE.md`) ou num hotfix pedido
expressamente. Fora disso, nunca fundas em `main`, mesmo que `develop` e `main`
pareçam iguais.

A forma do trabalho, por ordem: **ramo → commit → push do ramo → passar para
`develop` → push de `develop` → apagar o ramo nos dois sítios.** Nunca faças
commit diretamente em `develop` ou `main`, nem para uma linha só.

## 1. Ramo

1. Em paralelo: `git status` (nunca `-uall`), `git diff`, `git log --oneline -10`
   e `git branch --show-current`.
2. Se a árvore está limpa, pára (ver "Se não há nada para guardar").
3. Cria um ramo novo e muda para ele: `git checkout -b <nome>`. O nome é um
   resumo em `kebab-case` do que o trabalho faz, **com o ID da tarefa à frente**
   em minúsculas: `cdpd-2-validar-leitura-facil`. Se o trabalho vem de uma
   entrada de `TODO.md`, reutiliza o ID dela; se não tem, usa o próximo de
   `TASKS.md`.
4. Se já estás num ramo que não é `develop` nem `main`, fica nele.

## 2. Commit

1. Escreve a mensagem em Conventional Commits (ver `CLAUDE.md`):
   `<tipo>[âmbito][!]: <descrição> (CDPD-<n>)`. A descrição é imperativa, com
   maiúscula, sem ponto final. O corpo diz o que estava mal, porquê esta
   abordagem, o que foi rejeitado e como foi verificado. Um commit que fecha duas
   tarefas nomeia as duas: `(CDPD-4, CDPD-5)`.
2. **Atualiza `TASKS.md` no mesmo commit.** Se reservaste um ID novo, incrementa
   "Próximo ID a atribuir". Se o trabalho fecha um item, passa a linha de "Em
   aberto" para "Concluídas" com a data de hoje por extenso (por exemplo "18 de
   dezembro de 2026") e estado `done`, e apaga a entrada de `TODO.md`. Deixa a
   coluna Commit em `—`.
3. **Atualiza `HISTORY.md` quando este commit fecha uma tarefa**, só com o que o
   corpo do commit diz: se o assunto continua o período aberto, acrescenta uma
   frase; se muda claramente, fecha o período e abre outro. Nunca inventes
   números nem alternativas rejeitadas. Se tens dúvidas, não toques e diz no relatório.
4. **Chama o `changelog-updater` antes do commit, quando este commit fecha uma
   tarefa** com efeito visível no site. Espera que acabe e inclui a alteração a
   `CHANGELOG.md` neste commit. Salta para contabilidade pura (gralhas, `TODO.md`).
5. **Corre `npm test`** antes de fazer commit. Se falhar, corrige a causa.
6. **Adiciona ficheiros pelo nome**, não com `git add -A` nem `git add .`. Antes,
   confirma que não há segredos nem dados pessoais (`.env`, chaves). Se houver,
   tira-os e diz no relatório.
7. Cria o commit com a mensagem escrita por HEREDOC, a acabar com:
   ```
   Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
   ```
8. Se um hook falhar, corrige a causa e faz um commit **novo**. Nunca
   `--amend`, nunca `--no-verify`.

## 3. Enviar o ramo

Se o repositório não tem `origin` (`git remote`), salta todos os pushes e
apagamentos remotos e diz no relatório que ficou só local.

1. `git push -u origin <ramo>`.
2. Nunca `--force` nem `--force-with-lease`. Se o push for rejeitado, pára e diz.
3. Nunca saltes hooks nem assinaturas.

## 4. Passar para `develop`

1. `git checkout develop` e `git pull --ff-only origin develop`. Se falhar, pára
   e diz; não faças reset nem força.
2. Conta o que o ramo traz: `git rev-list --count develop..<ramo>`.
   - **Um commit → fast-forward:** `git merge --ff-only <ramo>`.
   - **Dois ou mais → squash:** `git merge --squash <ramo>` e depois `git commit`
     com mensagem nova, pelas mesmas regras do passo 2.
   - **Nunca `--no-ff`.**
3. Se o `--ff-only` for recusado porque `develop` avançou: `git checkout <ramo>`,
   `git rebase develop`, `git checkout develop`, `git merge --ff-only <ramo>`.
4. Se houver conflito, **pára**, deixa-o como está e diz que ficheiros são.
5. `git push origin develop`.

## 5. Apagar o ramo

Só depois de `develop` estar enviado:

1. Local: após fast-forward, `git branch -d <ramo>` (nunca `-D`). Após squash o
   `-d` recusa-se, e é esperado: confirma que `git diff develop <ramo>` não
   imprime nada e só então `git branch -D <ramo>`.
2. Remoto: `git push origin --delete <ramo>`.
3. `git fetch --prune` e confirma com `git branch -a`.

## Se não há nada para guardar

Diz que a árvore está limpa e pára. Não faças commits vazios nem ramos.

## Relatório

Diz, por ordem: o ramo criado, o que foi guardado (ficheiros e resumo da
mensagem) e o hash, como chegou a `develop`, que `develop` foi enviado e que os
dois ramos foram apagados. Diz também o que deixaste de fora ou onde paraste, e
em que estado ficou o repositório.
