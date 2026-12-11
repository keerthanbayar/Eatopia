import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { FaTrash } from "react-icons/fa";
import "../styles/Cart.css";

export default function Cart() {
  const { cartItems, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [selectedItems, setSelectedItems] = useState([]);

  const toggleSelect = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const totalPrice = cartItems
    .filter((item) => selectedItems.includes(item.id))
    .reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      alert("Select at least one item to checkout!");
      return;
    }

    const checkoutItems = cartItems.filter((item) =>
      selectedItems.includes(item.id)
    );

    navigate("/payment", {
      state: {
        items: checkoutItems,
        totalAmount: checkoutItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),
      },
    });
  };

  return (
    <main className="cart-page">
      <header className="cart-header">
        <div>
          <span className="cart-eyebrow">Review your order</span>
          <h2>Your Cart</h2>
        </div>
        {cartItems.length > 0 && (
          <span className="cart-count-badge">
            {cartItems.length} item{cartItems.length !== 1 ? "s" : ""}
          </span>
        )}
      </header>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>
            <strong>Your cart is empty</strong>
          </p>
          <span>Explore the menu and add something delicious.</span>
          <button onClick={() => navigate("/home")}>Browse menu</button>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Cart items">
            {cartItems.map((item) => (
              <article
                className={`cart-item ${
                  selectedItems.includes(item.id) ? "selected" : ""
                }`}
                key={item.id}
              >
                <label className="cart-select">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.id)}
                    onChange={() => toggleSelect(item.id)}
                    aria-label={`Select ${item.name}`}
                  />
                </label>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-image"
                />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>Quantity: {item.quantity}</p>
                </div>
                <div className="cart-item-price">
                  <strong>₹{item.price * item.quantity}</strong>
                  <span>₹{item.price} each</span>
                </div>
                <button
                  className="remove-icon"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  <FaTrash />
                </button>
              </article>
            ))}
          </section>

          <aside className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Selected items</span>
              <strong>{selectedItems.length}</strong>
            </div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <strong>₹{totalPrice}</strong>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>
              Continue to Payment
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}
