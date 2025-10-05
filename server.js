const express = require("express");
const path = require("path");

const app = express();

// সব static ফাইল public ফোল্ডার থেকে সার্ভ করবো
app.use(express.static(path.join(__dirname, "public")));

// root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// dashboard route
app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "dashboard.html"));
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
