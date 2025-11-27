const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, "public")));

// Handlebars setup
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

// Render index.hbs
app.get("/", (req, res) => {
  res.render("index", { title: "Weather Dashboard" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});