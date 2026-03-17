import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("dairy.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    category TEXT NOT NULL,
    rating REAL DEFAULT 0,
    image_url TEXT,
    verified INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Seed initial data if empty
const count = db.prepare("SELECT count(*) as count FROM products").get() as { count: number };
if (count.count === 0) {
  const insert = db.prepare("INSERT INTO products (name, description, price, category, rating, image_url, verified) VALUES (?, ?, ?, ?, ?, ?, ?)");
  insert.run("Дээд зэргийн цэвэр сүү", "Фермийн шинэхэн, органик цэвэр сүү.", 4.50, "Сүү", 4.8, "https://picsum.photos/seed/milk/400/400", 1);
  insert.run("Гар аргаар бэлтгэсэн Чеддар", "12 сар хадгалсан, зөөлөн амттай бяслаг.", 12.00, "Бяслаг", 4.9, "https://picsum.photos/seed/cheese/400/400", 1);
  insert.run("Грек тараг", "Өтгөн, уураг ихтэй тараг.", 3.20, "Тараг", 4.5, "https://picsum.photos/seed/yogurt/400/400", 1);
  insert.run("Давстай цөцгийн тос", "Төгс боловсруулсан, баялаг амттай.", 5.50, "Цөцгийн тос", 4.7, "https://picsum.photos/seed/butter/400/400", 1);
  insert.run("Ванильтай зайрмаг", "Жинхэнэ ванильтай, зөөлөн бүтэцтэй.", 7.00, "Зайрмаг", 4.9, "https://picsum.photos/seed/icecream/400/400", 1);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/products", (req, res) => {
    const products = db.prepare("SELECT * FROM products ORDER BY created_at DESC").all();
    res.json(products);
  });

  app.post("/api/products", (req, res) => {
    const { name, description, price, category, image_url } = req.body;
    const info = db.prepare("INSERT INTO products (name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?)").run(name, description, price, category, image_url);
    const newProduct = db.prepare("SELECT * FROM products WHERE id = ?").get(info.lastInsertRowid);
    res.json(newProduct);
  });

  app.put("/api/products/:id/verify", (req, res) => {
    const { id } = req.params;
    db.prepare("UPDATE products SET verified = 1 WHERE id = ?").run(id);
    res.json({ success: true });
  });

  app.delete("/api/products/:id", (req, res) => {
    const { id } = req.params;
    db.prepare("DELETE FROM products WHERE id = ?").run(id);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
