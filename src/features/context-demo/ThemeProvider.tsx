// ThemeProvider.tsx
import React, { useState, ReactNode } from 'react';
import ThemeContext from '../../context/ThemeContext';

interface ThemeProviderProps {
  children: ReactNode; // Type for children prop
}

const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light'); // Specify theme type

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
