import { useState } from "react";

function Category({ onCategoryChange }) {
  const [option, setOption] = useState("All");

  const handleChange = (e) => {
    const selectedCategory = e.target.value;
    setOption(selectedCategory);
    onCategoryChange(selectedCategory);
  };

  return (
    <>
      <div className="dropdown-list">
        <select value={option} onChange={handleChange}>
          <option value="All">All Categories</option>
          <option value="Gadgets">Gadgets</option>
          <option value="Power Tools">Power Tools</option>
          <option value="Appliances">Appliances</option>
        </select>
      </div>
    </>
  );
}

export default Category;
