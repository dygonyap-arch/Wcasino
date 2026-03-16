import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('default');

  useEffect(() => {
    // Remove all theme classes first
    document.documentElement.classList.remove('theme-royal-white', 'theme-midnight-gold');
    
    // Add the new theme class if it's not the default
    if (theme === 'royal-white') {
      document.documentElement.classList.add('theme-royal-white');
    } else if (theme === 'midnight-gold') {
      document.documentElement.classList.add('theme-midnight-gold');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
