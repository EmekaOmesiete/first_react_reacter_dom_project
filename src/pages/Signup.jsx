import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom';
import '../components/SignupStyle.css'

const Signup = () => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSignup = (e) => {
        navigate("/")
    };

  return (
    <div className='signup-container'>
        <h2>Register</h2>
        <input 
        type="text"
        placeholder="Enter your full name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
         />
         <input 
         type="email" 
         placeholder="Enter your email"
         value={email}
         onChange={(e)=> setEmail(e.target.value)}
         />
         <input 
         type="password" 
         placeholder="  Enter your password"
         value={password}
         onChange={(e)=> setPassword(e.target.value)}
         />
      <button onClick={handleSignup}>Signup</button>
      <div className='links'> 
        <NavLink to={"/login"} className="link">I already have an account</NavLink>
      </div>
    </div>
  );
}

export default Signup
