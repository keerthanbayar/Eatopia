import { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import "../styles/Payment.css";

export default function Payment() {
  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { clearCart, orderType } = useContext(CartContext);
  const checkout = location.state;

  const handlePayment = async () => {
    if (!customerName.trim()) {
      alert("Please enter your name!");
      return;
    }

    if (phoneNumber.replace(/\D/g, "").length !== 10) {
      alert("Please enter a valid 10-digit phone number!");
      return;
    }

    if (!paymentMethod) {
      alert("Please select a payment method!");
      return;
    }

    if (!checkout?.items?.length || !checkout.totalAmount) {
      alert("No items selected for checkout.");
      navigate("/cart");
      return;
    }

    setSubmitting(true);
    try {
      const dishes = checkout.items.map((item) => ({
        dishId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      }));

      const response = await axios.post("http://localhost:5000/api/orders/place", {
        dishes,
        totalAmount: checkout.totalAmount,
        paymentMethod,
        orderType,
        customerName: customerName.trim(),
        phoneNumber: phoneNumber.replace(/\D/g, ""),
      });

      clearCart();
      setConfirmedOrder(response.data);
    } catch (error) {
      alert(error.response?.data?.error || error.response?.data?.message || "Failed to place order");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="payment-page">
        <div className="confirmation-card">
          <div className="confirmation-icon">✓</div>
          <h2>Order Confirmed!</h2>
          <p>Thank you, <strong>{confirmedOrder.customerName}</strong>.</p>
          <div className="confirmation-details">
            <p><span>Order ID</span><strong>#{String(confirmedOrder._id).slice(-8).toUpperCase()}</strong></p>
            <p><span>Amount</span><strong>₹{confirmedOrder.totalAmount}</strong></p>
            <p><span>Payment</span><strong>{confirmedOrder.paymentMethod}</strong></p>
          </div>
          <button className="pay-btn" onClick={() => navigate("/home")}>Back to Menu</button>
        </div>
      </div>
    );
  }

  return (
    <main className="payment-page">
      <div className="checkout-shell">
        <section className="checkout-form">
          <header className="checkout-header">
            <span>Almost finished</span>
            <h2>Checkout</h2>
            <p>Enter your details and choose how you want to pay.</p>
          </header>

          <div className="checkout-section">
            <h3>Customer details</h3>
            <div className="checkout-fields">
              <label>
                <span>Name</span>
                <input type="text" placeholder="Enter your name" value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)} />
              </label>
              <label>
                <span>Phone number</span>
                <input type="tel" placeholder="10-digit phone number" value={phoneNumber}
                  onChange={(event) => setPhoneNumber(event.target.value)} maxLength="15" />
              </label>
            </div>
          </div>

          <div className="checkout-section">
            <h3>Payment method</h3>
            <div className="payment-methods">
              <label className={paymentMethod === "Cash on Delivery" ? "active" : ""}>
                <input type="radio" name="payment" value="Cash on Delivery"
                  checked={paymentMethod === "Cash on Delivery"}
                  onChange={(event) => setPaymentMethod(event.target.value)} />
                <div><strong>Pay at Counter</strong><span>Pay after placing your order</span></div>
              </label>
              <label className={paymentMethod === "Online Payment" ? "active" : ""}>
                <input type="radio" name="payment" value="Online Payment"
                  checked={paymentMethod === "Online Payment"}
                  onChange={(event) => setPaymentMethod(event.target.value)} />
                <div><strong>Online Payment</strong><span>UPI or card payment</span></div>
              </label>
            </div>
          </div>
        </section>

        <aside className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="checkout-items">
            {checkout?.items?.map((item) => (
              <div className="checkout-item" key={item.id}>
                <span>{item.quantity} × {item.name}</span>
                <strong>₹{item.price * item.quantity}</strong>
              </div>
            ))}
          </div>
          <div className="checkout-total"><span>Order type</span><strong>{orderType}</strong></div>
          <div className="checkout-total checkout-grand-total">
            <span>Total</span><strong>₹{checkout?.totalAmount || 0}</strong>
          </div>
          <button className="pay-btn" onClick={handlePayment} disabled={submitting}>
            {submitting ? "Placing Order..." : "Confirm Order"}
          </button>
        </aside>
      </div>
    </main>
  );
}
