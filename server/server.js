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

app.post("/api/register", async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.sendStatus(400);

    const hash = await bcrypt.hash(password, 10);
    try{
        await db.query("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", [name, email, hash]);
        res.sendStatus(201);
    }
    catch (error){
        if (error.code === "ER_DUP_ENTRY") return res.sendStatus(409);
        throw error;
    }
});

app.listen(3000, () => console.log("Сайт: http://localhost:3000"));