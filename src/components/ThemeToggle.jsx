import React from 'react';
import { useAppContext } from '../context/AppContext';

// Компонент для перемикання теми
const ThemeToggle = React.memo(() => {
  const { theme, toggleTheme } = useAppContext();

  const buttonStyle = {
    backgroundColor: theme === 'light' ? '#333333' : '#ffffff',
    color: theme === 'light' ? '#ffffff' : '#333333',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'all 0.3s ease',
  };

  return (
    <button style={buttonStyle} onClick={toggleTheme}>
      {theme === 'light' ? '🌙 Темна тема' : '☀️ Світла тема'}
    </button>
  );
});

ThemeToggle.displayName = 'ThemeToggle';

export default ThemeToggle;
