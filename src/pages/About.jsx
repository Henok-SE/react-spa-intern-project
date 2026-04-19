import React from 'react';
import { useAppContext } from '../context/AppContext';

const About = () => {
  const { globalCount, userPreferences } = useAppContext();

  return (
    <div>
      <h1>📖 About This App</h1>
      <div style={{
        backgroundColor: userPreferences.theme === 'light' ? '#fff' : '#2d2d3d',
        padding: '1.5rem',
        borderRadius: '10px',
        marginTop: '2rem'
      }}>
        <p>This is a Single Page Application (SPA) built with React.</p>
        <p>The counter value from Home is: <strong>{globalCount}</strong></p>
        <p>Current Theme: <strong>{userPreferences.theme}</strong></p>
      </div>
    </div>
  );
};

export default About;