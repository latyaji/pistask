const router = require("express").Router();
const Category = require("../models/Category.model");

router.get("/", async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

module.exports = router;
