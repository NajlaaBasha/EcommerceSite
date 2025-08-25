import React from "react";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div key={product._id} className="bg-white shadow-lg rounded-lg p-4">
  <img
    src={`http://localhost:5000${product.image}`}
    alt={product.name}
    className="w-full h-48 object-cover rounded"
  />
  <h2 className="text-lg font-bold mt-2">{product.name}</h2>
  <p className="text-gray-600">{product.description}</p>
  <p className="text-green-600 font-bold">₹{product.price}</p>
  <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
    Add to Cart
  </button>
</div>

  );
};

export default ProductCard;

