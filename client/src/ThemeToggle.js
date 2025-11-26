import React from 'react';
import './ThemeToggle.css';

const ThemeToggle = ({ theme, toggleTheme }) => {
    return (
        <div className="toggle-container" onClick={toggleTheme}>
            <div className={`toggle-slider ${theme}`}></div>
            <div className="toggle-icons">
                <span className="sun">☀️</span>
                <span className="moon">🌙</span>
            </div>
        </div>
    );
};

export default ThemeToggle;
