import { useState } from "react";
import "./Pizza.css";

function Pizza() {
  const [pizza, setPizza] = useState({
    name: "Pepperoni",
    topping: ["Mushroom"],
  });

  return (
    <div className="pizza-container">
      <h2 className="pizza-name">Name: {pizza.name}</h2>
      <p className="pizza-toppings">Toppings: {pizza.topping.join("; ")}</p>
      <button className="add-cheese-btn"onClick={() =>setPizza({...pizza,topping: [...pizza.topping, "Cheese"],})}
      >
        Add Cheese
      </button>
    </div>
  );
}

export default Pizza;