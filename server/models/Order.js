const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      name: { type: String }, // Can be product name or "Custom Bowl"
      price: { type: Number, required: true },
      quantity: { type: Number, required: true, default: 1 },
      customizations: {
        bases: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
        proteins: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
        toppings: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
        dressings: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }]
      }
    }
  ],
  totalPrice: { type: Number, required: true },
  status: { type: String, enum: ["Preparing", "Ready", "Out for Delivery", "Delivered", "Cancelled"], default: "Preparing" },
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zip: String
  },
  paymentStatus: { type: String, enum: ["Pending", "Completed", "Failed"], default: "Pending" }
}, { timestamps: true });

module.exports = mongoose.model("Order", OrderSchema);
