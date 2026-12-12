# Portfólio de Pedro Oliveira

Portfólio interativo em React + JavaScript, construído com Vite.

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

Todo o conteúdo principal fica em `src/data/portfolio.js`.

- Nova experiência: adicione um objeto ao array `experiences`.
- Novo projeto: adicione um objeto ao array `projects`.
- Nova habilidade: adicione um item em um grupo de `skills`.
- Novo curso: adicione um objeto ao array `education`.
- Links: preencha `profile.links` ou `project.links`. Links vazios são ocultados.

O arquivo foi organizado para que mudanças de conteúdo não exijam alterações nos componentes.

## Arquitetura

- `src/data/portfolio.js`: fonte única do conteúdo.
- `src/components`: navegação, timeline e cards compartilhados.
- `src/pages`: páginas e rotas da experiência.
- `src/App.jsx`: configuração das rotas.
- `src/styles.css`: tema, responsividade e animações.
