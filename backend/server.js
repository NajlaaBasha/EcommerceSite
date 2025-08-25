const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Static folder for images
app.use("/media", express.static(path.join(__dirname, "media")));

// Import routes
const userRoutes = require("./Routes/user");
const productRoutes = require("./Routes/products");
const cartRoutes = require("./Routes/cart");
const orderRoutes = require("./Routes/orders");

// Use routes with /api prefix
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(" MongoDB connected");
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    );
  })
  .catch((err) => console.error(" MongoDB connection error:", err));

