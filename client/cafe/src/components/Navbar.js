import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';


const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="logo">
                <Link to="/">Bizcafe</Link>
            </div>
            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/menu">Menu</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/login" className="login-btn">Login</Link></li>
                <li><Link to="/signup" className="signup-btn">Sign Up</Link></li>
            </ul>
        </nav>
    );
};

export default Navbar;
