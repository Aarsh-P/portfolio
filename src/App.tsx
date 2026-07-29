import { Header } from './Header';
import { Hero } from './Hero';
import { About } from './About';
import { Skills } from './Skills';
import { Experience } from './Experience';
import { Projects } from './Projects';
import { Contact } from './Contact';
import { Footer } from './Footer';

function App() {
  return (
    <>
      {/* Background Animated Glow Elements */}
      <div className="glow-backdrop" aria-hidden="true">
        <div className="glow-circle glow-1"></div>
        <div className="glow-circle glow-2"></div>
        <div className="glow-circle glow-3"></div>
      </div>

      {/* Main Portfolio Components */}
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
