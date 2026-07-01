import { useState } from "react";
import "./MenuCard.css";

function Menu(props) {
  const [count, setCount] = useState(0);

  const increment = () => {
    if (count < props.stock) {
      setCount((prevCount) => prevCount + 1);
    }
  };
  const decrement = () => setCount((prevCount) => prevCount - 1);

  const handleAddToCart = () => {
    if (count === 0) return;

    if (count > props.stock) {
      alert("Not enough stock available.");
      return;
    }

    props.onAddToCart({
      name: props.name,
      price: props.price,
      quantity: count,
    });

    props.onDecreaseStock(props.id, count);

    setCount(0);
  };

  return (
    <>
      <div className="menu-card">
        <div className="img-container">
          <img src={props.img} />
        </div>

        <div className="content-container">
          <h2>Name: {props.name}</h2>
          <h2>Price: ${props.price}</h2>
          <h2>Rating: {props.rating}</h2>
          <h2 className={props.stock <= 5 ? "stock low-stock" : "stock"}>
            Stock: {props.stock}
          </h2>
          <p>Description: {props.description}</p>
        </div>

        <div className="buttons">
          <button onClick={decrement} disabled={count === 0}>
            -
          </button>

          <h2>{count}</h2>

          <button onClick={increment} disabled={count >= props.stock}>
            +
          </button>
        </div>

        <button onClick={handleAddToCart}>Add to cart</button>
      </div>
    </>
  );
}

export default Menu;
