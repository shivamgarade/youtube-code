const express = require("express");
const validators = require("./middlewares/validator.middleware");

const app = express();
app.use(express.json());

// for now just dummy api
app.post("/register", validators.registerValidationRules, (req, res) => {
  const { name, email, password } = req.body;

  return res.status(200).json({
    message: "User registered successfully",
    user: { name, email, password },
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
