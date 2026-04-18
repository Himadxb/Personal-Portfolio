import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';

function App() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white relative selection:bg-white/20">
      <Hero />
      <div className="relative z-20 bg-[#0a0a0a]">
        <About />
        <Projects />
        <Skills />
        <Contact />
      </div>
    </div>
  );
}

export default App;
