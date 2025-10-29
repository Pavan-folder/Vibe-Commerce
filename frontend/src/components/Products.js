import React, { useEffect, useState } from "react";
import axios from "axios";

const Products = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="products">
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin"></i> Loading products...
        </div>
      </div>
    );
  }

  return (
    <div className="products">
      <h2>
        <i className="fas fa-boxes"></i> Our Products
      </h2>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <i className="fas fa-search"></i>
      </div>
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => addToCart(product)}>
              <i className="fas fa-cart-plus"></i> Add to Cart
            </button>
          </div>
        ))}
      </div>
      {filteredProducts.length === 0 && searchTerm && (
        <p className="no-results">No products found matching "{searchTerm}"</p>
      )}
    </div>
  );
};

export default Products;
