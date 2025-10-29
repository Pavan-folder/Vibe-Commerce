const mongoose = require("mongoose");

const checkoutSchema = new mongoose.Schema({
  cartItems: [{ productId: Number, qty: Number }],
  total: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now },
  userId: { type: String, default: "default" },
});

module.exports = mongoose.model("Checkout", checkoutSchema);
