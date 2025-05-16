import { createContext, useReducer, useEffect } from "react";
import DarkModeReducer from "./darkModeReducer";

// Always return dark mode as the default theme
const getInitialTheme = () => {
  // Check if we're in the browser environment
  if (typeof window !== 'undefined') {
    // Set dark mode in localStorage
    localStorage.setItem('theme', 'dark');
  }
  
  // Always return true for dark mode
  return true;
};

const INITIAL_STATE = {
  darkMode: getInitialTheme(),
};

export const DarkModeContext = createContext(INITIAL_STATE);

export const DarkModeContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(DarkModeReducer, INITIAL_STATE);

  // Apply dark mode class to html element
  useEffect(() => {
    const html = document.documentElement;
    
    if (state.darkMode) {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [state.darkMode]);

  return (
    <DarkModeContext.Provider value={{ darkMode: state.darkMode, dispatch }}>
      {children}
    </DarkModeContext.Provider>
  );
};
