-- A página inicial e as coleções passam a usar o mesmo contador de vendidos
ALTER TABLE "Produto" DROP COLUMN "progresso",
DROP COLUMN "destaqueVendidos",
DROP COLUMN "destaqueProgresso";
