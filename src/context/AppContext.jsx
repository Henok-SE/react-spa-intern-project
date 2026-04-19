import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [globalCount, setGlobalCount] = useState(0);
  const [userPreferences, setUserPreferences] = useState({
    theme: 'light',
    notifications: true
  });

  const incrementCount = () => {
    setGlobalCount(prev => prev + 1);
  };

  const toggleTheme = () => {
    setUserPreferences(prev => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light'
    }));
  };

  const value = {
    globalCount,
    incrementCount,
    userPreferences,
    toggleTheme
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};