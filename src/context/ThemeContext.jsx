import React, { createContext, useContext, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const theme = 'luxury-blue';

  useEffect(() => {
    // Add the luxury-blue theme class to the root element
    document.documentElement.classList.add('theme-luxury-blue');
    
    // Cleanup if needed (though not strictly necessary if it's the only theme)
    return () => {
      document.documentElement.classList.remove('theme-luxury-blue');
    };
  }, []);

  return (
    <ThemeContext.Provider value={{ theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

