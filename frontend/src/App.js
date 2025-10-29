import React, { useState, useEffect } from "react";
import axios from "axios";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Toast, { showToast } from "./components/Toast";
import "./App.css";

function App() {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [view, setView] = useState("products"); // 'products', 'cart', 'checkout'

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/cart");
      setCart(response.data);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  const addToCart = async (product) => {
    try {
      await axios.post("http://localhost:5000/api/cart", {
        productId: product.id,
        qty: 1,
      });
      fetchCart();
      showToast(`${product.name} added to cart!`);
    } catch (error) {
      console.error("Error adding to cart:", error);
      showToast("Failed to add to cart.", "error");
    }
  };

  const removeFromCart = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${id}`);
      fetchCart();
      showToast("Item removed from cart.");
    } catch (error) {
      console.error("Error removing from cart:", error);
      showToast("Failed to remove item.", "error");
    }
  };

  const updateQty = async (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    try {
      await axios.post("http://localhost:5000/api/cart", {
        productId: id,
        qty: qty - (cart.items.find((item) => item.id === id)?.qty || 0),
      });
      fetchCart();
    } catch (error) {
      console.error("Error updating qty:", error);
    }
  };

  const handleCheckout = () => {
    setCart({ items: [], total: 0 });
    setView("products");
    showToast("Checkout successful!");
  };

  return (
    <div className="App">
      <header>
        <h1>
          <i className="fas fa-shopping-bag"></i> Vibe Commerce
        </h1>
        <nav>
          <button onClick={() => setView("products")}>
            <i className="fas fa-home"></i> Products
          </button>
          <button onClick={() => setView("cart")}>
            <i className="fas fa-shopping-cart"></i> Cart ({cart.items.length})
          </button>
          {cart.items.length > 0 && (
            <button onClick={() => setView("checkout")}>
              <i className="fas fa-credit-card"></i> Checkout
            </button>
          )}
        </nav>
      </header>
      <main>
        {view === "products" && <Products addToCart={addToCart} />}
        {view === "cart" && (
          <Cart
            cart={cart}
            removeFromCart={removeFromCart}
            updateQty={updateQty}
          />
        )}
        {view === "checkout" && (
          <Checkout cart={cart} onCheckout={handleCheckout} />
        )}
      </main>
      <Toast />
    </div>
  );
}

export default App;
