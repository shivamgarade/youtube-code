const express = require("express");
const rateLimit = require("express-rate-limit");

const app = express();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs,
  message: "Too many requests from this IP, please try again later.",
});

// application wise
app.use(limiter);

app.post("/api/auth/register",limiter, () => {
  return res.status(201).json({ message: "User registered successfully" });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
