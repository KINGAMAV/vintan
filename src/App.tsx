import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Players from './components/Players';
import Partnerships from './components/Partnerships';
import InternationalTrials from './components/InternationalTrials';
import Programs from './components/Programs';
import TargetCountries from './components/TargetCountries';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export type Theme = 'dark' | 'light';

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('vintana-theme') : null;
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('vintana-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--black)' }}>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Services />
      <Players />
      <Partnerships />
      <InternationalTrials />
      <Programs />
      <TargetCountries />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}
