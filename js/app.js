(function () {
  "use strict";
  var DATA = window.ARTIGOS, GRUPOS = window.GRUPOS, OFICIAL = window.OFICIAL || {};
  var FONTE_URL = "https://dcjri.ministeriopublico.pt/node/19132";
  var main = document.getElementById("conteudo");
  var TITULO = "Os Meus Direitos";

  /* ---------- preferências (guardadas só se o navegador deixar) ---------- */
  function lerPref(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function gravarPref(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var tamanhos = [1.05, 1.15, 1.25, 1.4, 1.6, 1.85];
  var idxTam = parseInt(lerPref("cdpd-tam", "2"), 10);
  if (isNaN(idxTam) || idxTam < 0 || idxTam >= tamanhos.length) idxTam = 2;
  function aplicarTam() {
    document.documentElement.style.setProperty("--fs", tamanhos[idxTam] + "rem");
    gravarPref("cdpd-tam", String(idxTam));
  }
  aplicarTam();
  document.getElementById("f-menos").onclick = function () { if (idxTam > 0) { idxTam--; aplicarTam(); } };
  document.getElementById("f-mais").onclick = function () { if (idxTam < tamanhos.length - 1) { idxTam++; aplicarTam(); } };
  document.getElementById("f-igual").onclick = function () { idxTam = 2; aplicarTam(); };

  var btnC = document.getElementById("contraste");
  function aplicarContraste(on) {
    document.body.classList.toggle("contraste", on);
    btnC.setAttribute("aria-pressed", on ? "true" : "false");
    btnC.textContent = on ? "Menos contraste" : "Mais contraste";
    gravarPref("cdpd-contraste", on ? "1" : "0");
  }
  aplicarContraste(lerPref("cdpd-contraste", "0") === "1");
  btnC.onclick = function () { aplicarContraste(!document.body.classList.contains("contraste")); };

  /* ---------- utilitários ---------- */
  function el(tag, attrs, children) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "text") e.textContent = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else if (k === "class") e.className = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    (children || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function titOf(a) { return (window.OFICIAL_TITULOS && window.OFICIAL_TITULOS[a.n]) || a.t; }
  function grupoDe(a) { return GRUPOS[a.g]; }
  function semAcentos(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function pararVoz() { if (window.speechSynthesis) window.speechSynthesis.cancel(); }

  /* ---------- páginas ---------- */
  function cartao(a) {
    var g = grupoDe(a);
    var ln = el("a", { class: "cartao", href: "#artigo-" + a.n, style: "--cor:" + g.cor });
    ln.innerHTML = window.iconeSVG(a.i);
    ln.appendChild(el("span", { class: "num", text: "Artigo " + a.n + ".º" }));
    ln.appendChild(el("span", { class: "tit", text: a.s }));
    return ln;
  }

  function paginaInicio() {
    document.title = TITULO + " — Convenção sobre os Direitos das Pessoas com Deficiência";
    var frag = document.createDocumentFragment();
    frag.appendChild(el("h1", { text: "Os meus direitos" }));

    var intro = el("section", { class: "painel intro", "aria-labelledby": "h-intro" });
    intro.appendChild(el("h2", { id: "h-intro", text: "O que é a Convenção?", style: "margin-top:0" }));
    [
      "A Convenção é um documento das Nações Unidas.",
      "Explica os direitos das pessoas com deficiência.",
      "Foi aprovada em 13 de dezembro de 2006.",
      "Portugal aprovou a Convenção em 2009.",
      "Tem 50 artigos. Cada artigo fala de um assunto.",
      "Neste site, cada artigo tem um desenho e uma explicação simples.",
      "Também pode ler o texto oficial de cada artigo."
    ].forEach(function (t) { intro.appendChild(el("p", { text: t })); });
    frag.appendChild(intro);

    var form = el("div", { class: "pesquisa", role: "search" });
    form.appendChild(el("label", { for: "q", text: "Procurar um assunto:" }));
    var inp = el("input", { id: "q", type: "search", placeholder: "Por exemplo: escola, voto, saúde", autocomplete: "off" });
    form.appendChild(inp);
    frag.appendChild(form);
    var estado = el("p", { class: "sem-res", role: "status", "aria-live": "polite" });
    frag.appendChild(estado);

    var lista = el("div", { id: "lista" });
    frag.appendChild(lista);
    main.appendChild(frag);

    function desenhar(filtro) {
      lista.innerHTML = "";
      var f = semAcentos(filtro || "").trim();
      var total = 0;
      Object.keys(GRUPOS).forEach(function (k) {
        var g = GRUPOS[k];
        var itens = DATA.filter(function (a) {
          if (a.g !== k) return false;
          if (!f) return true;
          var hay = semAcentos([titOf(a), a.s, a.p.join(" ")].join(" ") + " " + a.n);
          return hay.indexOf(f) !== -1;
        });
        if (!itens.length) return;
        total += itens.length;
        var sec = el("section", { class: "sec", style: "--cor:" + g.cor, "aria-label": g.nome });
        sec.appendChild(el("h2", { text: g.nome + " (artigos " + g.de + " a " + g.ate + ")" }));
        var ul = el("ul", { class: "grelha" });
        itens.forEach(function (a) { ul.appendChild(el("li", null, [cartao(a)])); });
        sec.appendChild(ul);
        lista.appendChild(sec);
      });
      estado.textContent = f ? (total ? "Encontrei " + total + (total === 1 ? " artigo." : " artigos.") : "Não encontrei nenhum artigo. Tente outra palavra.") : "";
    }
    inp.addEventListener("input", function () { desenhar(inp.value); });
    desenhar("");
  }

  function textoOficial(a) {
    var t = OFICIAL[a.n];
    var d = el("details", { class: "oficial" });
    d.appendChild(el("summary", { text: "Texto oficial do artigo " + a.n + ".º" }));
    var corpo = el("div", { class: "corpo" });
    if (t) {
      t.split("\n").forEach(function (p) { if (p.trim()) corpo.appendChild(el("p", { class: "par", text: p })); });
      corpo.appendChild(el("p", { class: "aviso-of", text: "Fonte: Convenção sobre os Direitos das Pessoas com Deficiência, tradução portuguesa do Gabinete de Documentação e Direito Comparado (Procuradoria-Geral da República). Texto adotado pelas Nações Unidas em 13 de dezembro de 2006. A ortografia é a do documento original." }));
    } else {
      var av = el("p", { class: "aviso-of" });
      av.appendChild(document.createTextNode("O texto oficial deste artigo ainda não foi inserido neste site. Pode lê-lo na fonte oficial. "));
      av.appendChild(el("a", { href: FONTE_URL, rel: "noopener", text: "Abrir a ficha da Convenção" }));
      av.appendChild(document.createTextNode("."));
      corpo.appendChild(av);
    }
    d.appendChild(corpo);
    return d;
  }

  function lerEmVozAlta(a, btn) {
    if (!window.speechSynthesis) return;
    if (window.speechSynthesis.speaking) { pararVoz(); btn.textContent = "🔊 Ouvir este artigo"; return; }
    var partes = ["Artigo " + a.n + ". " + a.s + "."].concat(a.p);
    if (a.x) partes.push("Exemplo. " + a.x);
    var u = new SpeechSynthesisUtterance(partes.join(" "));
    u.lang = "pt-PT";
    u.rate = 0.9;
    u.onend = u.onerror = function () { btn.textContent = "🔊 Ouvir este artigo"; };
    btn.textContent = "⏹ Parar de ouvir";
    try { window.speechSynthesis.speak(u); } catch (e) { btn.textContent = "🔊 Ouvir este artigo"; }
  }

  function paginaArtigo(n) {
    var a = DATA.filter(function (x) { return x.n === n; })[0];
    if (!a) return pagina404();
    var g = grupoDe(a);
    document.title = "Artigo " + a.n + ".º — " + a.s + " — " + TITULO;
    var wrap = el("article", { style: "--cor:" + g.cor });

    wrap.appendChild(el("p", { class: "migalhas" }, [
      el("a", { href: "#inicio", text: "← Todos os artigos" })
    ]));

    var cab = el("div", { class: "cab-art" });
    var ico = el("div", { class: "ico" }); ico.innerHTML = window.iconeSVG(a.i);
    cab.appendChild(ico);
    var tx = el("div", { class: "tx" });
    tx.appendChild(el("span", { class: "etiq", text: "Artigo " + a.n + ".º · " + g.nome }));
    tx.appendChild(el("h1", { text: a.s, tabindex: "-1", id: "h1-art" }));
    tx.appendChild(el("p", { text: "Título oficial: " + titOf(a), style: "font-size:.9rem; margin:0" }));
    cab.appendChild(tx);
    wrap.appendChild(cab);

    var acoes = el("div", { class: "acoes" });
    if (window.speechSynthesis) {
      var bv = el("button", { type: "button", text: "🔊 Ouvir este artigo" });
      bv.onclick = function () { lerEmVozAlta(a, bv); };
      acoes.appendChild(bv);
    }
    var dentroDeMoldura = false;
    try { dentroDeMoldura = window.self !== window.top; } catch (e) { dentroDeMoldura = true; }
    if (!dentroDeMoldura) {
      var bi = el("button", { type: "button", text: "🖨 Imprimir" });
      bi.onclick = function () { window.print(); };
      acoes.appendChild(bi);
    }
    wrap.appendChild(acoes);

    var sec = el("section", { class: "painel", "aria-labelledby": "h-lf" });
    sec.appendChild(el("h2", { id: "h-lf", text: "Em palavras simples", style: "margin-top:0" }));
    var ul = el("ul", { class: "pontos" });
    a.p.forEach(function (t, i) {
      ul.appendChild(el("li", null, [el("span", { class: "bola", "aria-hidden": "true", text: String(i + 1) }), el("span", { text: t })]));
    });
    sec.appendChild(ul);
    wrap.appendChild(sec);

    if (a.x) {
      var cx = el("section", { class: "caixa exemplo" });
      cx.appendChild(el("h2", { text: "Exemplo" }));
      cx.appendChild(el("p", { text: a.x }));
      wrap.appendChild(cx);
    }
    if (a.w && a.w.length) {
      var cw = el("section", { class: "caixa" });
      cw.appendChild(el("h2", { text: "Palavras difíceis" }));
      var dl = el("dl");
      a.w.forEach(function (w) {
        dl.appendChild(el("dt", { text: w[0] }));
        dl.appendChild(el("dd", { text: w[1] }));
      });
      cw.appendChild(dl);
      wrap.appendChild(cw);
    }

    wrap.appendChild(textoOficial(a));

    var nav = el("nav", { class: "nav-art", "aria-label": "Artigo anterior e seguinte" });
    var ant = DATA[a.n - 2], seg = DATA[a.n];
    nav.appendChild(ant ? el("a", { class: "btn", href: "#artigo-" + ant.n, text: "← Artigo " + ant.n + ".º" }) : el("span"));
    nav.appendChild(seg ? el("a", { class: "btn", href: "#artigo-" + seg.n, text: "Artigo " + seg.n + ".º →" }) : el("span"));
    wrap.appendChild(nav);
    main.appendChild(wrap);
  }

  function paginaSobre() {
    document.title = "Sobre este site — " + TITULO;
    var w = el("div");
    w.appendChild(el("p", { class: "migalhas" }, [el("a", { href: "#inicio", text: "← Todos os artigos" })]));
    w.appendChild(el("h1", { text: "Sobre este site", tabindex: "-1", id: "h1-art" }));
    var p1 = el("section", { class: "painel" });
    [
      ["h2", "A Convenção"],
      ["p", "A Convenção sobre os Direitos das Pessoas com Deficiência foi aprovada pelas Nações Unidas em 13 de dezembro de 2006 e assinada em Nova Iorque em 30 de março de 2007."],
      ["p", "Entrou em vigor no mundo em 3 de maio de 2008."],
      ["p", "Em Portugal, foi aprovada pela Resolução da Assembleia da República n.º 56/2009, publicada em 30 de julho de 2009."],
      ["p", "A Convenção tem também um Protocolo Opcional, que não está neste site."]
    ].forEach(function (x) { p1.appendChild(el(x[0], { text: x[1], style: x[0] === "h2" ? "margin-top:0" : "" })); });
    w.appendChild(p1);

    var p2 = el("section", { class: "painel", style: "margin-top:1.2rem" });
    [
      ["h2", "Como ler este site"],
      ["p", "Cada artigo tem um desenho, uma explicação em palavras simples e o texto oficial."],
      ["p", "Pode aumentar a letra com os botões A− e A+."],
      ["p", "Pode usar o botão de contraste, se for mais fácil ver."],
      ["p", "Pode ouvir cada artigo com o botão «Ouvir este artigo»."],
      ["h2", "Importante"],
      ["p", "As explicações em Leitura Fácil ajudam a perceber a ideia principal. Não substituem o texto oficial."],
      ["p", "Estas explicações ainda não foram validadas por pessoas com deficiência intelectual. A validação é uma parte importante da Leitura Fácil e vai ser feita."],
      ["p", "Se encontrar um erro ou uma frase difícil, diga-nos."]
    ].forEach(function (x) { p2.appendChild(el(x[0], { text: x[1], style: x[0] === "h2" && x[1] === "Como ler este site" ? "margin-top:0" : "" })); });
    w.appendChild(p2);
    main.appendChild(w);
  }

  function pagina404() {
    document.title = "Página não encontrada — " + TITULO;
    main.appendChild(el("h1", { text: "Página não encontrada", tabindex: "-1", id: "h1-art" }));
    main.appendChild(el("p", {}, [el("a", { href: "#inicio", text: "Voltar ao início" })]));
  }

  /* ---------- encaminhamento ---------- */
  var primeira = true;
  function rota() {
    pararVoz();
    main.innerHTML = "";
    var h = location.hash.replace(/^#/, "") || "inicio";
    var m = h.match(/^artigo-(\d+)$/);
    if (h === "inicio") paginaInicio();
    else if (m) paginaArtigo(parseInt(m[1], 10));
    else if (h === "sobre") paginaSobre();
    else pagina404();
    if (!primeira) {
      window.scrollTo(0, 0);
      var alvo = document.getElementById("h1-art") || main;
      alvo.focus({ preventScroll: true });
    }
    primeira = false;
  }
  window.addEventListener("hashchange", rota);
  rota();
})();
