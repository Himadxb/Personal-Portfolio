import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Volunteering } from './components/Volunteering';
import { Skills } from './components/Skills';
import { SecOpsDashboard } from './components/SecOpsDashboard';
import { Research } from './components/Research';
import { Projects } from './components/Projects';
import { Events } from './components/Events';
import { Awards } from './components/Awards';
import { FutureGoals } from './components/FutureGoals';
import { Contact } from './components/Contact';

function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Experience />
        <About />
        <Skills />
        <SecOpsDashboard />
        <Research />
        <Projects />
        <Awards />
        <Education />
        <Volunteering />
        <Events />
        <FutureGoals />
        <Contact />
      </main>
    </ThemeProvider>
  );
}

export default App;
