const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample products
let products = [
  {
    id: 1,
    name: "Vintage Watch",
    description: "Classic style, well-maintained.",
    price: 2500,
    category: "Accessories",
    image: "face cards/bike.jpg"
  },
  {
    id: 2,
    name: "Leather Bag",
    description: "Genuine leather shoulder bag.",
    price: 1800,
    category: "Fashion",
    image: "face cards/book.jpg"
  },
  {
    id: 3,
    name: "Retro Lamp",
    description: "Adds aesthetic warmth to your space.",
    price: 900,
    category: "Home",
    image: "face cards/fashion.jpg"
  }
];
// Serve frontend
app.use(express.static("public"));

// ✅ Root route
app.get("/", (req, res) => {
  res.send("🚀 API is running! Visit /api/products to see the products.");
});

// ✅ Products API
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
app.use(express.static("public"));
