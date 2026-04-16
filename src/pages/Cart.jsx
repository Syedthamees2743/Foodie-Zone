import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, totalPrice, totalItems } =
    useCart();

  if (cart.length === 0)
    return (
      <section className="page-cart">
        <div className="cart-empty">
          <div className="cart-empty-icon">
            <i className="fa-solid fa-bag-shopping"></i>
          </div>
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/" className="btn-accent">
            <i className="fa-solid fa-compass"></i> Browse Menu
          </Link>
        </div>
      </section>
    );

  return (
    <section className="page-cart">
      <div className="cart-header">
        <div>
          <h1
            style={{
              fontFamily: '"Playfair Display",serif',
              fontSize: "1.6rem",
              fontWeight: 700,
              letterSpacing: "-.5px",
            }}
          >
            Your Cart
          </h1>
          <p
            style={{
              color: "var(--fg-muted)",
              fontSize: ".84rem",
              marginTop: 4,
            }}
          >
            {totalItems} item{totalItems > 1 ? "s" : ""}
          </p>
        </div>
        <button className="btn-ghost-danger" onClick={clearCart}>
          <i className="fa-solid fa-trash-can"></i> Clear
        </button>
      </div>
      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-img">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="cart-item-body">
              <h3>{item.name}</h3>
              <span>{item.category}</span>
            </div>
            <div className="cart-item-qty">
              <button
                className="qty-btn"
                onClick={() => updateQty(item.id, item.qty - 1)}
              >
                <i className="fa-solid fa-minus"></i>
              </button>
              <span className="qty-num">{item.qty}</span>
              <button
                className="qty-btn"
                onClick={() => updateQty(item.id, item.qty + 1)}
              >
                <i className="fa-solid fa-plus"></i>
              </button>
            </div>
            <button
              className="cart-item-del"
              onClick={() => removeFromCart(item.id)}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <div className="cart-row">
          <span>Item total</span>
          <strong>${totalPrice.toFixed(2)}</strong>
        </div>
        <div className="cart-row">
          <span>Delivery fee</span>
          <strong style={{ color: "var(--green)", fontWeight: 600 }}>
            FREE
          </strong>
        </div>
        <div className="cart-divider"></div>
        <div className="cart-row cart-row-total">
          <span>To pay</span>
          <strong>${totalPrice.toFixed(2)}</strong>
        </div>
      </div>
      <div className="cart-actions">
        <Link to="/" className="btn-ghost">
          <i className="fa-solid fa-arrow-left"></i> Back
        </Link>
        <button
          className="btn-accent"
          onClick={() => {
            alert("Order placed!");
            clearCart();
          }}
        >
          <i className="fa-solid fa-bolt"></i> Place Order — $           {totalPrice.toFixed(2)}
        </button>
      </div>
    </section>
  );
}

export default Cart;