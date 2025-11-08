import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header>
      <h1>🌿 FloraConnect</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/plants">Plants</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">Orders</Link>
      </nav>
      <div>
        <Link to="/login" className="btn" style={{ background: "transparent", color: "var(--green)", border: "1px solid var(--green)" }}>Login</Link>
        <Link to="/register" className="btn">Sign Up</Link>
      </div>
    </header>
  );
}