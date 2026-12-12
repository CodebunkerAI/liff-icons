// Gerado por scripts/build.mjs a partir de src/icons.json. Não edite à mão.
export type IconName = "inicio" | "painel" | "buscar" | "lista" | "filtro" | "ajustes" | "entrar" | "sair" | "adicionar" | "editar" | "excluir" | "copiar" | "baixar" | "enviar" | "ver" | "integrar" | "conferido" | "erro" | "atencao" | "info" | "prazo" | "aviso" | "documento" | "pasta" | "livro" | "calendario" | "entrada" | "email" | "conversa" | "grafico" | "usuario" | "equipe" | "empresa" | "cadeado" | "escudo" | "chave" | "agente" | "fluxo" | "juridico" | "imposto" | "calculo" | "valor" | "registro" | "laboratorio" | "menu" | "fechar" | "voltar" | "expandir" | "opcoes" | "externo" | "salvar" | "imprimir" | "compartilhar" | "anexar" | "assinar" | "arquivar" | "etiqueta" | "atualizar" | "ocultar" | "carregando" | "marcar" | "ajuda" | "tabela" | "imagem" | "nota" | "codigo" | "dados" | "local" | "celular" | "mensagem" | "governo" | "recibo" | "contrato" | "martelo" | "cronometro" | "engrenagem" | "ideia" | "projeto" | "raio" | "microfone";
export type IconDef = { base: string; accent: string };
export type IconInfo = IconDef & { name: IconName; group: string; usage: string };
export declare const GRADE: number;
export declare const TRACO: number;
export declare const ICONS: Record<IconName, IconDef>;
export declare const ICON_LIST: IconInfo[];
export declare const ICON_NAMES: IconName[];
export declare function iconSvg(name: IconName, opts?: { size?: number; accent?: string; title?: string }): string;
