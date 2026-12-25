import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "../database/schema";

function createDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not set");

  return drizzle({ client: new Pool({ connectionString, max: 5 }), schema });
}

let db: ReturnType<typeof createDb> | undefined;

export function useDb() {
  db ??= createDb();
  return db;
}
