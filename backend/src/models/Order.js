import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: String, image: String, price: Number, quantity: Number
  }],
  shippingAddress: { type: String, required: true },
  paymentMethod: { type: String, enum: ["COD", "DEMO"], required: true },
  paymentStatus: { type: String, default: "Pending" },
  status: { type: String, enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"], default: "Pending" },
  total: { type: Number, required: true }
}, { timestamps: true });
export default mongoose.model("Order", orderSchema);