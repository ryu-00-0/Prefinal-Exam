import { useState } from "react";
import "./MenuCard.css";

function Menu(props) {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prevCount) => prevCount + 1);
  const decrement = () => setCount((prevCount) => prevCount - 1);

  const handleAddToCart = () => {
    props.onAddToCart({
      name: props.name,
      price: props.price,
      quantity: count,
    });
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
        </div>

        <div className="buttons">
          <button onClick={decrement} disabled={count === 0}>
            -
          </button>

          <h2>{count}</h2>

          <button onClick={increment}> + </button>
        </div>

        <button onClick={handleAddToCart}>Add to cart</button>
      </div>
    </>
  );
}

export default Menu;
