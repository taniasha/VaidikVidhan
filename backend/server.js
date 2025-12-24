const express = require("express");
const cors = require("cors");
const mysql = require("mysql");
const app = express();
const PORT = 5000;
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const cartRoutes = require('./routes/cartRoutes');
const adminRoutes = require("./routes/admin"); 
const orderRoutes = require("./routes/orderRoutes");
const sendLoginNotification = require('./sendLoginEmail')// adjust path as per your folder
const bookingRoutes = require('./routes/booking');


app.use(cors());
app.use(express.json());


// 🔗 MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "@1234@1234", // <- use your real password here
  database: "vaidikvidhan",
});


// ✅ Test DB connection
db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err);
  } else {
    console.log("MySQL connected");
  }
});


// ✅ Products route
app.get("/api/products", (req, res) => {
  const query = "SELECT * FROM products";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching products:", err);
      res.status(500).json({ error: "Failed to fetch products" });
    } else {
      res.json(results);
    }
  });
});


// Signup Route
app.post('/api/signup', (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = bcrypt.hashSync(password, 10);
  db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, hashedPassword],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Signup failed" });
      res.json({ message: "User registered" });
    }
  );
});


// Login Route
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
    if (err || results.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const user = results[0];
    const isPasswordValid = bcrypt.compareSync(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
         name: user.name,
        isAdmin: user.is_admin  // 👈 this is added to token
      },
      process.env.JWT_SECRET || "secretKey", // fallback if .env is missing
      { expiresIn: "2h" }
    );
      sendLoginNotification(user.email, user.name);
    res.json({
      message: "Login successful",
      token,
      userId: user.id,
      email: user.email,
      name: user.name,
      isAdmin: user.is_admin  // 👈 return this to frontend
    });
    
  });
});


 //Cart Route
app.use('/api/cart', cartRoutes);

//booking route
app.use('/', bookingRoutes);

//Admin Route
app.use("/api/secret-admin-98342", adminRoutes);  // example

// app.use("/api/admin", adminRoutes);

//order 
app.use("/api", orderRoutes);


app.get("/admin", (req, res) => {
  res.status(404).send("Page not found");
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
