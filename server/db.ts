import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(__dirname, 'data', 'game.db');
const db = new Database(dbPath);

// Enable WAL mode for better concurrent performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS game_scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id),
    score INTEGER NOT NULL,
    treasure_found INTEGER NOT NULL DEFAULT 0,
    boxes_opened INTEGER NOT NULL DEFAULT 0,
    played_at TEXT DEFAULT (datetime('now'))
  );
`);

// Prepared statements
export const createUser = db.prepare(
  'INSERT INTO users (username, password_hash) VALUES (?, ?)'
);

export const findUserByUsername = db.prepare(
  'SELECT * FROM users WHERE username = ?'
);

export const findUserById = db.prepare(
  'SELECT id, username, created_at FROM users WHERE id = ?'
);

export const insertScore = db.prepare(
  'INSERT INTO game_scores (user_id, score, treasure_found, boxes_opened) VALUES (?, ?, ?, ?)'
);

export const getScoresByUserId = db.prepare(
  'SELECT id, score, treasure_found, boxes_opened, played_at FROM game_scores WHERE user_id = ? ORDER BY played_at DESC LIMIT 50'
);

export default db;
