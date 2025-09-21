import React from 'react';

function Header() {
  return (
    <header className="header container">
      <a href="/" className="logo">Panto</a>
      <nav className="nav">
        <a href="/">Furniture <i className="fas fa-chevron-down"></i></a>
        <a href="/">Shop</a>
        <a href="/">About Us</a>
        <a href="/">Contact</a>
      </nav>
      <div className="header-icons">
        <img src="/media/bag.svg" alt="cart" />
      </div>
    </header>
  );
}

export default Header;