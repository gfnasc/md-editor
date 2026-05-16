# MD Editor

Editor de Markdown com preview em tempo real, gerenciador de notas e auto-save. Funciona 100% no navegador — sem backend, sem conta, sem servidor.

## Funcionalidades

- **Split screen** — editor à esquerda, preview HTML à direita em tempo real
- **Gerenciador de notas** — criar, excluir e alternar entre notas
- **Auto-título** — o título da nota é extraído do primeiro `# Heading` do conteúdo
- **Auto-save** — salva no LocalStorage automaticamente (debounce de 500 ms)
- **Exportar** — baixa a nota ativa como arquivo `.md`

## Stack

| | |
|---|---|
| Framework | Vue 3 — Composition API / `<script setup>` |
| Build | Vite 8 |
| Markdown | [marked](https://marked.js.org/) |
| Estilo | CSS puro com custom properties |
| Dados | LocalStorage API |

---

## Como rodar

### Localmente (Node.js)

> Pré-requisito: Node.js 18+

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

### Via Docker

```bash
docker-compose up --build
```

Acesse `http://localhost:5173`.

> **Atenção ao adicionar pacotes npm:** o Docker usa um volume anônimo para `node_modules`.
> Após qualquer `npm install`, recrie o container para que o novo pacote entre no volume:
>
> ```bash
> docker-compose down -v && docker-compose up -d
> ```

### Build de produção

```bash
npm run build
```

O output em `dist/` é um site estático — publicável em Vercel, Netlify, GitHub Pages ou qualquer CDN sem configuração adicional.

---

## Estrutura do projeto

```
src/
├── utils/
│   ├── debounce.js     # função utilitária pura
│   ├── storage.js      # leitura e escrita no LocalStorage
│   └── markdown.js     # Markdown → HTML via marked
├── composables/
│   └── useNotes.js     # estado global, CRUD, auto-save e exportação
├── components/
│   ├── Sidebar.vue     # painel de notas
│   ├── Editor.vue      # textarea do editor
│   └── Preview.vue     # preview HTML
├── App.vue             # layout + toolbar
└── style.css           # design tokens e estilos globais
```

## Estrutura de dados (LocalStorage)

Tudo persiste em uma única chave: `web_markdown_editor_data`.

```json
{
  "activeNoteId": "uuid",
  "notes": [
    {
      "id": "uuid",
      "title": "Extraído do primeiro # Heading",
      "content": "# Conteúdo em Markdown",
      "updatedAt": "2026-05-16T11:00:00.000Z"
    }
  ]
}
```
