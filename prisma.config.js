import { defineConfig } from 'prisma/config';

try {
  process.loadEnvFile(); // lê o .env quando ele existe
} catch {}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: { url: process.env.DATABASE_URL },
});
