import React from 'react';
import { useAppContext } from '../context/AppContext';

const Layout = ({ children }) => {
  const { userPreferences } = useAppContext();
  
  const themeStyles = {
    light: {
      backgroundColor: '#f5f5f5',
      color: '#333',
      minHeight: 'calc(100vh - 70px)'
    },
    dark: {
      backgroundColor: '#1e1e2e',
      color: '#e0e0e0',
      minHeight: 'calc(100vh - 70px)'
    }
  };

  return (
    <div style={themeStyles[userPreferences.theme]}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        {children}
      </div>
    </div>
  );
};

export default Layout;