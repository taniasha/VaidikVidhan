const express = require("express");
const router = express.Router();
const db = require("../db"); // adjust path if needed
const moment = require("moment");

// 🛒 GET /api/cart?userId=1
router.get("/", (req, res) => {
  const userId = req.query.userId;
  if (!userId) return res.status(400).json({ error: "Missing userId" });

  const sql = `
    SELECT c.productId AS id, c.quantity, p.name, p.price, p.image_url
    FROM cart c
    JOIN products p ON c.productId = p.id
    WHERE c.userId = ?
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.error("❌ Error fetching cart:", err);
      return res.status(500).json({ error: "Database error" });
    }

    res.json(result);
  });
});


// ✅ POST /api/cart/add
router.post("/add", (req, res) => {
  const { userId, productId, quantity } = req.body;

  const sql = `
    INSERT INTO cart (userId, productId, quantity)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)
  `;

  db.query(sql, [userId, productId, quantity], (err, result) => {
    if (err) return res.status(500).json({ error: "Insert failed" });
    res.json({ message: "Item added or updated" });
  });
});


// ✅ POST /api/cart/update
router.post("/update", (req, res) => {
  const { userId, productId, quantity } = req.body;

  const sql = "UPDATE cart SET quantity = ? WHERE userId = ? AND productId = ?";
  db.query(sql, [quantity, userId, productId], (err, result) => {
    if (err) return res.status(500).json({ error: "Update failed" });
    res.json({ message: "Cart updated" });
  });
});


// ✅ POST /api/cart/delete
router.post("/delete", (req, res) => {
  const { userId, productId } = req.body;

  const sql = "DELETE FROM cart WHERE userId = ? AND productId = ?";
  db.query(sql, [userId, productId], (err, result) => {
    if (err) return res.status(500).json({ error: "Delete failed" });
    res.json({ message: "Item removed" });
  });
});



module.exports = router;

