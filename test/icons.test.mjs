import { test } from "node:test";
import assert from "node:assert/strict";
import { ICONS, ICON_LIST, iconSvg } from "../dist/index.js";
import { ASSISTENTES } from "../dist/assistentes.js";

test("todo ícone tem nome único, grupo, uso, base e destaque", () => {
  const vistos = new Set();
  for (const i of ICON_LIST) {
    assert.match(i.name, /^[a-z][a-z0-9-]*$/, `nome inválido: ${i.name}`);
    assert.ok(!vistos.has(i.name), `nome repetido: ${i.name}`); vistos.add(i.name);
    for (const k of ["group", "usage", "base", "accent"]) assert.ok(i[k]?.trim(), `${i.name} sem ${k}`);
    for (const d of [i.base, i.accent]) assert.match(d, /^[MmLlHhVvCcSsQqTtAaZz0-9 .,\-]+$/, `${i.name}: path com caractere estranho`);
    for (const d of [i.base, i.accent]) assert.match(d, /^[Mm]/, `${i.name}: path deve começar com M`);
  }
});

test("iconSvg monta o SVG com as duas camadas", () => {
  const s = iconSvg("buscar", { accent: "#4F7D0E" });
  assert.match(s, /stroke="currentColor"/); assert.match(s, /stroke="#4F7D0E"/); assert.equal(iconSvg("nao-existe"), "");
  assert.ok(Object.keys(ICONS).length >= 80);
});

test("logos dos assistentes viram data URI", () => {
  assert.deepEqual(ASSISTENTES.map((a) => a.id), ["claude", "chatgpt", "grok", "copilot", "amazon-quick"]);
  for (const a of ASSISTENTES) assert.match(a.src, /^data:image\/(png|svg\+xml);base64,/);
});

test("dist/ versionado bate com o gerado (rode npm run build e commite)", async () => {
  const { execSync } = await import("node:child_process");
  const sujo = execSync("git status --porcelain dist", { encoding: "utf8" }).trim();
  assert.equal(sujo, "", `dist/ desatualizado:\n${sujo}`);
});
