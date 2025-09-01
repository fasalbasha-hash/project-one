import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const DB_FILE = process.env.DB_FILE || path.join(process.cwd(), "data.sqlite");

export const db = new Database(DB_FILE);

export function init() {
  const ddl = `
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `;
  db.exec(ddl);
}
