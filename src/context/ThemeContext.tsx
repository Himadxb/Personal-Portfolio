import { createContext, useContext, useEffect, useState } from 'react';

export type ThemeChoice = 'system' | 'light' | 'dark';
type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  choice: ThemeChoice;
  setChoice: (c: ThemeChoice) => void;
  toggleTheme: () => void;
}

declare global {
  interface Window {
    togglePortfolioTheme: () => void;
    setPortfolioTheme: (c: ThemeChoice) => void;
    getPortfolioTheme: () => ThemeChoice;
  }
}

const readTheme = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
const readChoice = (): ThemeChoice => window.getPortfolioTheme?.() ?? 'system';

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  choice: 'system',
  setChoice: () => {},
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState(readTheme);
  const [choice, setChoiceState] = useState(readChoice);
  useEffect(() => {
    const sync = () => { setTheme(readTheme()); setChoiceState(readChoice()); };
    window.addEventListener('portfolio-theme', sync);
    return () => window.removeEventListener('portfolio-theme', sync);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        choice,
        setChoice: (c) => window.setPortfolioTheme(c),
        toggleTheme: () => window.togglePortfolioTheme(),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);
