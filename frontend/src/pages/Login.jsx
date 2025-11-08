import React from "react";

export default function Login() {
  return (
    <form>
      <h2>Login</h2>
      <input type="email" placeholder="Email" required />
      <input type="password" placeholder="Password" required />
      <button className="btn">Login</button>
    </form>
  );
}