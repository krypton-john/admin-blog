import { createClient, type Client, type Row } from "@libsql/client";

export type NewsItem = {
  id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
};

let client: Client | null = null;
let schemaReady = false;

function getClient(): Client {
  if (!client) {
    const url = process.env.TURSO_DATABASE_URL ?? "file:data/blog.db";
    const authToken = process.env.TURSO_AUTH_TOKEN;

    client = authToken
      ? createClient({ url, authToken })
      : createClient({ url });
  }

  return client;
}

async function ensureSchema(db: Client) {
  if (schemaReady) return;

  await db.execute(`
    CREATE TABLE IF NOT EXISTS news_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);

  schemaReady = true;
}

function rowToNewsItem(row: Row): NewsItem {
  return {
    id: Number(row.id),
    title: row.title as string,
    content: row.content as string,
    created_at: row.created_at as string,
    updated_at: row.updated_at as string,
  };
}

export async function getNewsItems(): Promise<NewsItem[]> {
  const db = getClient();
  await ensureSchema(db);

  const result = await db.execute(
    "SELECT * FROM news_items ORDER BY updated_at DESC"
  );

  return result.rows.map(rowToNewsItem);
}

export async function createNewsItem(
  title: string,
  content: string
): Promise<NewsItem> {
  const db = getClient();
  await ensureSchema(db);

  const now = new Date().toISOString();
  const insert = await db.execute({
    sql: "INSERT INTO news_items (title, content, created_at, updated_at) VALUES (?, ?, ?, ?)",
    args: [title, content, now, now],
  });

  const result = await db.execute({
    sql: "SELECT * FROM news_items WHERE id = ?",
    args: [Number(insert.lastInsertRowid)],
  });

  return rowToNewsItem(result.rows[0]);
}

export async function deleteNewsItem(id: number): Promise<boolean> {
  const db = getClient();
  await ensureSchema(db);

  const result = await db.execute({
    sql: "DELETE FROM news_items WHERE id = ?",
    args: [id],
  });

  return result.rowsAffected > 0;
}
