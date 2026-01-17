const Product = require("../models/Product.model");
const { validationResult } = require("express-validator");

exports.createProduct = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Product name already exists" });
    }
    res.status(500).json({ message: "Server error" });
  }
};

exports.getProducts = async (req, res) => {
  const { page = 1, limit = 5, search = "", categories } = req.query;

  const query = {
    name: { $regex: search, $options: "i" },
  };

  if (categories) {
    query.categories = { $in: categories.split(",") };
  }

  const products = await Product.find(query)
    .populate("categories")
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  const total = await Product.countDocuments(query);

  res.json({
    products,
    totalPages: Math.ceil(total / limit),
  });
};

exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted successfully" });
};
