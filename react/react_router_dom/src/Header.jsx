import React from 'react'
import "./Header.css"
import { Link, NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <div className="header">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact Us</NavLink>
        <NavLink to="/Login">Login</NavLink>
        <NavLink to="/Form">Sign up</NavLink>
    </div>
    // https://meet.google.com/srh-dqng-owm 
  )
}

export default Header
