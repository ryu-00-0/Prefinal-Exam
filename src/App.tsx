import { useState } from "react";

import Menu from "./MenuCard";
import Cart from "./Cart";
import Category from "./Categories";
import Earphones from "./assets/earphones.png";
import NailGun from "./assets/nailgun.png";
import Microwave from "./assets/microwave.png";
import Airfryer from "./assets/airfryer.png";
import Chainsaw from "./assets/chainsaw.png";
import Tablet from "./assets/tablet.png";

import "./App.css";

import cartIcon from "./assets/cart.png";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const addToCart = (item) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (cartItem) => cartItem.name === item.name,
      );

      if (existingItem) {
        return prevItems.map((cartItem) =>
          cartItem.name === item.name
            ? {
                ...cartItem,
                quantity: cartItem.quantity + item.quantity,
              }
            : cartItem,
        );
      }

      return [...prevItems, item];
    });
  };

  const menuItems = [
    {
      id: 1,
      name: "Earphone",
      price: 26,
      category: "Gadgets",
      rating: 4.9,
      img: Earphones,
    },
    {
      id: 2,
      name: "Nail gun",
      price: 40,
      rating: 4.9,
      category: "Power Tools",
      img: NailGun,
    },

    {
      id: 3,
      name: "Microwave",
      price: 140,
      rating: 4.6,
      category: "Appliances",
      img: Microwave,
    },

    {
      id: 4,
      name: "Airfryer",
      price: 80,
      rating: 4.6,
      category: "Appliances",
      img: Airfryer,
    },
    {
      id: 5,
      name: "Chaisaw",
      price: 120,
      rating: 4.6,
      category: "Power Tools",
      img: Chainsaw,
    },

    {
      id: 6,
      name: "Tablet",
      price: 250,
      rating: 4.6,
      category: "Gadgets",
      img: Tablet,
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  return (
    <>
      <div className="cart-container">
        <Cart img={cartIcon} items={cartItems} />
        <p>{cartItems.length}</p>
      </div>
      <Category onCategoryChange={setSelectedCategory} />

      <div className="menu-container">
        {filteredProducts.map((items) => (
          <Menu
            name={items.name}
            price={items.price}
            rating={items.rating}
            onAddToCart={addToCart}
            img={items.img}
          />
        ))}{" "}
      </div>
    </>
  );
}

export default App;
