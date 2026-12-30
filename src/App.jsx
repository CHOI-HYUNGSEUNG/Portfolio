import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Cover from './components/Cover.jsx';
import Projects from './components/Projects.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Career from './components/Career.jsx';
import { projects } from './data/projects.js';

export default function App() {
  useEffect(() => {
    const scrollArea = document.querySelector('.portfolio-pages');
    const sections = document.querySelectorAll('.portfolio-pages > .page-section');
    if (!scrollArea || sections.length === 0) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-active', entry.isIntersecting);
      });
    }, { root: scrollArea, threshold: 0.25 });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main className="portfolio-pages">
        <Cover />
        <About />
        <Skills />
        <Career />
        <Projects projects={projects} />
      </main>
    </>
  );
}
