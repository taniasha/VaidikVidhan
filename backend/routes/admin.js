const express = require("express");
const router = express.Router();
const db = require("../db");
const jwt = require("jsonwebtoken");

// 🔐 Middleware to verify admin JWT
function verifyAdmin(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.isAdmin) return res.status(403).json({ error: "Admin access only" });

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
}


// 📦 GET all placed orders (admin view)
router.get("/orders", verifyAdmin, (req, res) => {
  const sql = `
    SELECT 
      users.name AS username,
      products.name AS product_name,
      orders.quantity,
      orders.order_id,
      orders.product_id       
    FROM orders
    JOIN users ON orders.user_id = users.id
    JOIN products ON orders.product_id = products.id
    WHERE orders.status != 'cancelled'
    ORDER BY orders.order_id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ Failed to fetch admin orders:", err);
      return res.status(500).json({ error: "Database error" });
    }
    return res.json(results);
  });
});



//to add new products
router.post("/add-product", verifyAdmin, (req, res) => {
  const { name, description, price, image_url } = req.body;

  if (!name || !price) {
    return res.status(400).json({ error: "Name and price are required" });
  }

  const sql = `
    INSERT INTO products (name, description, price, image_url)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, description, price, image_url], (err, result) => {
    if (err) {
      console.error("❌ Failed to insert product:", err);
      return res.status(500).json({ error: "Database error" });
    }

    res.json({ message: "Product added", productId: result.insertId });
  });
});


// 🔐 Middleware to verify admin is already in place and deelte thr product
router.delete('/product/:id', verifyAdmin, (req, res) => {
  const productId = req.params.id;

  const sql = `DELETE FROM products WHERE id = ?`;
  db.query(sql, [productId], (err, result) => {
    if (err) {
      console.error(" Failed to delete product:", err);
      return res.status(500).json({ error: "Failed to delete product" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  });
});



module.exports = router;