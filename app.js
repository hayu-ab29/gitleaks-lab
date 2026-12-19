const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();

const db = new sqlite3.Database(':memory:');
db.run("CREATE TABLE users (id INTEGER, username TEXT)");
db.run("INSERT INTO users (id, username) VALUES (1, 'admin')");

// FIXED: Parameterized query prevents SQL Injection
app.get('/user', (req, res) => {
  const userId = req.query.id;
  const query = "SELECT * FROM users WHERE id = ?";
  
  db.all(query, [userId], (err, rows) => {
    if (err) {
      res.status(500).send("Database error");
    } else {
      res.json(rows);
    }
  });
});

// FIXED: Parameterized query on admin route
app.get('/admin', (req, res) => {
  const role = req.query.role;
  const query = "SELECT * FROM users WHERE username = ?";
  db.all(query, [role], (err, rows) => res.json(rows));
});

app.listen(3000, () => console.log('Secure app running on port 3000'));
