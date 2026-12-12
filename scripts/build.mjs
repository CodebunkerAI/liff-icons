// Gera dist/ a partir de src/icons.json e assistentes/: JS puro (ESM) + tipos, sem bundler.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";

const raiz = new URL("..", import.meta.url).pathname;
const dados = JSON.parse(readFileSync(join(raiz, "src/icons.json"), "utf8"));
mkdirSync(join(raiz, "dist"), { recursive: true });
const out = (f, s) => writeFileSync(join(raiz, "dist", f), s);

const nomes = dados.icons.map((i) => i.name);
const mapa = Object.fromEntries(dados.icons.map((i) => [i.name, { base: i.base, accent: i.accent }]));
const lista = dados.icons.map(({ name, group, base, accent, usage }) => ({ name, group, base, accent, usage }));
const cab = "// Gerado por scripts/build.mjs a partir de src/icons.json. Não edite à mão.\n";

out("index.js", `${cab}export const GRADE = ${dados.grid};\nexport const TRACO = ${dados.strokeWidth};\nexport const ICONS = ${JSON.stringify(mapa)};\nexport const ICON_LIST = ${JSON.stringify(lista)};\nexport const ICON_NAMES = Object.keys(ICONS);\n
/** SVG completo do ícone (string), para quem não usa React. accent: cor do traço de destaque (padrão: currentColor). */
export function iconSvg(name, { size = 20, accent = "currentColor", title } = {}) {
  const i = ICONS[name];
  if (!i) return "";
  const t = title ? \`<title>\${title.replace(/[<&]/g, "")}</title>\` : "";
  return \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 \${GRADE} \${GRADE}" width="\${size}" height="\${size}" fill="none" stroke-width="\${TRACO}" stroke-linecap="round" stroke-linejoin="round"\${title ? ' role="img"' : ' aria-hidden="true"'}>\${t}<path d="\${i.base}" stroke="currentColor"/><path d="\${i.accent}" stroke="\${accent}"/></svg>\`;
}
`);
out("index.d.ts", `${cab}export type IconName = ${nomes.map((n) => JSON.stringify(n)).join(" | ")};\nexport type IconDef = { base: string; accent: string };\nexport type IconInfo = IconDef & { name: IconName; group: string; usage: string };\nexport declare const GRADE: number;\nexport declare const TRACO: number;\nexport declare const ICONS: Record<IconName, IconDef>;\nexport declare const ICON_LIST: IconInfo[];\nexport declare const ICON_NAMES: IconName[];\nexport declare function iconSvg(name: IconName, opts?: { size?: number; accent?: string; title?: string }): string;\n`);

const ASSIST = [
  ["claude", "Claude", "claude.png"],
  ["chatgpt", "ChatGPT", "chatgpt.svg"],
  ["grok", "Grok", "grok.svg"],
  ["copilot", "Microsoft Copilot", "copilot.png"],
  ["amazon-quick", "Amazon Quick", "amazon-quick.png"],
];
const arquivos = new Set(readdirSync(join(raiz, "assistentes")));
for (const [, , f] of ASSIST) if (!arquivos.has(f)) throw new Error(`assistentes/${f} não existe`);
const uri = (f) => `data:${f.endsWith(".svg") ? "image/svg+xml" : "image/png"};base64,${readFileSync(join(raiz, "assistentes", f)).toString("base64")}`;
out("assistentes.js", `${cab}/** Logos dos assistentes de IA (marcas dos respectivos donos; uso só para indicar compatibilidade). */\nexport const ASSISTENTES = ${JSON.stringify(ASSIST.map(([id, nome, arquivo]) => ({ id, nome, arquivo, src: uri(arquivo) })))};\nexport const assistente = (id) => ASSISTENTES.find((a) => a.id === id);\n`);
out("assistentes.d.ts", `${cab}export type AssistenteId = ${ASSIST.map(([id]) => JSON.stringify(id)).join(" | ")};\nexport type Assistente = { id: AssistenteId; nome: string; arquivo: string; src: string };\nexport declare const ASSISTENTES: Assistente[];\nexport declare function assistente(id: AssistenteId): Assistente | undefined;\n`);

out("react.js", `${cab}import { createElement as h } from "react";\nimport { ICONS, GRADE, TRACO } from "./index.js";\nimport { assistente } from "./assistentes.js";\n
/** Ícone LIFF: base na cor do texto (currentColor), destaque na cor do produto. */
export function Icon({ name, size = 20, accent = "currentColor", title, className, style }) {
  const i = ICONS[name];
  if (!i) return null;
  return h("svg", { viewBox: \`0 0 \${GRADE} \${GRADE}\`, width: size, height: size, fill: "none", strokeWidth: TRACO, strokeLinecap: "round", strokeLinejoin: "round", className, style: { flex: "none", display: "block", ...style }, ...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true }) },
    h("path", { d: i.base, stroke: "currentColor" }), h("path", { d: i.accent, stroke: accent }));
}

/** Logo de um assistente num quadrado branco de cantos suaves (o padrão do menu "MCP e API"). */
export function AssistenteLogo({ id, size = 20, radius, className, style, decorativo = true }) {
  const a = assistente(id);
  if (!a) return null;
  return h("img", { src: a.src, width: size, height: size, alt: decorativo ? "" : a.nome, title: a.nome, className, style: { flex: "none", display: "block", borderRadius: radius ?? Math.round(size * 0.28), background: "#FFFFFF", ...style } });
}
`);
out("react.d.ts", `${cab}import type { CSSProperties, ReactElement } from "react";\nimport type { IconName } from "./index.js";\nimport type { AssistenteId } from "./assistentes.js";\nexport declare function Icon(props: { name: IconName; size?: number; accent?: string; title?: string; className?: string; style?: CSSProperties }): ReactElement | null;\nexport declare function AssistenteLogo(props: { id: AssistenteId; size?: number; radius?: number; className?: string; style?: CSSProperties; decorativo?: boolean }): ReactElement | null;\n`);
console.log(`dist/: ${nomes.length} ícones, ${ASSIST.length} assistentes`);
