"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import "@/styles/cart.css";

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);
  const [openCart, setOpenCart] = useState(false);

  useEffect(() => {
           axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/products`)

      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const addToCart = (item: Product) => {
    setCart([...cart, item]);
    setOpenCart(true);
  };

  // REMOVE FROM CART
  const removeFromCart = (id: string) => {
    const updated = cart.filter((item) => item._id !== id);
    setCart(updated);
  };

  return (
    <div className="shop-container">
      <h1 className="shop-title">Clothes Shop</h1>

      {/* CART BUTTON */}
      <button className="cart-button" onClick={() => setOpenCart(true)}>
        🛒 Cart ({cart.length})
      </button>

      {/* PRODUCT GRID */}
      <div className="product-grid">
        {products.map((p) => (
          <div key={p._id} className="product-card">
            <img src={p.image} className="product-img" />
            <h3>{p.name}</h3>
            <p>₹ {p.price}</p>

            <button className="add-btn" onClick={() => addToCart(p)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* CART SIDEBAR */}
      <div className={`cart-sidebar ${openCart ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setOpenCart(false)}>
          ✖
        </button>

        <h2>Your Cart</h2>

        {cart.length === 0 && <p>No items added.</p>}

        {cart.map((item, idx) => (
          <div key={idx} className="cart-item">
            <img src={item.image} className="cart-item-img" />

            <div style={{ flex: 1 }}>
              <h4>{item.name}</h4>
              <p>₹ {item.price}</p>
            </div>

            {/* REMOVE BUTTON */}
            <button
              className="remove-btn"
              onClick={() => removeFromCart(item._id)}
            >
              ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
