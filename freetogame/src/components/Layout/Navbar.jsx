import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Gamepad2, Compass, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="container nav-content">
        <Link to="/" className="nav-brand" onClick={closeMenu}>
          <Gamepad2 size={28} className="brand-icon" />
          <span className="brand-text">FREE<span className="text-gradient">TOGAME</span></span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="nav-links desktop-only">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
             HOME
          </NavLink>
          <NavLink to="/games" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
             <Compass size={18} />
             EXPLORE
          </NavLink>
        </div>

        {/* Mobile menu toggle */}
        <button className="mobile-toggle mobile-only" onClick={toggleMenu} aria-label="Toggle menu">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''} glass-panel`}>
        <NavLink to="/" className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
           HOME
        </NavLink>
        <NavLink to="/games" className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
           <Compass size={18} />
           EXPLORE
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
