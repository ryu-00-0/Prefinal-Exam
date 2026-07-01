import { useState } from "react";
import ProductModal from "./ProductModal";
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

  const [menuItems, setMenuItems] = useState([
    {
      id: 1,
      name: "Earphone",
      price: 26,
      category: "Gadgets",
      rating: 4.9,
      stock: 10,
      img: Earphones,
      description: "High-quality earphones with excellent sound clarity.",
    },
    {
      id: 2,
      name: "Nail gun",
      price: 40,
      rating: 4.9,
      stock: 10,
      category: "Power Tools",
      img: NailGun,
      description: "A powerful nail gun for efficient construction work.",
    },
    {
      id: 3,
      name: "Microwave",
      price: 140,
      rating: 4.6,
      stock: 10,
      category: "Appliances",
      img: Microwave,
      description: "A compact microwave for quick and easy cooking.",
    },
    {
      id: 4,
      name: "Airfryer",
      price: 80,
      rating: 4.6,
      stock: 10,
      category: "Appliances",
      img: Airfryer,
      description: "A versatile air fryer for healthier cooking options.",
    },
    {
      id: 5,
      name: "Chainsaw",
      price: 120,
      rating: 4.6,
      stock: 10,
      category: "Power Tools",
      img: Chainsaw,
      description: "A powerful chainsaw for cutting through wood with ease.",
    },
    {
      id: 6,
      name: "Tablet",
      price: 250,
      rating: 4.6,
      stock: 10,
      category: "Gadgets",
      img: Tablet,
      description: "A sleek tablet for browsing, gaming, and productivity.",
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAddProduct, setShowAddProduct] = useState(false);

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

  const addProduct = (newProduct) => {
    setMenuItems((prevItems) => [
      ...prevItems,
      {
        ...newProduct,
        id: Date.now(),
      },
    ]);
  };

  const decreaseStock = (id, quantity) => {
    setMenuItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === id) {
          const newStock = item.stock - quantity;

          return {
            ...item,
            stock: Math.max(newStock, 0),
          };
        }
        return item;
      }),
    );
  };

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

      <button onClick={() => setShowAddProduct(true)}>Add Product</button>

      <ProductModal
        show={showAddProduct}
        onClose={() => setShowAddProduct(false)}
        onAddProduct={addProduct}
      />

      <Category onCategoryChange={setSelectedCategory} />

      <div className="menu-container">
        {filteredProducts.map((items) => (
          <Menu
            key={items.id}
            {...items}
            onAddToCart={addToCart}
            onDecreaseStock={decreaseStock}
          />
        ))}
      </div>
    </>
  );
}

export default App;
