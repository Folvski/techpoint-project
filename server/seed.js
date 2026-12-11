const db = require("./db");
const products = require("../data/products.json");

async function seed() {
  for (const p of products) {
    await db.query(
      "REPLACE INTO products (id, name, category, image, price, rating, description) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [p.id, p.name, p.category, p.image, p.price, p.rating, p.description]
    );
  }
  console.log("Добавлено товаров: " + products.length);
  await db.end();
}

seed();