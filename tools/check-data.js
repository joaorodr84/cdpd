#!/usr/bin/env node
/* Verifica os dados do site. Uso: npm test */
"use strict";
global.window = {};
const base = __dirname + "/../js/";
["data.js", "icons.js", "oficial.js"].forEach((f) => require(base + f));

const { ARTIGOS, GRUPOS, ICONES, OFICIAL, OFICIAL_TITULOS } = window;
const MAX_PALAVRAS = 22;
const erros = [];
const err = (n, msg) => erros.push((n ? "Artigo " + n + ": " : "") + msg);

if (ARTIGOS.length !== 50) err(0, "esperados 50 artigos, há " + ARTIGOS.length);
const iconesUsados = {};

ARTIGOS.forEach((a, i) => {
  if (a.n !== i + 1) err(a.n, "fora de sequência (esperado " + (i + 1) + ")");
  const g = GRUPOS[a.g];
  if (!g) err(a.n, "grupo desconhecido: " + a.g);
  else if (a.n < g.de || a.n > g.ate) err(a.n, "fora do intervalo do grupo " + a.g);
  if (!a.s || !a.s.trim()) err(a.n, "falta o título simples");
  if (!ICONES[a.i]) err(a.n, "ícone inexistente: " + a.i);
  iconesUsados[a.i] = (iconesUsados[a.i] || 0) + 1;
  if (!Array.isArray(a.p) || a.p.length < 2) err(a.n, "poucos pontos em Leitura Fácil");
  (a.p || []).forEach((p) => {
    const n = p.trim().split(/\s+/).length;
    if (n > MAX_PALAVRAS) err(a.n, "frase com " + n + " palavras: " + p);
    if (!/[.?!»”"]$/.test(p.trim())) err(a.n, "frase sem ponto final: " + p);
  });
  (a.w || []).forEach((w) => {
    if (w.length !== 2 || !w[0] || !w[1]) err(a.n, "palavra difícil mal formada");
  });
  const of = OFICIAL[a.n];
  if (!of || of.length < 60) err(a.n, "falta o texto oficial");
  if (!OFICIAL_TITULOS[a.n]) err(a.n, "falta o título oficial");
});

Object.keys(iconesUsados).forEach((k) => {
  if (iconesUsados[k] > 1) err(0, "ícone repetido: " + k);
});
Object.keys(ICONES).forEach((k) => {
  if (!iconesUsados[k]) err(0, "ícone sem uso: " + k);
});

// Nome da comissão: o texto oficial usa "Comissão"; as explicações têm de usar o mesmo.
ARTIGOS.forEach((a) => {
  const t = [a.s, a.x || "", ...a.p, ...(a.w || []).flat()].join(" ");
  if (/\bComité\b/.test(t) && /Comissão/.test(OFICIAL_TITULOS[34] || ""))
    err(a.n, "usa «Comité», mas o texto oficial diz «Comissão»");
});

if (erros.length) {
  console.error(erros.join("\n"));
  console.error("\n" + erros.length + " problema(s).");
  process.exit(1);
}
console.log("OK: " + ARTIGOS.length + " artigos, " + Object.keys(ICONES).length + " ícones, texto oficial completo.");
