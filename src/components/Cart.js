import React from "react";

function Cart({ cart, total, setDelivery, placeOrder }) {
  return (
    <div className="cart">
      <h2>🛒 Cart</h2>

      <ul>
        {cart.map((item, index) => (
          <li key={index}>
            {item.name} - {item.price} Birr
          </li>
        ))}
      </ul>

      <h3>Delivery</h3>
      <select onChange={(e) => setDelivery(parseInt(e.target.value))}>
        <option value="0">Pickup (Free)</option>
        <option value="50">Delivery (+50 Birr)</option>
      </select>

      <h2>Total: {total} Birr</h2>

      <button className="order-btn" onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
}

export default Cart;