import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // A CLI do Prisma (db push, migrate) exige a conexão DIRETA para alterar tabelas.
    url: process.env["DIRECT_URL"],
  },
});