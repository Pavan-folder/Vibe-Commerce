import React, { useState } from "react";
import axios from "axios";

const Checkout = ({ cart, onCheckout }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [showReceipt, setShowReceipt] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/checkout", {
        cartItems: cart.items,
      });
      setReceipt(response.data);
      setShowReceipt(true);
      onCheckout();
    } catch (error) {
      console.error("Checkout error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout">
      <h2>
        <i className="fas fa-credit-card"></i> Checkout
      </h2>
      {showReceipt ? (
        <div className="receipt">
          <h3>
            <i className="fas fa-check-circle"></i> Order Confirmed!
          </h3>
          <p>
            <strong>Total:</strong> ${receipt.total}
          </p>
          <p>
            <strong>Order ID:</strong> {receipt._id}
          </p>
          <p>
            <strong>Timestamp:</strong>{" "}
            {new Date(receipt.timestamp).toLocaleString()}
          </p>
          <button onClick={() => setShowReceipt(false)}>
            <i className="fas fa-times"></i> Close
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="checkout-summary">
            <h3>Order Summary</h3>
            {cart.items.map((item) => (
              <div key={item.id} className="summary-item">
                <span>
                  {item.name} x {item.qty}
                </span>
                <span>${item.total}</span>
              </div>
            ))}
            <div className="summary-total">
              <strong>Total: ${cart.total}</strong>
            </div>
          </div>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i> Processing...
              </>
            ) : (
              <>
                <i className="fas fa-check"></i> Complete Purchase
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};

export default Checkout;
