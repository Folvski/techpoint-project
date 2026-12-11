const express = require("express");
const path = require("path");
const bcrypt = require("bcryptjs");
const db = require("./db");

const app = express();
const root = path.join(__dirname, "..");

app.use(express.json());
app.use("/css", express.static(path.join(root, "css")));
app.use("/js", express.static(path.join(root, "js")));
app.use("/img", express.static(path.join(root, "img")));

app.get(["/", "/:page.html"], (req, res) => {
  res.sendFile((req.params.page || "index") + ".html", { root });
});

app.get("/api/products", async (req, res) => {
  const [products] = await db.query("SELECT * FROM products ORDER BY id");
  res.json(products);
});

app.listen(3000, () => console.log("Сайт: http://localhost:3000"));