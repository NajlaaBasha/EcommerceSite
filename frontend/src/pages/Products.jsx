import React, { useEffect, useState } from "react";
import API from "../api";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products")
      .then((res) => {
        console.log("Products:", res.data);
        setProducts(res.data);
      })
      .catch((err) => {
        console.error("Failed to load products:", err);
      });
  }, []);

  const handleAddToCart = async (productId) => {
    try {
      await API.post("/cart/add", { productId, quantity: 1 });
      alert("Added to cart");
    } catch (err) {
      console.error("Add to cart failed:", err.response?.data || err.message);
      alert("Failed to add to cart");
    }
  };

  return (
    <div className="container">
      <h2 style={{ textAlign: "center", margin: "20px 0" }}>Products</h2>

      <div className="product-grid">
        {products.map((product) => (
          <div key={product._id} className="card">
            <img
              src={`http://localhost:5000${product.image}`}
              alt={product.name}
            />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <p>{product.description}</p>
            <button
              onClick={() => handleAddToCart(product._id)}
              className="mt-3 bg-blue-500 hover:bg-blue-600 text-white py-1 px-4 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
