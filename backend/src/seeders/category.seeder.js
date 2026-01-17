const mongoose = require("mongoose");
const Category = require("../models/Category.model");

mongoose.connect("mongodb://127.0.0.1:27017/product_inventory");

const categories = [
  { name: "Electronics" },
  { name: "Grocery" },
  { name: "Furniture" },
  { name: "Clothing" },
];

(async () => {
  await Category.insertMany(categories);
  console.log("Categories seeded");
  process.exit();
})();
