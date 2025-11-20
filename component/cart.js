import "../styles/cart.css";

export default function Cart({ open, setOpen, cart }) {
  return (
    <div className={`cart-panel ${open ? "show" : ""}`}>
      <button className="close-btn" onClick={() => setOpen(false)}>✖</button>
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>No items added.</p>}

      <div className="cart-items">
        {cart.map((item, idx) => (
          <div key={idx} className="cart-item">
            <img src={item.image} />
            <div>
              <h4>{item.name}</h4>
              <p>₹ {item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
