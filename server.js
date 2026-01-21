const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const db = new sqlite3.Database("./database.db");

// Создаём таблицу
db.run(`
CREATE TABLE IF NOT EXISTS parts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    status TEXT,
    price REAL
)
`);

// Получить все запчасти
app.get("/api/parts", (req, res) => {
    db.all("SELECT * FROM parts", (err, rows) => {
        res.json(rows);
    });
});

// Добавить
app.post("/api/parts", (req, res) => {
    const { name, status, price } = req.body;
    db.run(
        "INSERT INTO parts (name, status, price) VALUES (?, ?, ?)",
           [name, status, price],
           () => res.json({ success: true })
    );
});

// Удалить
app.delete("/api/parts/:id", (req, res) => {
    db.run("DELETE FROM parts WHERE id = ?", [req.params.id]);
    res.json({ success: true });
});

// Сменить статус
app.put("/api/parts/:id", (req, res) => {
    db.run(
        "UPDATE parts SET status = ? WHERE id = ?",
        [req.body.status, req.params.id]
    );
    res.json({ success: true });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
