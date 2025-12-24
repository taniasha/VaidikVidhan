const bcrypt = require("bcrypt");

bcrypt.hash("@1234@1234", 10, (err, hash) => {
  if (err) throw err;
  console.log("Hashed Password:", hash);
});
