function OfferBar() {
  return (
    <div className="top-offer-bar">
      <div className="offer-content">
        <div className="offer-scroll">
          {/* Original items */}
          <span className="offer-item">
            <i className="fa-solid fa-truck-fast"></i> FREE Delivery on orders over $29
          </span>
          <span className="offer-item">
            <i className="fa-solid fa-percent"></i> Get 60% OFF on your first order (Code: WELCOME)
          </span>
          <span className="offer-item">
            <i className="fa-solid fa-bolt"></i> Flash Sale: Buy 1 Get 1 Free on Desserts
          </span>
          <span className="offer-item">
            <i className="fa-solid fa-gift"></i> Earn 100 Points on every signup
          </span>

          {/* Duplicate for smooth infinite loop */}
          <span className="offer-item">
            <i className="fa-solid fa-truck-fast"></i> FREE Delivery on orders over $29
          </span>
          <span className="offer-item">
            <i className="fa-solid fa-percent"></i> Get 60% OFF on your first order (Code: WELCOME)
          </span>
          <span className="offer-item">
            <i className="fa-solid fa-bolt"></i> Flash Sale: Buy 1 Get 1 Free on Desserts
          </span>
          <span className="offer-item">
            <i className="fa-solid fa-gift"></i> Earn 100 Points on every signup
          </span>
        </div>
      </div>
    </div>
  );
}

export default OfferBar;