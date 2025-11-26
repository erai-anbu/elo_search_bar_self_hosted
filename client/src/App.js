import React, { useContext, useEffect } from 'react';
import './App.css';
import GeminiSearch from './GeminiSearch';
import { ThemeContext } from './ThemeContext';
import ThemeToggle from './ThemeToggle';

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div className="App">
      <header className="App-header">
        <div style={{ position: 'absolute', top: '20px', right: '20px' }}>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
        <GeminiSearch />
      </header>
    </div>
  );
}

export default App;
