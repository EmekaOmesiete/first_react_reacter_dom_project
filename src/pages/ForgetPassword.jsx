import React from 'react'
import { NavLink } from 'react-router-dom'
import '../components/ForgotPassStyle.css'

const ForgetPassword = () => {
  return (
    <div className='forget-password-container'>
      <h2>Forgot Password</h2>
      <input 
      type="email"
       placeholder="Enter your email" 
       />
      <button>Reset Password</button>
      <div className='links'>
        <NavLink to="/login" className="link">Back to Login</NavLink>
      </div>
    </div>
  );
}

export default ForgetPassword
