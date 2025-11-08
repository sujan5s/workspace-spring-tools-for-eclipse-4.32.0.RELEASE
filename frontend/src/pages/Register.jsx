import React from "react";

export default function Register() {
  return (
    <form>
      <h2>Sign Up</h2>
      <input type="text" placeholder="Full Name" required />
      <input type="email" placeholder="Email" required />
      <input type="password" placeholder="Password" required />
      <button className="btn">Register</button>
    </form>
  );
}