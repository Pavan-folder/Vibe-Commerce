import React from "react";

const Cart = ({ cart, removeFromCart, updateQty }) => {
  return (
    <div className="cart">
      <h2>
        <i className="fas fa-shopping-cart"></i> Your Cart
      </h2>
      {cart.items.length === 0 ? (
        <div className="empty-cart">
          <i className="fas fa-shopping-cart fa-3x"></i>
          <p>Your cart is empty</p>
          <p>Add some products to get started!</p>
        </div>
      ) : (
        <div>
          {cart.items.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="item-info">
                <h3>{item.name}</h3>
                <p>${item.price} each</p>
                <p className="item-total">${item.total}</p>
              </div>
              <div className="qty-controls">
                <button onClick={() => updateQty(item.id, item.qty - 1)}>
                  <i className="fas fa-minus"></i>
                </button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)}>
                  <i className="fas fa-plus"></i>
                </button>
              </div>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                <i className="fas fa-trash"></i> Remove
              </button>
            </div>
          ))}
          <div className="cart-total">
            <h3>
              Total: <span>${cart.total}</span>
            </h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
