import { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import DarkModeToggle from './components/DarkModeToggle';

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      setIsDark(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <div>
      <DarkModeToggle isDark={isDark} onToggle={toggleDark} />
      <HeroSection isDark={isDark} />
    </div>
  );
}

export default App;
