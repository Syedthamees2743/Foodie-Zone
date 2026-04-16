import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { toggleTheme, theme } = useTheme();
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const location = useLocation();

  // Close drawer on route change
  useEffect(() => {
    setIsDrawerOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    setIsDrawerOpen(false);
  };

  const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Function to handle logo click: scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <nav className="topbar">
        <Link to="/" className="topbar-brand" onClick={scrollToTop}>
          <div className="topbar-icon">
            <i className="fa-solid fa-utensils"></i>
          </div>
          <span className="topbar-brand-text">FoodieZone</span>
        </Link>

        <div className="topbar-desktop">
          <Link to="/" className="topbar-link active" onClick={scrollToTop}>
            <i className="fa-solid fa-house"></i> Home
          </Link>
          <Link to="/foods/Beef" className="topbar-link">
            <i className="fa-solid fa-bowl-food"></i> Menu
          </Link>
          <Link to="/cart" className="topbar-link topbar-cart">
            <i className="fa-solid fa-cart-shopping"></i> Cart
            {cartCount > 0 && <span className="topbar-count">{cartCount}</span>}
          </Link>
          <div className="topbar-sep"></div>
          <div className="topbar-user-name">
            <i className="fa-solid fa-user-circle"></i>{" "}
            {user?.email?.split("@")[0]}
          </div>
          <button
            className="topbar-logout"
            onClick={handleLogout}
            title="Logout"
          >
            <i className="fa-solid fa-right-from-bracket"></i>
          </button>
          <button
            className="topbar-theme"
            onClick={toggleTheme}
            title="Toggle Theme"
          >
            <i
              className={`fa-solid ${theme === "dark" ? "fa-sun" : "fa-moon"}`}
            ></i>
          </button>
        </div>

        <div className="topbar-mobile">
          <Link to="/" className="topbar-mobile-name" onClick={scrollToTop}>
            {user?.email?.split("@")[0]}
          </Link>
          <Link to="/cart" className="topbar-link topbar-cart">
            <i className="fa-solid fa-cart-shopping"></i>
            {cartCount > 0 && <span className="topbar-count">{cartCount}</span>}
          </Link>
          <button className="topbar-hamburger" onClick={toggleDrawer}>
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </nav>

      {/* BACKDROP */}
      <div
        className={`drawer-backdrop ${isDrawerOpen ? "open" : ""}`}
        onClick={toggleDrawer}
      ></div>

      {/* DRAWER */}
      <div className={`mobile-drawer ${isDrawerOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <div className="drawer-avatar">
            <i className="fa-solid fa-user"></i>
          </div>
          <div className="drawer-user-info">
            <div className="drawer-name">{user?.email?.split("@")[0]}</div>
            <div className="drawer-email">{user?.email}</div>
          </div>

          {/* PROFESSIONAL CORNER CLOSE BUTTON */}
          <button className="drawer-close" onClick={toggleDrawer}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="drawer-links">
          <Link to="/" className="drawer-link" onClick={() => { toggleDrawer(); scrollToTop(); }}>
            <i className="fa-solid fa-house"></i> Home
          </Link>
          <Link to="/foods/Beef" className="drawer-link" onClick={toggleDrawer}>
            <i className="fa-solid fa-bowl-food"></i> Menu
          </Link>
          <Link to="/cart" className="drawer-link" onClick={toggleDrawer}>
            <i className="fa-solid fa-cart-shopping"></i> Cart
            {cartCount > 0 && <span className="drawer-badge">{cartCount}</span>}
          </Link>
          <div className="drawer-footer">
            <button className="drawer-theme-btn" onClick={toggleTheme}>
              <i
                className={`fa-solid ${theme === "dark" ? "fa-sun" : "fa-moon"}`}
              ></i>{" "}
              Switch to {theme === "dark" ? "Light" : "Dark"} Theme
            </button>
            <button className="drawer-logout" onClick={handleLogout}>
              <i className="fa-solid fa-right-from-bracket"></i> Sign Out
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;