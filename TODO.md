# CDPD — o que falta fazer

A lista ativa. Cada item tem um ID `CDPD-<n>` registado em [TASKS.md](TASKS.md).
Um item sai deste ficheiro no commit que o fecha.

## Prioridades

Cada item leva uma etiqueta `[P1]` a `[P4]`, atribuída no momento em que o item
é escrito, nunca deixada para depois. Um palpite serve; a prioridade pode
mudar a qualquer momento, o ID nunca.

- **P1 — a seguir.** Está diagnosticado, o trabalho está definido e o ganho é imediato.
- **P2 — na fila.** Tem valor ou risco reais, mas precisa de uma decisão ou de um bloco de trabalho próprio.
- **P3 — desejável, sem pressa.**
- **P4 — talvez um dia.**

## Lista

### Conteúdo

- **CDPD-2 · [P1]** Validar as explicações em Leitura Fácil com pessoas com
  deficiência intelectual. É uma parte essencial da Leitura Fácil: só quem a lê
  diz se percebe. Sugestão: pedir ajuda a uma associação (por exemplo a rede do
  CVI) e fazer uma sessão curta com 4 a 6 artigos. Anotar o que não percebem e
  reescrever. Quando estiver feito, atualizar o aviso na página "Sobre".
- **CDPD-3 · [P2]** O texto oficial vem de um PDF do Gabinete de Documentação e
  Direito Comparado (PGR), que usa "Comissão" e a ortografia anterior ao Acordo.
  Conferir com a versão do Diário da República, 1.ª série, n.º 146, de 30 de
  julho de 2009, e decidir qual fica. Os títulos oficiais mostrados no site vêm
  de `OFICIAL_TITULOS`, por isso mudam sozinhos com `tools/extrair_oficial.py`.
  Depois confirmar que as explicações dos artigos 34 a 39 usam o mesmo nome
  (hoje "Comissão").
- **CDPD-8 · [P4]** Acrescentar o preâmbulo e o Protocolo Opcional, se fizerem falta.

### Publicação e qualidade

- **CDPD-4 · [P2]** Primeira publicação no GitHub Pages: avançar `main` para
  `develop`, ativar Pages em `main` (raiz), etiquetar `v0.1.0`.
- **CDPD-5 · [P2]** Testar com NVDA e VoiceOver, e com zoom de 200%. Ver
  sobretudo a ordem de leitura dos pontos numerados, o botão "Ouvir este
  artigo" e o foco ao mudar de artigo.
- **CDPD-6 · [P3]** Ilustrações de um ilustrador, em estilo Leitura Fácil (contorno
  forte, uma ideia por imagem), no lugar dos ícones simples. Os ícones atuais
  servem como brief.
- **CDPD-7 · [P3]** PWA: `manifest` e `service worker`, para funcionar sem internet.
