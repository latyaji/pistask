const mongoose = require("mongoose");
const app = require("./src/app");

const PORT = 5001;

mongoose
  .connect("mongodb://127.0.0.1:27017/product_inventory")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch(console.error);
