const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/product.routes");
const categoryRoutes = require("./routes/category.routes");

const app = express();


app.use(cors());               
app.use(express.json());       


app.get("/", (req, res) => {
  res.status(200).send("Backend running fine");
});


app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);


app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

module.exports = app;
