# Portfólio de Pedro Oliveira

Portfólio interativo em React + JavaScript, construído com Vite e Three.js. O site abre em inglês e pode ser trocado para português.

## Executar localmente

```bash
npm install
npm run dev
```

Para validar o build:

```bash
npm run build
```

## Como atualizar o conteúdo

| O que mudar | Português | Inglês |
| --- | --- | --- |
| Experiências, projetos, habilidades e links | `src/data/portfolio.js` | `src/i18n/portfolioTranslations.js` |
| Página Sobre | `src/i18n/about.js` | `src/i18n/about.js` |
| Menu, botões e rótulos | `src/i18n/translations.js` | `src/i18n/translations.js` |

- Experiência: `summary` e `highlights` aparecem no início (os três primeiros itens); `details` aparece na página Experiência. `pointColor` é a cor de destaque da empresa.
- Projeto: `summary` e `mainTools` aparecem no início; `description`, `points` e `technologies` aparecem na página Projetos. Um projeto novo também precisa de um visual em `src/pages/Home.jsx` e em `src/pages/Projects.jsx`.
- Links vazios são ocultados.
- Capítulos da página Sobre: um capítulo novo também precisa de uma forma em `src/motion/sobre.js` e de uma cor em `src/i18n/about.js`.

## Arquitetura

- `src/pages`: Início, Experiência, Projetos e Sobre.
- `src/components`: menu, rodapé e peças compartilhadas.
- `src/motion`: animações. Cada uma para sozinha quando a página é trocada.
- `src/i18n`: textos e troca de idioma.
- `src/styles`: um arquivo de estilo por página, mais `base.css` e `phone.css`.
- `public/modelo/retrato.bin`: o retrato em pontos.

## Publicação

As páginas têm endereços próprios (`/experience`, `/projects`, `/about`). O `vercel.json` faz a Vercel devolver `index.html` para qualquer endereço; sem isso, recarregar uma dessas páginas daria erro 404.
