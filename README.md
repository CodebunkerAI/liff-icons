# @codebunkerai/liff-icons

Os ícones do design system **LIFF Produtos** e os logos dos assistentes de IA, num pacote só, para todos os produtos LIFF (LIFF Tax, DueBox, RegFlows, InovaBem, LexFlows). Antes, cada produto tinha a sua cópia do `icons.json`.

## O desenho

- Grade de 24, traço de 2px, pontas e cantos redondos.
- Duas camadas: `base` na cor do texto (`currentColor`) e `accent`, um traço de destaque na cor do produto. Sobre fundo escuro, use a cor clara do produto no destaque.
- Não misture com outra biblioteca de ícones na mesma tela.
- O catálogo, com grupo e uso de cada ícone, está em `src/icons.json`; é a fonte única. Ícone novo entra aqui primeiro, depois nos produtos.

## Instalar

Direto do repo privado (o jeito que os produtos usam: localmente vale o seu login do git; no CI, o `DEPLOY_PAT`):

```
npm i git+https://github.com/CodebunkerAI/liff-icons.git#v0.1.1
```

O `dist/` fica versionado, então a instalação não roda build. No Docker, troque `https://github.com/` por uma URL com o token só no `RUN` da instalação (`GIT_CONFIG_COUNT`/`GIT_CONFIG_KEY_0`/`GIT_CONFIG_VALUE_0`, com o token num build secret), para ele não ficar em nenhuma camada da imagem.

Também sai no GitHub Packages, para quem preferir; no `.npmrc` do projeto:

```
@codebunkerai:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

```
npm i @codebunkerai/liff-icons
```

No CI e no build da imagem, `NODE_AUTH_TOKEN` precisa de um token com `read:packages`. Com o `GITHUB_TOKEN` do Actions, o repositório do produto tem de estar liberado em **Package settings → Manage Actions access** deste pacote.

## Usar

React:

```tsx
import { Icon, AssistenteLogo } from "@codebunkerai/liff-icons/react";

<Icon name="buscar" size={18} accent="var(--nb-accent)" />
<AssistenteLogo id="claude" size={18} />
```

Sem React (string SVG):

```ts
import { iconSvg, ICON_LIST } from "@codebunkerai/liff-icons";
iconSvg("painel", { size: 20, accent: "#4F7D0E" });
```

Os dados crus: `@codebunkerai/liff-icons/icons.json`. Os arquivos dos logos: `@codebunkerai/liff-icons/assistentes/<arquivo>`.

## Logos dos assistentes

Claude, ChatGPT, Grok, Microsoft Copilot e Amazon Quick (`ASSISTENTES` em `@codebunkerai/liff-icons/assistentes`). São marcas dos respectivos donos, usadas só para indicar com que o produto se conecta (como na linha "MCP e API" do menu). Não altere cor nem forma. O símbolo do Grok vem do `@lobehub/icons-static-svg` (MIT).

## Publicar uma versão

1. Ajuste `version` no `package.json` (semver: ícone novo = minor; mudança de desenho ou nome = major).
2. `npm run build` e commite o `dist/` (o teste falha se estiver desatualizado); `npm test`
3. Tag `vX.Y.Z` igual à versão e push da tag: o workflow **Publicar** manda para o GitHub Packages.
