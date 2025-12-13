import React from "react";
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import AboutUs from "./components/AboutUs";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";
import "./App.css";

function Navbar() {
  const location = useLocation();
  const items = useSelector((s) => s.cart.items);
  const totalQty = Object.values(items).reduce((sum, it) => sum + it.quantity, 0);

  // Landing page'de navbar istemiyorsan:
  if (location.pathname === "/") return null;

  return (
    <div className="nav">
      <div className="nav-left">
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/plants">Plants</Link>
        <Link className="nav-link" to="/cart">
          Cart <span className="cart-badge">{totalQty}</span>
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<AboutUs />} />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
      </Routes>
    </BrowserRouter>
  );
}
