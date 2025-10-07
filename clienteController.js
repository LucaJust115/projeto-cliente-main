const express = require("express");
const db = require("./db");
const router = express.Router();

router.post("/clientes", (req, res) => {
  const { nome, email } = req.body;
  if (!nome || !email) {
    return res.status(400).json({ error: "Nome e email são obrigatórios" });
  }

  const query = `INSERT INTO clientes (nome, email) VALUES (?, ?)`;
  db.run(query, [nome, email], function (err) {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    res.status(201).json({ id: this.lastID, nome, email });
  });
});

router.get("/clientes", (req, res) => {
  db.all(`SELECT * FROM clientes`, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

module.exports = router;

//teste