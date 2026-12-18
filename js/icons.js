/* Ícones originais, desenhados para este projeto. Grelha 64x64.
   Traço: var(--ink). Preenchimento de destaque: var(--accent).
   Convenção: class="a" = preenchimento de destaque; class="b" = preenchimento claro. */
(function () {
  var I = {
    livro: '<path class="a" d="M8 14h20a4 4 0 0 1 4 4v34a4 4 0 0 0-4-4H8z"/><path class="b" d="M56 14H36a4 4 0 0 0-4 4v34a4 4 0 0 1 4-4h20z"/><path d="M14 24h12M14 32h12M38 24h12M38 32h12"/>',
    baloes: '<path class="a" d="M6 10h30a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H20l-9 8v-8H6a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z"/><path class="b" d="M26 36h28a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-3v7l-8-7H26a4 4 0 0 1-4-4V40a4 4 0 0 1 4-4z"/><path d="M10 18h22M10 24h14"/>',
    estrela: '<path class="a" d="M32 5l7.4 15 16.6 2.4-12 11.7 2.8 16.5L32 42.8 17.2 50.6 20 34.1 8 22.4 24.6 20z"/>',
    lista: '<rect class="b" x="12" y="8" width="40" height="50" rx="5"/><rect class="a" x="23" y="4" width="18" height="9" rx="3"/><path d="M20 26l4 4 7-8M20 40l4 4 7-8M38 27h8M38 41h8"/>',
    igual: '<circle class="a" cx="32" cy="32" r="26"/><path d="M20 25h24M20 39h24" stroke-width="5"/>',
    mulher: '<circle class="b" cx="32" cy="14" r="8"/><path class="a" d="M32 24c-5 0-8 3-9 8l-5 16h28l-5-16c-1-5-4-8-9-8z"/><path d="M26 48v10M38 48v10"/>',
    crianca: '<circle class="b" cx="26" cy="22" r="10"/><path class="a" d="M18 34h16l3 16H15z"/><path d="M20 50v8M32 50v8"/><path d="M44 8a8 9 0 1 1 0 18 8 9 0 0 1 0-18z" class="a"/><path d="M44 26c0 6-6 8-10 14"/>',
    megafone: '<path class="a" d="M8 24h12l22-12v40L20 40H8a3 3 0 0 1-3-3V27a3 3 0 0 1 3-3z"/><path d="M14 40l4 14h8l-4-14"/><path d="M50 24c3 3 3 13 0 16M56 18c6 7 6 21 0 28"/>',
    rampa: '<path class="a" d="M6 52h52M6 52L40 22v30"/><path class="b" d="M40 22h18v30H40z"/><path d="M12 46l8-7"/>',
    coracao: '<path class="a" d="M32 55C12 40 6 30 6 21a12 12 0 0 1 26-5 12 12 0 0 1 26 5c0 9-6 19-26 34z"/><path d="M14 30h10l4-7 6 12 4-5h10" stroke-width="2.6"/>',
    aviso: '<path class="a" d="M32 6L60 55H4z"/><path d="M32 22v17" stroke-width="5"/><circle cx="32" cy="47" r="2.6" fill="var(--ink)"/>',
    documento: '<path class="b" d="M14 6h26l12 12v40H14z"/><path class="a" d="M40 6v12h12"/><path d="M22 28h22M22 36h22"/><circle class="a" cx="36" cy="49" r="7"/><path d="M32 54l-2 8 6-3 6 3-2-8"/>',
    balanca: '<path d="M32 8v44M18 54h28"/><path d="M12 18h40"/><path d="M12 18L5 36h14zM52 18l-7 18h14z" class="b"/><path class="a" d="M5 36a7 6 0 0 0 14 0zM45 36a7 6 0 0 0 14 0z"/><circle class="a" cx="32" cy="10" r="3.5"/>',
    cadeado_aberto: '<rect class="a" x="12" y="28" width="40" height="28" rx="5"/><path d="M20 28V19a12 12 0 0 1 23-4"/><circle cx="32" cy="41" r="4" class="b"/><path d="M32 44v6"/>',
    stop: '<path class="a" d="M21 5h22l16 16v22L43 59H21L5 43V21z"/><path d="M20 32h24" stroke-width="6"/>',
    escudo: '<path class="a" d="M32 5l22 8v16c0 14-9 25-22 30C19 54 10 43 10 29V13z"/><path class="b" d="M32 44c-9-6-12-10-12-14a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 4-3 8-12 14z"/>',
    pessoa_aura: '<circle class="b" cx="32" cy="32" r="27" stroke-dasharray="4 5"/><circle class="a" cx="32" cy="22" r="7"/><path class="a" d="M20 48c0-9 5-14 12-14s12 5 12 14z"/>',
    passaporte: '<rect class="a" x="12" y="5" width="40" height="54" rx="5"/><circle class="b" cx="32" cy="26" r="11"/><path d="M21 26h22M32 15c-5 6-5 16 0 22M32 15c5 6 5 16 0 22"/><path d="M20 48h24"/>',
    casa: '<path class="a" d="M6 30L32 7l26 23z"/><path class="b" d="M14 28v28h36V28"/><rect class="a" x="26" y="38" width="12" height="18"/><circle cx="35" cy="48" r="1.2" fill="var(--ink)"/><path d="M46 16V9h6v12"/>',
    cadeira_rodas: '<circle class="b" cx="20" cy="42" r="14"/><circle cx="20" cy="42" r="2"/><circle class="a" cx="26" cy="10" r="5"/><path d="M26 17v18h16l8 14M26 28h14M40 35l-4 9M46 56l6-8"/><circle cx="50" cy="56" r="3" fill="var(--ink)"/>',
    info: '<path class="a" d="M8 8h48a4 4 0 0 1 4 4v30a4 4 0 0 1-4 4H30l-10 10V46H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z"/><circle cx="32" cy="18" r="3.4" fill="var(--ink)"/><path d="M32 26v14" stroke-width="5"/>',
    olho_riscado: '<path class="b" d="M3 32C12 18 22 12 32 12s20 6 29 20c-9 14-19 20-29 20S12 46 3 32z"/><circle class="a" cx="32" cy="32" r="10"/><circle cx="32" cy="32" r="3" fill="var(--ink)"/><path d="M10 56L54 8" stroke-width="5"/>',
    familia: '<circle class="b" cx="17" cy="14" r="6"/><circle class="b" cx="43" cy="14" r="6"/><circle class="a" cx="30" cy="30" r="5"/><path class="b" d="M7 38c0-8 4-14 10-14s10 6 10 14zM33 38c0-8 4-14 10-14s10 6 10 14z"/><path class="a" d="M21 52c0-8 4-13 9-13s9 5 9 13z"/>',
    capelo: '<path class="a" d="M32 8L3 22l29 14 29-14z"/><path class="b" d="M14 30v14c0 6 8 10 18 10s18-4 18-10V30L32 38z"/><path d="M58 24v18"/><circle class="a" cx="58" cy="46" r="3"/>',
    cruz_saude: '<circle class="b" cx="32" cy="32" r="27"/><path class="a" d="M26 14h12v12h12v12H38v12H26V38H14V26h12z"/>',
    escada: '<path class="a" d="M6 56h12V44h12V32h12V20h16v36z"/><path d="M6 56h52"/><path d="M12 36l12-14" stroke-width="3.5"/><path d="M16 22h9v9" stroke-width="3.5"/>',
    mala: '<rect class="a" x="6" y="18" width="52" height="38" rx="6"/><path class="b" d="M22 18v-6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v6"/><path d="M6 34h52"/><rect class="b" x="27" y="30" width="10" height="8" rx="2"/>',
    moeda: '<circle class="a" cx="32" cy="32" r="26"/><circle class="b" cx="32" cy="32" r="18"/><path d="M40 24a10 10 0 1 0 0 16M22 29h14M22 35h14" stroke-width="3.6"/>',
    urna: '<path class="a" d="M10 30h44l-3 28H13z"/><path d="M22 30h20" stroke-width="5"/><path class="b" d="M20 6h24v22H20z"/><path d="M26 15l4 4 8-9"/>',
    bola: '<circle class="a" cx="32" cy="32" r="26"/><path class="b" d="M32 20l11 8-4 13H25l-4-13z"/><path d="M32 6v14M43 28l15-5M39 41l8 12M25 41l-8 12M21 28L6 23"/>',
    grafico: '<path d="M6 6v52h52"/><rect class="b" x="14" y="36" width="9" height="18"/><rect class="a" x="28" y="22" width="9" height="32"/><rect class="b" x="42" y="12" width="9" height="42"/>',
    globo: '<circle class="a" cx="32" cy="32" r="26"/><path d="M6 32h52M32 6c-14 14-14 38 0 52M32 6c14 14 14 38 0 52M10 18h44M10 46h44" fill="none"/>',
    lupa_visto: '<circle class="b" cx="26" cy="26" r="19"/><path d="M40 40l18 18" stroke-width="7"/><path d="M16 26l7 7 13-14" fill="none" stroke-width="5"/>',
    grupo: '<circle class="a" cx="32" cy="16" r="8"/><path class="a" d="M18 44c0-10 6-17 14-17s14 7 14 17z"/><circle class="b" cx="12" cy="24" r="6"/><circle class="b" cx="52" cy="24" r="6"/><path class="b" d="M2 48c0-8 4-14 10-14 2 0 4 1 5 2-3 3-5 7-5 12zM62 48c0-8-4-14-10-14-2 0-4 1-5 2 3 3 5 7 5 12z"/>',
    relatorio: '<path class="b" d="M12 6h30l12 12v40H12z"/><path class="a" d="M42 6v12h12"/><path d="M20 28h24M20 36h24"/><path class="a" d="M22 48l6-6 5 4 8-9"/>',
    lupa_doc: '<path class="b" d="M8 6h28l10 10v20H8z"/><path d="M16 18h16M16 26h16"/><circle class="a" cx="40" cy="40" r="13"/><path d="M50 50l10 10" stroke-width="6"/>',
    trocar: '<path class="a" d="M6 22h38V12l14 14-14 14V30H6z"/><path class="b" d="M58 42H20v-10L6 46l14 14V50h38z"/>',
    rede: '<path d="M32 20v12M32 32L14 46M32 32l18 14M14 46h36"/><circle class="a" cx="32" cy="14" r="9"/><circle class="b" cx="14" cy="48" r="9"/><circle class="b" cx="50" cy="48" r="9"/><circle class="a" cx="32" cy="32" r="5"/>',
    livro_marca: '<path class="b" d="M12 6h40v52H12z"/><path class="a" d="M42 6v24l-5-4-5 4V6z"/><path d="M12 6v52" stroke-width="5"/><path d="M20 40h24M20 48h24"/>',
    mesa_redonda: '<circle class="a" cx="32" cy="32" r="14"/><circle class="b" cx="32" cy="8" r="6"/><circle class="b" cx="32" cy="56" r="6"/><circle class="b" cx="8" cy="32" r="6"/><circle class="b" cx="56" cy="32" r="6"/><circle class="b" cx="15" cy="15" r="5"/><circle class="b" cx="49" cy="15" r="5"/><circle class="b" cx="15" cy="49" r="5"/><circle class="b" cx="49" cy="49" r="5"/>',
    arquivo: '<rect class="a" x="6" y="8" width="52" height="16" rx="3"/><path class="b" d="M10 24h44v32H10z"/><path d="M26 34h12" stroke-width="5"/>',
    caneta: '<path class="b" d="M6 58h40"/><path class="a" d="M44 6l14 14-30 30-17 3 3-17z"/><path d="M38 12l14 14"/>',
    carimbo: '<path class="a" d="M24 6h16v18l8 8H16l8-8z"/><rect class="b" x="12" y="32" width="40" height="12" rx="3"/><path d="M8 52h48v6H8z" class="a"/>',
    colunas: '<path class="a" d="M4 24L32 6l28 18z"/><path class="b" d="M12 28h8v22h-8zM28 28h8v22h-8zM44 28h8v22h-8z"/><path d="M6 54h52M2 60h60"/>',
    calendario: '<rect class="b" x="6" y="12" width="52" height="46" rx="5"/><path class="a" d="M6 12h52v12H6z"/><path d="M18 6v12M46 6v12"/><path d="M20 42l8 8 16-17" stroke-width="5"/>',
    doc_x: '<path class="b" d="M12 6h30l12 12v40H12z"/><path class="a" d="M42 6v12h12"/><path d="M22 30l20 20M42 30L22 50" stroke-width="5"/>',
    lapis: '<path class="a" d="M42 6l16 16-34 34-18 4 4-18z"/><path d="M36 12l16 16M10 42l12 12"/>',
    saida: '<path class="b" d="M8 6h26v52H8z"/><path class="a" d="M8 6l16 6v40L8 58z"/><circle cx="20" cy="32" r="2" fill="var(--ink)"/><path d="M36 32h22M48 22l10 10-10 10" stroke-width="5"/>',
    aa: '<rect class="b" x="4" y="10" width="56" height="44" rx="6"/><path class="a" d="M10 44l9-24 9 24M13 36h12" stroke-width="4"/><path d="M34 44l6-16 6 16M36 40h8" stroke-width="3"/><path d="M52 18v24M48 38l4 4 4-4" stroke-width="3"/>',
    pergaminho: '<path class="b" d="M8 8h40a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H26l-10 9v-9H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z"/><circle class="a" cx="42" cy="38" r="17"/><path d="M25 38h34M42 21c-8 9-8 25 0 34M42 21c8 9 8 25 0 34M28 28h28M28 48h28"/>'
  };
  function svg(key) {
    var d = I[key] || I.livro;
    return '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + d + '</svg>';
  }
  window.ICONES = I;
  window.iconeSVG = svg;
})();
