import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Menu from "./components/Menu";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [delivery, setDelivery] = useState(0);

  const addToCart = (food) => {
    setCart([...cart, food]);
  };

  const total =
    cart.reduce((sum, item) => sum + item.price, 0) + delivery;

  const placeOrder = () => {
    fetch("http://localhost:3000/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        items: cart,
        delivery: delivery > 0 ? "Yes" : "No",
        total: total
      })
    })
      .then((res) => res.json())
      .then(() => {
        alert("✅ Order placed!");
        setCart([]);
      });
  };

  return (
    <div>
      <Navbar />
      <Menu addToCart={addToCart} />
      <Cart
        cart={cart}
        total={total}
        setDelivery={setDelivery}
        placeOrder={placeOrder}
      />
    </div>
  );
}

export default App;