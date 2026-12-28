# BEAMDEEP - Loja de Pelúcias

Este é um projeto de atividade da faculdade, criado para treinar o desenvolvimento básico de páginas web.

O site simula uma loja de pelúcias de personagens, com página inicial, coleções com filtro, páginas de produto, carrinho e finalização de compra. Os produtos e os pedidos ficam salvos em um banco de dados.

## Linguagens e ferramentas

- **HTML** e **CSS**: estrutura e aparência
- **JavaScript (JSX)**: telas e servidor
- **SQL**: criação das tabelas
- **React** com **Vite**: telas do site
- **Node.js** com **Express**: servidor e API
- **Prisma**: comunicação com o banco
- **PostgreSQL**: banco de dados
- **Docker**: sobe o banco e o site juntos

## Como rodar com Docker (mais fácil)

1. Abra o Docker Desktop e espere ele iniciar.
2. No terminal do VS Code, dentro da pasta do projeto:

```bash
docker compose up --build
```

3. Acesse http://localhost:3000

Para parar, use `Ctrl + C`. O XAMPP/Apache não é necessário.

## Como rodar para programar (atualiza ao salvar)

Precisa do Node.js 22.12 ou mais novo.

1. Copie o arquivo `.env.example` e renomeie a cópia para `.env`.
2. Rode os comandos:

```bash
docker compose up -d db
npm install
npx prisma generate
npm run db:migrate
npm run db:seed
npm run dev
```

3. Acesse http://localhost:5173

## Onde fica cada coisa

| Pasta ou arquivo | Conteúdo |
|---|---|
| `src/` | Telas em React e o CSS (`styles.css`) |
| `server/` | Servidor e API |
| `prisma/` | Tabelas, produtos iniciais (`produtos.json`) e conexão |
| `public/png/` | Imagens |

Para mudar um produto, edite `prisma/produtos.json` e rode o projeto de novo.
