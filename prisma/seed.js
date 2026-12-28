// Grava as marcas e os produtos no banco. Pode rodar várias vezes sem duplicar.
import { readFileSync } from 'node:fs';
import { prisma } from './cliente.js';

const dados = JSON.parse(readFileSync(new URL('./produtos.json', import.meta.url), 'utf-8'));

for (const [ordem, { slug, nome }] of dados.marcas.entries()) {
  await prisma.marca.upsert({
    where: { slug },
    update: { nome, ordem },
    create: { slug, nome, ordem },
  });
}

for (const [ordem, { marca, vendidos, ...produto }] of dados.produtos.entries()) {
  const campos = { ...produto, ordem, marcaSlug: marca };
  const salvo = await prisma.produto.upsert({
    where: { slug: produto.slug },
    update: campos,
    create: campos,
  });

  // Total vendido = número inicial (produtos.json) + unidades dos pedidos gravados
  const pedidos = await prisma.itemPedido.aggregate({
    where: { produtoId: salvo.id },
    _sum: { quantidade: true },
  });
  await prisma.produto.update({
    where: { id: salvo.id },
    data: { vendidos: vendidos + (pedidos._sum.quantidade ?? 0) },
  });
}

console.log(`Banco pronto: ${dados.produtos.length} produtos.`);
await prisma.$disconnect();
