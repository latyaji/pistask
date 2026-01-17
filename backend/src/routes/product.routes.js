const router = require("express").Router();
const controller = require("../controllers/product.controller");
const { createProductValidator } = require("../validators/product.validator");

router.post("/", createProductValidator, controller.createProduct);
router.get("/", controller.getProducts);
router.delete("/:id", controller.deleteProduct);

module.exports = router;
