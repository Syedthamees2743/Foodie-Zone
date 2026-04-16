import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import ProtectedRoute from "./ProtectedRoute";
import OfferBar from "./components/OfferBar"; // <--- NEW IMPORT
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Foods from "./pages/Foods";
import FoodDetails from "./pages/FoodDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function ThemeRipple() {
  const { ripple } = useTheme();
  if (!ripple) return null;
  return (
    <div
      className="theme-ripple"
      style={{
        "--rx": ripple.x + "px",
        "--ry": ripple.y + "px",
        "--rc": ripple.color,
      }}
    />
  );
}

function ScrollRestorer() {
  const location = useLocation();
  useEffect(() => {
    const saved = sessionStorage.getItem(`scroll_${location.pathname}`);
    if (saved) {
      window.scrollTo(0, Number.parseInt(saved));
      sessionStorage.removeItem(`scroll_${location.pathname}`);
    }
  }, [location.pathname]);
  useEffect(() => {
    const fn = () =>
      sessionStorage.setItem(`scroll_${location.pathname}`, window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, [location.pathname]);
  useEffect(() => {
    const fn = () =>
      sessionStorage.setItem(`scroll_${location.pathname}`, window.scrollY);
    window.addEventListener("beforeunload", fn);
    return () => window.removeEventListener("beforeunload", fn);
  }, [location.pathname]);
  return null;
}

// eslint-disable-next-line react/prop-types
function GuestOnly({ children }) {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <Navigate to="/" /> : children;
}

function AppRoutes() {
  const { isLoggedIn } = useAuth();
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <GuestOnly>
            <Login />
          </GuestOnly>
        }
      />
      <Route
        path="/signup"
        element={
          <GuestOnly>
            <Signup />
          </GuestOnly>
        }
      />
      <Route
        path="/"
        element={isLoggedIn ? <Home /> : <Navigate to="/login" />}
      />
      <Route
        path="/foods/:category"
        element={isLoggedIn ? <Foods /> : <Navigate to="/login" />}
      />
      <Route
        path="/food/:id"
        element={isLoggedIn ? <FoodDetails /> : <Navigate to="/login" />}
      />
      <Route
        path="/cart"
        element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function AppContent() {
  const { isLoggedIn } = useAuth();
  const location = useLocation();
  const isAuth =
    location.pathname === "/login" || location.pathname === "/signup";
  return (
    <>
      {!isAuth && isLoggedIn && <Navbar />}
      {/* NEW OFFER BAR ADDED HERE */}
      {!isAuth && isLoggedIn && <OfferBar />}
      <ScrollRestorer />
      <AppRoutes />
      {!isAuth && isLoggedIn && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ThemeRipple />
        <AuthProvider>
          <CartProvider>
            <AppContent />
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;