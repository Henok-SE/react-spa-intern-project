import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const location = useLocation();
  const { globalCount, userPreferences, toggleTheme } = useAppContext();

  return (
    <nav style={{
      backgroundColor: userPreferences.theme === 'light' ? '#2c3e50' : '#1a1a2e',
      padding: '1rem 2rem',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <Link to="/" style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold', textDecoration: 'none' }}>
          🚀 MySPA
        </Link>
        
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link to="/" style={{ color: location.pathname === '/' ? '#f39c12' : 'white', textDecoration: 'none' }}>Home</Link>
          <Link to="/about" style={{ color: location.pathname === '/about' ? '#f39c12' : 'white', textDecoration: 'none' }}>About</Link>
          <Link to="/contact" style={{ color: location.pathname === '/contact' ? '#f39c12' : 'white', textDecoration: 'none' }}>Contact</Link>
          
          <div style={{ backgroundColor: '#f39c12', padding: '0.3rem 0.8rem', borderRadius: '20px', color: '#2c3e50', fontWeight: 'bold' }}>
            Count: {globalCount}
          </div>
          
          <button onClick={toggleTheme} style={{ backgroundColor: 'transparent', border: '1px solid white', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '20px', cursor: 'pointer' }}>
            {userPreferences.theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;