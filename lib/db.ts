import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

export type NewsItem = {
  id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
};

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "blog.db");

function getDb() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const db = new Database(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS news_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);
  return db;
}

export function getNewsItems(): NewsItem[] {
  const db = getDb();
  try {
    return db
      .prepare("SELECT * FROM news_items ORDER BY updated_at DESC")
      .all() as NewsItem[];
  } finally {
    db.close();
  }
}

export function createNewsItem(title: string, content: string): NewsItem {
  const db = getDb();
  const now = new Date().toISOString();
  try {
    const result = db
      .prepare(
        "INSERT INTO news_items (title, content, created_at, updated_at) VALUES (?, ?, ?, ?)"
      )
      .run(title, content, now, now);

    return db
      .prepare("SELECT * FROM news_items WHERE id = ?")
      .get(result.lastInsertRowid) as NewsItem;
  } finally {
    db.close();
  }
}

export function deleteNewsItem(id: number): boolean {
  const db = getDb();
  try {
    const result = db
      .prepare("DELETE FROM news_items WHERE id = ?")
      .run(id);
    return result.changes > 0;
  } finally {
    db.close();
  }
}
