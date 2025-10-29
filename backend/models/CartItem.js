const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
  productId: { type: Number, required: true },
  qty: { type: Number, required: true, default: 1 },
  userId: { type: String, default: "default" }, // For mock user persistence
});

module.exports = mongoose.model("CartItem", cartItemSchema);
