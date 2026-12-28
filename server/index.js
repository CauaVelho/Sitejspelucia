// Servidor: entrega o site (pasta dist) e a API ligada ao PostgreSQL.
import express from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { prisma } from '../prisma/cliente.js';

const app = express();
const FRETE = 10;

app.use(express.json());

const formatar = (p) => ({ ...p, preco: Number(p.preco) });

app.get('/api/marcas', async (req, res) => {
  res.json(await prisma.marca.findMany({ orderBy: { ordem: 'asc' } }));
});

app.get('/api/produtos', async (req, res) => {
  const produtos = await prisma.produto.findMany({ orderBy: { ordem: 'asc' } });
  res.json(produtos.map(formatar));
});

app.post('/api/pedidos', async (req, res) => {
  const { itens, cep, pagamento } = req.body ?? {};
  const itensValidos =
    Array.isArray(itens) &&
    itens.length > 0 &&
    itens.every((i) => Number.isInteger(i?.id) && Number.isInteger(i?.quantidade) && i.quantidade > 0 && i.quantidade <= 100);

  if (!itensValidos || !/^\d{5}-?\d{3}$/.test(cep ?? '') || !['pix', 'cartao'].includes(pagamento)) {
    return res.status(400).json({ erro: 'Confira o carrinho, o CEP e a forma de pagamento.' });
  }

  // O preço vem sempre do banco, nunca do navegador
  const produtos = await prisma.produto.findMany({ where: { id: { in: itens.map((i) => i.id) } } });
  const linhas = itens.map((i) => {
    const produto = produtos.find((p) => p.id === i.id);
    return produto && { produtoId: i.id, quantidade: i.quantidade, preco: produto.preco };
  });
  if (linhas.some((l) => !l)) {
    return res.status(400).json({ erro: 'Um produto do carrinho não existe mais.' });
  }

  const total = linhas.reduce((soma, l) => soma + Number(l.preco) * l.quantidade, FRETE);
  const [pedido] = await prisma.$transaction([
    prisma.pedido.create({
      data: { cep, pagamento, frete: FRETE, total: total.toFixed(2), itens: { create: linhas } },
    }),
    ...linhas.map((l) =>
      prisma.produto.update({ where: { id: l.produtoId }, data: { vendidos: { increment: l.quantidade } } }),
    ),
  ]);

  res.status(201).json({ id: pedido.id, total: Number(pedido.total) });
});

const dist = fileURLToPath(new URL('../dist', import.meta.url));
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^\/(?!api).*/, (req, res) => res.sendFile('index.html', { root: dist }));
}

app.use((erro, req, res, next) => {
  console.error(erro);
  res.status(erro.status ?? 500).json({ erro: 'Erro no servidor.' });
});

const porta = process.env.PORT ?? 3000;
app.listen(porta, () => console.log(`API e site em http://localhost:${porta}`));
