import Product from "../models/Product.js";

export async function listProducts(req, res) {
  try {
    const { search, category } = req.query;
    const filter = {};
    if (category && category !== "All") filter.category = category;
    if (search) filter.name = { $regex: search, $options: "i" };
    res.json(await Product.find(filter).sort({ createdAt: -1 }));
  } catch (error) { res.status(500).json({ message: error.message }); }
}
export async function getProduct(req, res) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json(product);
  } catch (error) { res.status(400).json({ message: "Invalid product ID." }); }
}
export async function createProduct(req, res) {
  try {
    const { name, price, category } = req.body;
    if (!name || price === undefined || !category) return res.status(400).json({ message: "Name, price and category are required." });
    res.status(201).json(await Product.create(req.body));
  } catch (error) { res.status(400).json({ message: error.message }); }
}
export async function updateProduct(req, res) {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json(product);
  } catch (error) { res.status(400).json({ message: error.message }); }
}
export async function deleteProduct(req, res) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json({ message: "Product deleted." });
  } catch (error) { res.status(400).json({ message: error.message }); }
}