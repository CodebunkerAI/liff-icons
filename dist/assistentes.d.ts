// Gerado por scripts/build.mjs a partir de src/icons.json. Não edite à mão.
export type AssistenteId = "claude" | "chatgpt" | "grok" | "copilot" | "amazon-quick";
export type Assistente = { id: AssistenteId; nome: string; arquivo: string; src: string };
export declare const ASSISTENTES: Assistente[];
export declare function assistente(id: AssistenteId): Assistente | undefined;
