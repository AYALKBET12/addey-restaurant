import React from "react";

function Menu({ addToCart }) {
  const foods = [
        { name: "sga firfir", price: 1000 },
        { name: "especial be enkulal", price: 500 },
        { name: "Special be avocado", price: 700 },
        { name: "birra", price: 100 },
        { name: "Shiro", price: 300 },
        { name: "Doro Wot", price: 800 },
        { name: "Tibs", price: 600 },
        { name: "Kitfo", price: 1500 }
  ];

  return (
    <div className="menu">
      <h2>Menu</h2>
      <div className="menu-items">
        {foods.map((food, index) => (
          <div className="card" key={index}>
            <h3>{food.name}</h3>
            <p>{food.price} Birr</p>
            <button onClick={() => addToCart(food)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;