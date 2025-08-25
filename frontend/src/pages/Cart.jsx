import React, { useEffect, useState } from "react";
import API from "../api";
import "./Cart.css";

const Cart = () => {
  const [cart, setCart] = useState(null);

  const loadCart = () => {
    API.get("/cart").then((res) => setCart(res.data));
  };

  useEffect(() => {
    loadCart();
  }, []);

  const removeItem = async (id) => {
    await API.post("/cart/remove", { productId: id });
    loadCart();
  };

  // ✅ Place order
  const placeOrder = async () => {
    try {
      const res = await API.post("/orders/place"); // backend route
      alert("Order placed successfully!");
      setCart({ items: [] }); // clear cart in UI
      // Optional: redirect to "My Orders" page
    } catch (err) {
      console.error(err);
      alert("Failed to place order");
    }
  };

  if (!cart) return <p>Loading...</p>;

  return (
    <div className="cart-container">
      {cart.items && cart.items.length > 0 ? (
        <>
          {cart.items.map((item) => (
            <div className="cart-item" key={item.product._id}>
              <img src={item.product.image} alt={item.product.name} />
              <h3>{item.product.name}</h3>
              <p>₹{item.product.price}</p>
              <p>Qty: {item.quantity}</p>
              <button onClick={() => removeItem(item.product._id)}>
                Remove
              </button>
            </div>
          ))}

          {/* ✅ Place Order button at bottom */}
          <button className="place-order-btn" onClick={placeOrder}>
            Place Order
          </button>
        </>
      ) : (
        <p>Your cart is empty</p>
      )}
    </div>
  );
};

export default Cart;
