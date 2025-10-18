const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const port = 3000;

const db = new sqlite3.Database('./demo.db');

// 취약한 엔드포인트: 문자열 결합으로 쿼리 생성 (절대 이렇게 쓰지 마세요)
app.get('/vulnerable', (req, res) => {
  const name = req.query.name || '';
  // !!! 취약: user input을 직접 쿼리에 집어넣음
  const query = `SELECT id, username, email FROM users WHERE username = '${name}'`;
  console.log("VULN QUERY:", query);
  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).send({ error: err.message });
    res.send({ rows });
  });
});

// 안전한 엔드포인트: 파라미터 바인딩 사용
app.get('/safe', (req, res) => {
  const name = req.query.name || '';
  const query = `SELECT id, username, email FROM users WHERE username = ?`;
  console.log("SAFE QUERY:", query, "PARAM:", name);
  db.all(query, [name], (err, rows) => {
    if (err) return res.status(500).send({ error: err.message });
    res.send({ rows });
  });
});

// 데모용: 모든 유저 조회
app.get('/users', (req, res) => {
  db.all("SELECT id, username, email FROM users", [], (err, rows) => {
    if (err) return res.status(500).send({ error: err.message });
    res.send({ rows });
  });
});

app.listen(port, () => {
  console.log(`SQL Injection demo listening at http://localhost:${port}`);
});
