const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./demo.db');

db.serialize(() => {
  db.run("DROP TABLE IF EXISTS users");
  db.run(`
    CREATE TABLE users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      email TEXT NOT NULL
    )
  `);

  const stmt = db.prepare("INSERT INTO users (username, email) VALUES (?, ?)");
  stmt.run("alice", "alice@example.com");
  stmt.run("bob", "bob@example.com");
  stmt.run("charlie", "charlie@example.com");
  stmt.finalize();

  console.log("DB initialized with sample users.");
});

db.close();
