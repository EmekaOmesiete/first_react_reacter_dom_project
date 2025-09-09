import React, { useState } from "react";
import "../components/LoginStyle.css";
import { NavLink, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    navigate("/");
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <input className="input-Container"
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input className="input-Container"
        type="tel"
        placeholder="Enter your phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
      <div className="links">
        <NavLink to="/forget-password" className="link">Forgot Password?</NavLink>
        <NavLink to="/signup" className="link">I don't have an account</NavLink>
        <NavLink to="/" className="link">Back to Home</NavLink>
      </div>
    </div>
  );
};

export default Login;
