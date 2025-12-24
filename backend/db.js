// db.js
const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root", // or your MySQL username
  password: '@1234@1234', // your MySQL password
  database: "vaidikvidhan",
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err);
    return;
  }
  console.log("Connected to MySQL");
});

module.exports = db;
