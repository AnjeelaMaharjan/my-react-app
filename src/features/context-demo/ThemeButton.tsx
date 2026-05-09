import React, { useContext } from "react";
import ThemeContext from '../../context/ThemeContext';

const ThemeButton: React.FC = () => {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error('ThemeButton must be used within a ThemeProvider');
    }

    const { theme, toggleTheme } = context;

    return (
        <button
            onClick={toggleTheme}
            style={{
                background: theme === 'light' ? '#fff' : '#333',
                color: theme === 'light' ? '#333' : '#fff',
            }}
        >
            Toggle Theme
        </button>
    );
};

export default ThemeButton;
