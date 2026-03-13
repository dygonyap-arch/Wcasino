import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('default');

  useEffect(() => {
    // Remove all theme classes first
    document.documentElement.classList.remove('theme-dark-blue', 'theme-sky-blue');
    
    // Add the new theme class if it's not the default
    if (theme === 'dark-blue') {
      document.documentElement.classList.add('theme-dark-blue');
    } else if (theme === 'sky-blue') {
      document.documentElement.classList.add('theme-sky-blue');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
