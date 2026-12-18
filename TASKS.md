# Registo de tarefas do CDPD

Cada tarefa tem um ID da forma `CDPD-<n>`. Os IDs atribuem-se uma só vez, nunca
se reutilizam e nunca se renumeram.

**Próximo ID a atribuir: `CDPD-10`**

Se este ficheiro e o histórico discordarem, o histórico ganha:

```sh
git log --oneline | grep -oE 'CDPD-[0-9]+' | sort -t- -k2 -n | tail -1
```

## Em aberto

| ID | Pri | Tarefa | Estado | Commit |
| --- | --- | --- | --- | --- |
| CDPD-2 | P1 | Validar as explicações em Leitura Fácil com pessoas com deficiência intelectual e corrigir o que for difícil | open | — |
| CDPD-3 | P2 | Conferir o texto oficial do site com a versão publicada no Diário da República (Resolução da AR n.º 56/2009): o PDF usado é uma tradução do GDDC, com "Comissão" e outra ortografia | open | — |
| CDPD-4 | P2 | Publicar no GitHub Pages (primeira publicação, de `develop` para `main`) | open | — |
| CDPD-5 | P2 | Testar com leitor de ecrã (NVDA no Windows, VoiceOver no iPhone) e com zoom de 200% | open | — |
| CDPD-6 | P3 | Substituir ou melhorar os ícones com ilustrações feitas por um ilustrador, em estilo Leitura Fácil | open | — |
| CDPD-7 | P3 | Tornar o site utilizável sem internet (PWA) | open | — |
| CDPD-8 | P4 | Acrescentar o Protocolo Opcional e o preâmbulo | open | — |

## Concluídas

| ID | Tarefa | Estado | Data | Commit |
| --- | --- | --- | --- | --- |
| CDPD-1 | Site inicial: 50 artigos com ícone, Leitura Fácil e texto oficial; pesquisa, tamanho de letra, alto contraste e leitura em voz alta | done | 18 de dezembro de 2026 | — |
| CDPD-9 | Rotas com hash simples (`#artigo-12`) e botão de imprimir escondido dentro de molduras, para a versão publicada como página única | done | 18 de dezembro de 2026 | — |
