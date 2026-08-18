import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { ThemeContext } from './hooks/useTheme';
import type { Theme } from './hooks/useTheme';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { AnimationsShowcase } from './components/sections/AnimationsShowcase';
import { InteractivityShowcase } from './components/sections/InteractivityShowcase';
import { VisualEffectsShowcase } from './components/sections/VisualEffectsShowcase';
import { ResponsiveShowcase } from './components/sections/ResponsiveShowcase';

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
    // Dark mode is default as per project documentation
    return 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-bg text-text-primary transition-colors duration-300 flex flex-col font-sans antialiased">
        <Header />
        
        <main className="flex-grow pt-16 flex flex-col">
          <Hero />
          <AnimationsShowcase />
          <InteractivityShowcase />
          <VisualEffectsShowcase />
          <ResponsiveShowcase />
        </main>
        
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
