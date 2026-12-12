require("dotenv").config();
const express = require("express");
const pg = require("pg");
const cors = require("cors");

const app = express();
const PORT = 4000;

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

pool.on("error", (err) => {
  console.error("Unexpected database error:", err);
});

const validateContact = (name, number) =>
  Boolean(name?.trim() && number?.trim());

app.get("/contacts", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, number FROM contacts ORDER BY id",
    );
    res.json(result.rows);
  } catch (err) {
    console.error("GET /contacts error:", err);
    res.status(500).json({ error: "Failed to fetch contacts" });
  }
});

app.post("/contacts", async (req, res) => {
  const { name, number } = req.body;
  if (!validateContact(name, number)) {
    return res.status(400).json({ error: "Name and number are required" });
  }
  try {
    const result = await pool.query(
      "INSERT INTO contacts (name, number) VALUES ($1, $2) RETURNING id, name, number",
      [name.trim(), number.trim()],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("POST /contacts error:", err);
    res.status(500).json({ error: "Failed to add contact" });
  }
});

app.put("/contacts/:id", async (req, res) => {
  const { id } = req.params;
  const { name, number } = req.body;
  if (!validateContact(name, number)) {
    return res.status(400).json({ error: "Name and number are required" });
  }
  try {
    const result = await pool.query(
      "UPDATE contacts SET name = $1, number = $2 WHERE id = $3 RETURNING id, name, number",
      [name.trim(), number.trim(), id],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Contact not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error("PUT /contacts/:id error:", err);
    res.status(500).json({ error: "Failed to update contact" });
  }
});

app.delete("/contacts/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      "DELETE FROM contacts WHERE id = $1 RETURNING id",
      [id],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Contact not found" });
    }
    res.json({ success: true });
  } catch (err) {
    console.error("DELETE /contacts/:id error:", err);
    res.status(500).json({ error: "Failed to delete contact" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
