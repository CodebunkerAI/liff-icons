# @codebunkerai/liff-icons

Os ícones do design system **LIFF Produtos** e os logos dos assistentes de IA, num pacote só, para todos os produtos LIFF (LIFF Tax, DueBox, RegFlows, InovaBem, LexFlows). Antes, cada produto tinha a sua cópia do `icons.json`.

## O desenho

- Grade de 24, traço de 2px, pontas e cantos redondos.
- Duas camadas: `base` na cor do texto (`currentColor`) e `accent`, um traço de destaque na cor do produto. Sobre fundo escuro, use a cor clara do produto no destaque.
- Não misture com outra biblioteca de ícones na mesma tela.
- O catálogo, com grupo e uso de cada ícone, está em `src/icons.json`; é a fonte única. Ícone novo entra aqui primeiro, depois nos produtos.

## Instalar

O pacote é privado, no GitHub Packages. No `.npmrc` do projeto:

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
2. `npm test`
3. Tag `vX.Y.Z` igual à versão e push da tag: o workflow **Publicar** manda para o GitHub Packages.
