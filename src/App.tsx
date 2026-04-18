import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Volunteering } from './components/Volunteering';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Events } from './components/Events';
import { Awards } from './components/Awards';
import { FutureGoals } from './components/FutureGoals';
import { Contact } from './components/Contact';

function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Volunteering />
        <Projects />
        <Events />
        <FutureGoals />
        <Awards />
        <Contact />
      </main>
    </ThemeProvider>
  );
}

export default App;
