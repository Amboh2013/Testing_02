import React from 'react';
import './Header.css';
import { FaUserCircle, FaShoppingCart, FaSearch } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="header">
      <div className="header__logo">E-Shop</div>
      <nav className="header__nav">
        <a href="#home">Home</a>
        <a href="#shop">Shop</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header__search">
        <input type="text" placeholder="Search products..." />
        <button><FaSearch /></button>
      </div>
      <div className="header__user-cart">
        <FaUserCircle className="icon user-icon" title="User Account" />
        <FaShoppingCart className="icon cart-icon" title="Shopping Cart" />
      </div>
    </header>
  );
};

export default Header;
