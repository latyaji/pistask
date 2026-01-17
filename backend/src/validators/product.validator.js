const { body } = require("express-validator");

exports.createProductValidator = [
  body("name").notEmpty().withMessage("Product name is required"),
  body("quantity")
    .isInt({ min: 0 })
    .withMessage("Quantity must be a positive number"),
];
