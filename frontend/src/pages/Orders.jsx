import React, { useEffect, useState } from "react";
import API from "../api";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/orders").then((res) => setOrders(res.data));
  }, []);

  const clearOrders = () => {
    setOrders([]);
  };

  return (
    <div className="orders-container">
      <h2 className="orders-title">Your Orders</h2>

      {orders.length > 0 && (
        <button onClick={clearOrders} className="clear-orders-btn">
          Clear Orders
        </button>
      )}

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <ul className="orders-list">
          {orders.map((o) => (
            <li key={o._id} className="order-item">
              <p>Total: ₹{o.total}</p>
              <ul>
                {o.items.map((it) => (
                  <li key={it._id}>
                    {it.product.name} x {it.quantity}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Orders;
