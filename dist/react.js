// Gerado por scripts/build.mjs a partir de src/icons.json. Não edite à mão.
import { createElement as h } from "react";
import { ICONS, GRADE, TRACO } from "./index.js";
import { assistente } from "./assistentes.js";

/** Ícone LIFF: base na cor do texto (currentColor), destaque na cor do produto. */
export function Icon({ name, size = 20, accent = "currentColor", title, className, style }) {
  const i = ICONS[name];
  if (!i) return null;
  return h("svg", { viewBox: `0 0 ${GRADE} ${GRADE}`, width: size, height: size, fill: "none", strokeWidth: TRACO, strokeLinecap: "round", strokeLinejoin: "round", className, style: { flex: "none", display: "block", ...style }, ...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true }) },
    h("path", { d: i.base, stroke: "currentColor" }), h("path", { d: i.accent, stroke: accent }));
}

/** Logo de um assistente num quadrado branco de cantos suaves (o padrão do menu "MCP e API"). */
export function AssistenteLogo({ id, size = 20, radius, className, style, decorativo = true }) {
  const a = assistente(id);
  if (!a) return null;
  return h("img", { src: a.src, width: size, height: size, alt: decorativo ? "" : a.nome, title: a.nome, className, style: { flex: "none", display: "block", borderRadius: radius ?? Math.round(size * 0.28), background: "#FFFFFF", ...style } });
}
