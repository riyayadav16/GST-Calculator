import React from 'react';
import { Calculator, Moon, Sun } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ theme, toggleTheme }) => {
  return (
    <nav className="navbar glass-card">
      <div className="container navbar-container">
        <div className="logo-section">
          <Calculator className="logo-icon" size={28} />
          <span className="logo-text text-gradient">GSTCalc</span>
        </div>
        
        <div className="nav-actions">
          <button 
            className="theme-toggle" 
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
