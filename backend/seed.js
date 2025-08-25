const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./Models/Product.js");

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log("MongoDB connected...");

  await Product.deleteMany();

    const products = await Product.insertMany([
      {
        id: 1,
        name: "Baby Footwear",
        price: 500,
        description: "Lightweight and peach color",
        category: "footwear",
        image: "/media/product1.jpg",
      },
      {
        id: 2,
        name: "Baby Footwear",
        price: 850,
        description: "Lightweight",
        category: "footwear",
        image: "/media/product2.jpg",
      },
      {
        id: 3,
        name: "Baby footwear",
        price: 890,
        description: "Lightweight and Blue one",
        category: "footwear",
        image: "/media/product3.jpg",
      },
      {
        id: 4,
        name: "Baby Footwear",
        price: 1245,
        description: "White colour lightweight",
        category: "footwear",
        image: "/media/product4.jpg",
      },
      {
        id: 5,
        name: "Baby Stoller",
        price: 8500,
        description: "Lightweight",
        category: "stroller",
        image: "/media/product5.jpg",
      },
      {
        id: 6,
        name: "Baby stroller",
        price: 10600,
        description: "Lightweight",
        category: "stroller",
        image: "/media/product6.jpg",
      },
      {
        id: 7,
        name: "Baby stroller",
        price: 17700,
        description: "Lightweight",
        category: "stroller",
        image: "/media/product7.jpg",
      },
      {
        id: 8,
        name: "Baby Toys",
        price: 600,
        description: "Hanging toy",
        category: "toy",
        image: "/media/product8.jpg",
      },
      {
        id: 9,
        name: "Baby Toys",
        price: 500,
        description: "Multicolor toy",
        category: "toy",
        image: "/media/product9.jpg",
      },
      {
        id: 10,
        name: "Baby Toys",
        price: 900,
        description: "Lightweight toy",
        category: "toy",
        image: "/media/product10.jpg",
      }
    ]);
   

    console.log("Inserted products:", products);
    console.log("Products seeded!");
    process.exit();
  })
  .catch(err => console.error(err));