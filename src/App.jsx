import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Skills from './components/Skills.jsx';
import Archiving from './components/Archiving.jsx';
import Career from './components/Career.jsx';
import { projects } from './data/projects.js';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Archiving />
        <Projects projects={projects} />
        <Career />
        <Contact />
      </main>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Your Name</p>
      </footer>
    </>
  );
}
