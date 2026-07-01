import { useState } from "react";
import "./MenuCard.css";

function Cart(props) {
  const [showSummary, setShowSummary] = useState(false);

  const toggleSummary = () => {
    setShowSummary((prev) => !prev);
  };

  const items = props.items || [];

  const grandTotal = items.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  return (
    <>
      <div className="img-container" onClick={toggleSummary}>
        <img src={props.img} alt="cart" />
      </div>

      {showSummary && (
        <div className="modal-overlay" onClick={toggleSummary}>
          <div className="cart-summary" onClick={(e) => e.stopPropagation()}>
            <button className="cart-close" onClick={toggleSummary}>
              ×
            </button>

            <h2 className="summary-title">Order Summary</h2>

            {items.length === 0 ? (
              <p className="empty-cart">Your cart is empty.</p>
            ) : (
              <>
                <div className="summary-header">
                  <span>Product</span>
                  <span>Qty</span>
                  <span>Price</span>
                  <span>Total</span>
                </div>

                {items.map((item) => (
                  <div className="summary-row" key={item.name}>
                    <span>{item.name}</span>
                    <span>{item.quantity}</span>
                    <span>${item.price}</span>
                    <span>${item.price * item.quantity}</span>
                  </div>
                ))}

                <div className="grand-total">
                  Grand Total: <span>${grandTotal}</span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Cart;
