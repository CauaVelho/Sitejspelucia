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
  // "vendidos" só é definido na criação, para não apagar as vendas já feitas
  await prisma.produto.upsert({
    where: { slug: produto.slug },
    update: campos,
    create: { ...campos, vendidos },
  });
}

console.log(`Banco pronto: ${dados.produtos.length} produtos.`);
await prisma.$disconnect();
