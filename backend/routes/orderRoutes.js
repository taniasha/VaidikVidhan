const express = require("express");
const router = express.Router();
const moment = require("moment");
const db = require("../db");
const jwt = require("jsonwebtoken");


router.post('/place-order', (req, res) => {
  console.log("✅ Request body:", req.body);
  const { user_id, items } = req.body;

  if (!user_id || !Array.isArray(items)) {
    return res.status(400).json({ error: "Invalid data" });
  }

  // 👇 Format: YYYYMMDDHHmmss
  const timestamp = moment().format("YYYYMMDDHHmmss");

  // 👇 Order IDs: datetime_01, datetime_02, ...
  const values = items.map((item, index) => [
    `${timestamp}_${String(index + 1).padStart(2, '0')}`, // padded _01, _02, _03...
    user_id,
    item.product_id,
    item.quantity,
  ]);

  const orderIds = values.map(v => v[0]);

  const sql = "INSERT INTO orders (order_id, user_id, product_id, quantity) VALUES ?";

  db.query(sql, [values], (err, result) => {
    if (err) {
      console.error("❌ Error placing order:", err);
      return res.status(500).json({ error: "Failed to place order" });
    }

    console.log("✅ Order IDs generated:", orderIds);
    res.json({
      message: "Order placed",
      inserted: result.affectedRows,
      order_ids: orderIds
    });
  });
});



router.delete("/cart/clear", (req, res) => {
  const userId = req.query.userId;
  if (!userId) return res.status(400).json({ error: "Missing userId" });

  db.query("DELETE FROM cart WHERE userId = ?", [userId], (err) => {
    if (err) {
      console.error("Failed to clear cart:", err);
      return res.status(500).json({ error: "DB error" });
    }
    res.json({ success: true });
  });
});



//  Route to Fetch Cancelled Orders
// 📦 GET only cancelled orders
router.get("/cancelled-orders", (req, res) => {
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
    WHERE orders.status = 'cancelled'
    ORDER BY orders.order_id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ Failed to fetch cancelled orders:", err);
      return res.status(500).json({ error: "Database error" });
    }
    return res.json(results);
  });
});




// ✅ This should be in routes/orderRoutes.js
router.post('/cancel-order',(req, res) => {
  console.log("📥 Cancel Request Body:", req.body); // MUST log object with order_id & product_id
  const { order_id, product_id } = req.body;

  if (!order_id || !product_id) {
    return res.status(400).json({ error: "Missing order ID or product ID" });
  }

  const sql = `UPDATE orders SET status = 'cancelled' WHERE order_id = ? AND product_id = ?`;
  db.query(sql, [order_id, product_id], (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to cancel order" });
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "No matching order found" });
    }
    return res.json({ message: "Order cancelled successfully" });
  });
});


// History of orders being placed by user
// ✅ In orderRoutes.js


router.get("/user/orders", (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Token missing" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id; // ✅ should be there in token

    const sql = `
      SELECT o.order_id, o.product_id, o.quantity, o.status, p.name AS product_name
      FROM orders o
      JOIN products p ON o.product_id = p.id
      WHERE o.user_id = ?
      ORDER BY o.order_id DESC
    `;

    db.query(sql, [userId], (err, results) => {
      if (err) {
        console.error("❌ Order fetch failed:", err);
        return res.status(500).json({ error: "Database error" });
      }
      return res.json(results); // ✅ returns array
    });
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
});

module.exports = router;

