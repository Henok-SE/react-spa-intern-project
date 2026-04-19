import React from 'react';
import { useAppContext } from '../context/AppContext';

const Home = () => {
  const { globalCount, incrementCount, userPreferences } = useAppContext();

  return (
    <div>
      <h1>🏠 Home Page</h1>
      <p>Welcome to my Single Page Application!</p>
      
      <div style={{
        backgroundColor: userPreferences.theme === 'light' ? '#fff' : '#2d2d3d',
        padding: '1.5rem',
        borderRadius: '10px',
        marginTop: '2rem',
      }}>
        <h3>Global State Demo</h3>
        <p>This counter is accessible from ANY page:</p>
        <div style={{ fontSize: '3rem', fontWeight: 'bold', margin: '1rem 0' }}>
          {globalCount}
        </div>
        <button onClick={incrementCount} style={{
          backgroundColor: '#3498db',
          color: 'white',
          border: 'none',
          padding: '0.5rem 1.5rem',
          borderRadius: '5px',
          cursor: 'pointer'
        }}>
          Increment Counter
        </button>
      </div>
    </div>
  );
};

export default Home;