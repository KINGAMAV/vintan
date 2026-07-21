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

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--black)' }}>
      <Navbar />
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
