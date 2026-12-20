import React, { useState } from 'react';
import CaptureBallLoader from './CaptureBallLoader';

export default function App() {
  const [theme, setTheme] = useState('dark');

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        background: theme === 'dark' ? '#09090d' : '#f6f7f9',
        fontFamily: 'Inter, system-ui, sans-serif',
        transition: 'background 0.25s ease',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
        <CaptureBallLoader theme={theme} />
        <button
          type="button"
          onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          style={{
            padding: '8px 14px',
            borderRadius: '999px',
            border: '1px solid rgba(128,128,140,0.28)',
            background: theme === 'dark' ? '#18181f' : '#ffffff',
            color: theme === 'dark' ? '#f5f5f7' : '#111113',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
        </button>
      </div>
    </div>
  );
}
