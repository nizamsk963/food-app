import { useEffect, useState } from "react";

function FoodList({ addToCart }) {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/foods")
      .then(res => res.json())
      .then(data => setFoods(data));
  }, []);

  return (
    <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
      {foods.map((item, index) => (
        <div key={index}>
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
          <button onClick={() => addToCart(item.name, item.price)}>
            Add
          </button>
        </div>
      ))}
    </div>
  );
}

export default FoodList;