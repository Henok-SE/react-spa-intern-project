import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const Contact = () => {
  const { globalCount, userPreferences } = useAppContext();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div>
      <h1>📞 Contact Us</h1>
      <div style={{
        backgroundColor: userPreferences.theme === 'light' ? '#fff' : '#2d2d3d',
        padding: '1.5rem',
        borderRadius: '10px',
        marginTop: '2rem'
      }}>
        <p>Current Counter Value: <strong>{globalCount}</strong></p>
        <p>(This proves state is maintained across pages!)</p>
      </div>

      <form onSubmit={handleSubmit} style={{
        backgroundColor: userPreferences.theme === 'light' ? '#fff' : '#2d2d3d',
        padding: '1.5rem',
        borderRadius: '10px',
        marginTop: '1rem'
      }}>
        <input type="text" placeholder="Name" required style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }} />
        <input type="email" placeholder="Email" required style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }} />
        <textarea placeholder="Message" rows="4" required style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}></textarea>
        <button type="submit" style={{ backgroundColor: '#2ecc71', color: 'white', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '5px', cursor: 'pointer' }}>
          Send Message
        </button>
        {submitted && (
          <div style={{ 
            marginTop: '1rem', 
            padding: '0.5rem', 
            backgroundColor: '#2ecc71', 
            color: 'white', 
            borderRadius: '5px' 
          }}>
            Thank you!
          </div>
        )}
      </form>
    </div>
  );
};

export default Contact;