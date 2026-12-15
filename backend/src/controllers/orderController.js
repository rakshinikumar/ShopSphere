import Order from "../models/Order.js";
import Product from "../models/Product.js";

export async function createOrder(req, res) {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    if (!Array.isArray(items) || items.length === 0 || !shippingAddress?.trim()) return res.status(400).json({ message: "Cart items and shipping address are required." });
    if (!["COD", "DEMO"].includes(paymentMethod)) return res.status(400).json({ message: "Choose a supported payment method." });
    const savedItems = [];
    let total = 0;
    for (const item of items) {
      const product = await Product.findById(item.productId);
      const quantity = Number(item.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) return res.status(400).json({ message: "A product is unavailable or has insufficient stock." });
      savedItems.push({ product: product._id, name: product.name, image: product.image, price: product.price, quantity });
      total += product.price * quantity;
    }
    const order = await Order.create({
      user: req.user._id, items: savedItems, shippingAddress, paymentMethod, total,
      paymentStatus: paymentMethod === "DEMO" ? "Demo successful (simulated)" : "Pay on delivery"
    });
    for (const item of savedItems) await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    res.status(201).json(order);
  } catch (error) { res.status(500).json({ message: error.message }); }
}
export async function myOrders(req, res) {
  try { res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 })); }
  catch (error) { res.status(500).json({ message: error.message }); }
}
export async function allOrders(req, res) {
  try { res.json(await Order.find().populate("user", "name email").sort({ createdAt: -1 })); }
  catch (error) { res.status(500).json({ message: error.message }); }
}
export async function updateOrderStatus(req, res) {
  try {
    const allowed = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid order status." });
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!order) return res.status(404).json({ message: "Order not found." });
    res.json(order);
  } catch (error) { res.status(400).json({ message: error.message }); }
}