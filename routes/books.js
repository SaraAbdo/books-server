import express from "express";
import pgclient from "../db.js";

const router = express.Router();

// Get all books
router.get("/", async (req, res) => {
  try {
    const result = await pgclient.query("SELECT * FROM books");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching books:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get a single book by ID
router.get("/:id", async (req, res) => {
  try {
    const result = await pgclient.query("SELECT * FROM books WHERE id = $1", [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
  res.status(500).json({ error: err.message });
    // res.status(500).json({ error: "Internal server error" });
  }
});

// Add a new book
router.post("/", async (req, res) => {
  const { title, author, year } = req.body;
  try {
    const result = await pgclient.query(
      "INSERT INTO books (title, author, year) VALUES ($1, $2, $3) RETURNING *",
      [title, author, year]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a book
router.put("/:id", async (req, res) => {
  const { title, author, year } = req.body;
  try {
    const result = await pgclient.query(
      "UPDATE books SET title = $1, author = $2, year = $3 WHERE id = $4 RETURNING *",
      [title, author, year, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Delete a book
router.delete("/:id", async (req, res) => {
  try {
    const result = await pgclient.query("DELETE FROM books WHERE id = $1 RETURNING *", [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.json({ message: "Book deleted", book: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;