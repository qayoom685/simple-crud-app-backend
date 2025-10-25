const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product.model.js");
const ProductRoute = require("./routes/product.route.js");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// routes
app.use("/api/products", ProductRoute);

app.get("/", (req, res) => {
  res.send("Hello World from pak");
});

mongoose
  .connect(
    "mongodb+srv://qayoomk013_db_user:Luv5dV30z1IeMAaf@backendnode.ts01idh.mongodb.net/Node-API?retryWrites=true&w=majority&appName=BackendNode"
  )
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch(() => {
    console.log("Connection failed");
  });
