const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true, enum: ["Signature Bowls", "Warm Bowls", "Salads", "Bases", "Proteins", "Toppings", "Dressings", "Beverages"] },
  image: { type: String, required: true },
  calories: { type: Number, required: true },
  isCustomComponent: { type: Boolean, default: false }, // if true, it's a builder component (base/protein/topping)
  dietary: [{ type: String, enum: ["Vegan", "Vegetarian", "Gluten-Free", "Dairy-Free", "Spicy"] }],
}, { timestamps: true });

module.exports = mongoose.model("Product", ProductSchema);
