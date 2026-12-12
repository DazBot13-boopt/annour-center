import "server-only";
import { Pool, type PoolClient, type QueryResultRow } from "pg";

// Couche d'accès PostgreSQL. Les requêtes du projet utilisent des espaces
// réservés « ? » (style mysql) ; toPgSql les convertit en $1, $2… pour pg.
// Tant qu'aucune chaîne littérale ne contient de « ? », la conversion est
// sûre — c'est le cas de tout le SQL du projet.

function toPgSql(sql: string): string {
  let index = 0;
  return sql.replace(/\?/g, () => `$${++index}`);
}

declare global {
  var __annourPgPool: Pool | undefined;
}

function createManagedPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL n'est pas configuré.");
  }
  return new Pool({
    connectionString,
    max: 8,
    idleTimeoutMillis: 240_000,
    ssl: connectionString.includes("sslmode=disable")
      ? undefined
      : { rejectUnauthorized: false },
  });
}

export const pool = globalThis.__annourPgPool ?? createManagedPool();
if (process.env.NODE_ENV !== "production") {
  globalThis.__annourPgPool = pool;
}

export type ExecuteValues = unknown;

export async function selectRows<T extends QueryResultRow = QueryResultRow>(
  sql: string,
  values: ExecuteValues[] = [],
): Promise<T[]> {
  const result = await pool.query<T>(toPgSql(sql), values);
  return result.rows;
}

export type ExecuteResult = {
  affectedRows: number;
};

export async function execute(
  sql: string,
  values: ExecuteValues[] = [],
): Promise<ExecuteResult> {
  const result = await pool.query(toPgSql(sql), values);
  return { affectedRows: result.rowCount ?? 0 };
}

export type TransactionConnection = {
  execute: (sql: string, values?: ExecuteValues[]) => Promise<unknown>;
  query: PoolClient["query"];
};

export async function inTransaction<T>(
  callback: (connection: TransactionConnection) => Promise<T>,
): Promise<T> {
  const connection = await pool.connect();
  try {
    await connection.query("BEGIN");
    const adapter: TransactionConnection = {
      execute: async (sql, values = []) => {
        const result = await connection.query(toPgSql(sql), values);
        return [{ affectedRows: result.rowCount ?? 0 }];
      },
      query: connection.query.bind(connection),
    };
    const result = await callback(adapter);
    await connection.query("COMMIT");
    return result;
  } catch (error) {
    await connection.query("ROLLBACK");
    throw error;
  } finally {
    connection.release();
  }
}
