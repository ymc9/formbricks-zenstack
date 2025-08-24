import "server-only";
// import { PrismaClient } from "@prisma/client";
import { type ClientContract, QueryError, ZenStackClient } from "@zenstackhq/runtime";
import { PostgresDialect } from "kysely";
import { Pool } from "pg";
import { type SchemaType, schema } from "./zenstack/schema";

const prismaClientSingleton = (): ClientContract<SchemaType> => {
  return new ZenStackClient(schema, {
    dialect: new PostgresDialect({
      pool: new Pool({
        connectionString: process.env.DATABASE_URL,
      }),
    }),
    log: ["query"],
  });
};

type PrismaClientSingleton = ReturnType<typeof prismaClientSingleton>;

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClientSingleton | undefined;
};

export const prisma: ClientContract<SchemaType> = globalForPrisma.prisma ?? prismaClientSingleton();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export { sql, type JsonObject, type ZenStackPromise } from "@zenstackhq/runtime";
export type * from "./zenstack/input";
export * from "./zenstack/models";

export const Prisma = {
  PrismaClientKnownRequestError: QueryError,
};
