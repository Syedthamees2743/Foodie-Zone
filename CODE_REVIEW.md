# FoodieZone - Complete Code Review & Structure

## 📋 PROJECT STRUCTURE
```
foodiezone/
├── src/
│   ├── App.jsx                (Main App Component)
│   ├── App.css                (Midnight Gold Theme)
│   ├── main.jsx               (Entry Point with Providers)
│   ├── ProtectedRoute.jsx      (Route Protection)
│   ├── index.css              (Global Styles)
│   ├── assets/                (Images & Resources)
│   ├── components/            (Reusable Components)
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Banner.jsx
│   │   └── Reviews.jsx
│   ├── context/               (State Management)
│   │   ├── AuthContext.jsx    (Authentication)
│   │   ├── CartContext.jsx    (Shopping Cart)
│   │   └── ThemeContext.jsx   (Theme Switching)
│   └── pages/                 (Page Components)
│       ├── Home.jsx
│       ├── Foods.jsx
│       ├── FoodDetails.jsx
│       ├── Cart.jsx
│       ├── Login.jsx
│       └── Signup.jsx
├── package.json
├── vite.config.js
└── index.html
```

---

## ✅ SECTION 1: ENTRY POINT (main.jsx)
**Purpose**: Initialize app with all providers

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import App from "./App";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
```
✨ **Key Features**:
- All context providers wrapped in correct order
- BrowserRouter at top level for routing
- Theme provider for dark/light mode
- Auth provider for user management
- Cart provider for shopping cart state

---

## ✅ SECTION 2: MAIN APP COMPONENT (App.jsx)
**Purpose**: Core routing and layout management

```jsx
import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import { useTheme } from "./context/ThemeContext";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./ProtectedRoute";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Foods from "./pages/Foods";
import FoodDetails from "./pages/FoodDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// 🎨 Theme ripple effect component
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

// 📜 Scroll position restoration
function ScrollRestorer() {
  const location = useLocation();
  useEffect(() => {
    const saved = sessionStorage.getItem(`scroll_${location.pathname}`);
    if (saved) {
      window.scrollTo(0, parseInt(saved));
      sessionStorage.removeItem(`scroll_${location.pathname}`);
    }
  }, [location.pathname]);
  useEffect(() => {
    let t = false;
    const fn = () => {
      if (!t) {
        requestAnimationFrame(() => {
          sessionStorage.setItem(`scroll_${location.pathname}`, window.scrollY);
          t = false;
        });
        t = true;
      }
    };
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

// 🔐 Guest-only route wrapper
function GuestOnly({ children }) {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <Navigate to="/" /> : children;
}

// 🗺️ Route definitions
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

// 📱 Main App component
function App() {
  const { isLoggedIn } = useAuth();
  const location = useLocation();
  const isAuth =
    location.pathname === "/login" || location.pathname === "/signup";
  return (
    <>
      <ThemeRipple />
      {!isAuth && isLoggedIn && <Navbar />}
      <ScrollRestorer />
      <AppRoutes />
      {!isAuth && isLoggedIn && <Footer />}
    </>
  );
}

export default App;
```

✨ **Key Features**:
- **ThemeRipple**: Animated ripple effect when toggling theme
- **ScrollRestorer**: Maintains scroll position when navigating
- **GuestOnly**: Prevents logged-in users from accessing login/signup
- **AppRoutes**: All route definitions with auth protection
- **Conditional Layout**: Navbar & Footer only show on main pages

---

## ✅ SECTION 3: AUTHENTICATION CONTEXT
**File**: `src/context/AuthContext.jsx`

```jsx
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const s = localStorage.getItem("currentUser");
      return s ? JSON.parse(s) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem("currentUser", JSON.stringify(user));
    else localStorage.removeItem("currentUser");
  }, [user]);

  const login = (u) => setUser(u);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isLoggedIn: !!user, isLoading: false }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
```

✨ **Features**:
- Persistent user state (localStorage)
- login() & logout() methods
- isLoggedIn flag for route protection

---

## ✅ SECTION 4: SHOPPING CART CONTEXT
**File**: `src/context/CartContext.jsx`

```jsx
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const s = localStorage.getItem("cart");
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    setCart((p) => {
      const ex = p.find((c) => c.id === item.id);
      if (ex)
        return p.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      return [...p, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart((p) => p.filter((c) => c.id !== id));

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((p) => p.map((c) => (c.id === id ? { ...c, qty } : c)));
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((s, c) => s + c.qty, 0);
  const totalPrice = cart.reduce(
    (s, c) => s + c.qty * (Number(c.price) || 0),
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
```

✨ **Features**:
- Add/remove items from cart
- Update quantities
- Calculate totals
- Persistent cart (localStorage)

---

## ✅ SECTION 5: THEME CONTEXT
**File**: `src/context/ThemeContext.jsx`

```jsx
import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  const [ripple, setRipple] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setTheme(saved);
    else
      setTheme(
        window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light",
      );
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = (e) => {
    const next = theme === "dark" ? "light" : "dark";
    const color = next === "dark" ? "#090b10" : "#f8f6f3";
    setRipple({ x: e.clientX, y: e.clientY, color });
    setTimeout(() => {
      setTheme(next);
      setRipple(null);
    }, 620);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, ripple }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
```

✨ **Features**:
- Dark/Light theme toggle
- Respects system preference
- Ripple animation effect
- Persistent theme (localStorage)

---

## ✅ SECTION 6: THEME STYLES (App.css - Excerpt)
**Midnight Gold Theme** with variables:

```css
/* Dark Theme */
[data-theme="dark"] {
  --bg: #090b10;
  --bg-raised: #0f1219;
  --bg-card: #161b26;
  --accent: #f59e0b;
  --fg: #f1f5f9;
  --green: #22c55e;
  --red: #ef4444;
  --shadow-md: 0 8px 30px rgba(0, 0, 0, 0.5);
}

/* Light Theme */
[data-theme="light"] {
  --bg: #f8f6f3;
  --bg-card: #ffffff;
  --accent: #d97706;
  --fg: #1e293b;
}
```

---

## 🎯 ROUTING MAP

| Route | Component | Auth | Purpose |
|-------|-----------|------|---------|
| `/login` | Login | ❌ Guest Only | User login |
| `/signup` | Signup | ❌ Guest Only | New account |
| `/` | Home | ✅ Required | Homepage |
| `/foods/:category` | Foods | ✅ Required | Food listing |
| `/food/:id` | FoodDetails | ✅ Required | Food details |
| `/cart` | Cart | ✅ Required | Shopping cart |

---

## 🔐 SECURITY FEATURES

✅ Protected routes require authentication  
✅ GuestOnly wrapper prevents auth bypass  
✅ ProtectedRoute component for advanced protection  
✅ Automatic redirect to login if unauthorized  

---

## 💾 LOCAL STORAGE

- **currentUser**: User session data
- **cart**: Shopping cart items
- **theme**: User's theme preference

---

## 📊 STATE MANAGEMENT FLOW

```
main.jsx (Providers Setup)
    ↓
BrowserRouter → ThemeProvider → AuthProvider → CartProvider
    ↓
App.jsx (Routes & Layout)
    ↓
Components (using useAuth, useTheme, useCart hooks)
```

---

## ✨ COMPONENT HIERARCHY

```
App
├── ThemeRipple
├── Navbar (logged-in only)
├── ScrollRestorer
├── Routes
│   ├── Login (guest only)
│   ├── Signup (guest only)
│   ├── Home (protected)
│   ├── Foods (protected)
│   ├── FoodDetails (protected)
│   └── Cart (protected)
└── Footer (logged-in only)
```

---

## 🚀 CURRENT STATUS
✅ **All providers correctly configured**
✅ **Routes properly protected**
✅ **Theme system functional**
✅ **Cart state management active**
✅ **Auth system operational**

---

Generated: April 15, 2026
