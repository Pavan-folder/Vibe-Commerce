const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.get("/api/products", async (req, res) => {
  try {
    const Product = require("./models/Product");
    const products = await Product.find();
    if (products.length === 0) {
      // Seed mock products
      const mockProducts = [
        { id: 1, name: "Laptop", price: 999.99 },
        { id: 2, name: "Mouse", price: 29.99 },
        { id: 3, name: "Keyboard", price: 79.99 },
        { id: 4, name: "Monitor", price: 299.99 },
        { id: 5, name: "Headphones", price: 149.99 },
        { id: 6, name: "Tablet", price: 499.99 },
        { id: 7, name: "Smartphone", price: 699.99 },
        { id: 8, name: "Printer", price: 199.99 },
      ];
      await Product.insertMany(mockProducts);
      res.json(mockProducts);
    } else {
      res.json(products);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/cart", async (req, res) => {
  try {
    const CartItem = require("./models/CartItem");
    const { productId, qty } = req.body;
    const existingItem = await CartItem.findOne({
      productId,
      userId: "default",
    });
    if (existingItem) {
      existingItem.qty += qty;
      await existingItem.save();
      res.json(existingItem);
    } else {
      const newItem = new CartItem({ productId, qty, userId: "default" });
      await newItem.save();
      res.json(newItem);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/cart/:id", async (req, res) => {
  try {
    const CartItem = require("./models/CartItem");
    const { id } = req.params;
    await CartItem.findOneAndDelete({
      productId: parseInt(id),
      userId: "default",
    });
    res.json({ message: "Item removed from cart" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/cart", async (req, res) => {
  try {
    const CartItem = require("./models/CartItem");
    const Product = require("./models/Product");
    const cartItems = await CartItem.find({ userId: "default" });
    const products = await Product.find();
    const cartWithDetails = cartItems.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return {
        id: item.productId,
        name: product ? product.name : "Unknown",
        price: product ? product.price : 0,
        qty: item.qty,
        total: product ? product.price * item.qty : 0,
      };
    });
    const total = cartWithDetails.reduce((sum, item) => sum + item.total, 0);
    res.json({ items: cartWithDetails, total });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/checkout", async (req, res) => {
  try {
    const Checkout = require("./models/Checkout");
    const CartItem = require("./models/CartItem");
    const { cartItems } = req.body;
    const total = cartItems.reduce((sum, item) => sum + item.total, 0);
    const checkout = new Checkout({ cartItems, total, userId: "default" });
    await checkout.save();
    // Clear cart
    await CartItem.deleteMany({ userId: "default" });
    res.json({
      message: "Checkout successful",
      total,
      timestamp: checkout.timestamp,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
