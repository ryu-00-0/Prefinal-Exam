import { useState } from "react";
import "./ProductModal.css";

function ProductModal({ show, onClose, onAddProduct }) {
  const [product, setProduct] = useState({
    img: "",
    name: "",
    category: "",
    description: "",
    rating: "",
    price: "",
    stock: "",
  });

  if (!show) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !product.img ||
      !product.name ||
      !product.category ||
      !product.description ||
      !product.rating ||
      !product.price ||
      !product.stock
    ) {
      alert("Please fill in all fields.");
      return;
    }

    onAddProduct({
      ...product,
      rating: Number(product.rating),
      price: Number(product.price),
      stock: Number(product.stock),
      id: Date.now(),
    });

    setProduct({
      img: "",
      name: "",
      category: "",
      description: "",
      rating: "",
      price: "",
      stock: "",
    });

    // onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Add Product</h2>

        <form onSubmit={handleSubmit}>
          {/* Image */}
          <input
            type="text"
            name="img"
            placeholder="Feature Image URL"
            value={product.img}
            onChange={handleChange}
          />

          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={product.name}
            onChange={handleChange}
          />

          {/* Category (DROPDOWN FIX) */}
          <select
            name="category"
            value={product.category}
            onChange={handleChange}
          >
            <option value="">Select Category</option>
            <option value="Gadgets">Gadgets</option>
            <option value="Power Tools">Power Tools</option>
            <option value="Appliances">Appliances</option>
          </select>

          {/* Description */}
          <textarea
            name="description"
            placeholder="Description"
            value={product.description}
            onChange={handleChange}
          />

          {/* Rating */}
          <input
            type="number"
            name="rating"
            placeholder="Rating (0-5)"
            min="0"
            max="5"
            step="0.1"
            value={product.rating}
            onChange={handleChange}
          />

          {/* Price */}
          <input
            type="number"
            name="price"
            placeholder="Price"
            min="0"
            value={product.price}
            onChange={handleChange}
          />

          {/* Stock / Quantity */}
          <input
            type="number"
            name="stock"
            placeholder="Quantity"
            min="0"
            value={product.stock}
            onChange={handleChange}
          />

          <button type="submit">Add Product</button>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProductModal;
