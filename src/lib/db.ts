import Database from "better-sqlite3";
import path from "path";

// No ambiente de desenvolvimento, o banco fica na raiz do projeto
const dbPath = path.resolve(process.cwd(), "database.sqlite");
const db = new Database(dbPath);

// Inicialização das tabelas
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS plans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    topic TEXT NOT NULL,
    duration TEXT NOT NULL,
    content TEXT NOT NULL,
    tasks TEXT DEFAULT '[]', -- JSON array of { id, title, completed }
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  );
`);

export default db;
