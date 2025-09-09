import React from 'react'
import '../components/HomeStyle.css'
import { NavLink } from 'react-router-dom'

const Home = () => {
  return (
    <div className='home-container'>
        <h1>Emekus Home Page</h1>
        <p>Welcome to the Emekus application! We are glad to have you here.</p>
        <p>Feel free to explore the application. We got you covered🙂.</p>
        
    <div className='links'>  
      <NavLink to="/login" className='link'>Login</NavLink>
      <br />
      <NavLink to="/signup" className='link'>Signup</NavLink>
      </div>
    </div>
  )
}

export default Home
