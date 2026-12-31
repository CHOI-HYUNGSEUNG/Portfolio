import { useLayoutEffect } from 'react';
import Header from './components/Header.jsx';
import Cover from './components/Cover.jsx';
import Projects from './components/Projects.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Career from './components/Career.jsx';
import Contact from './components/Contact.jsx';
import { projects } from './data/projects.js';

export default function App() {
  // 섹션과 프로젝트 카드가 화면에 들어올 때 is-active를 붙인다.
  // will-reveal이 붙은 요소만 숨겨지므로, 감시되지 않는 섹션은 항상 그대로 보인다.
  useLayoutEffect(() => {
    const isMobile = window.matchMedia('(max-width: 760px)');
    const targets = document.querySelectorAll('.portfolio-pages > .page-section, .project-card');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting, intersectionRatio, boundingClientRect }) => {
        // 화면보다 긴 섹션도 있으므로 비율과 높이를 함께 본다.
        const visibleHeight = intersectionRatio * boundingClientRect.height;
        const active = isIntersecting && (intersectionRatio >= 0.3 || visibleHeight >= window.innerHeight * 0.3);
        if (active) target.classList.add('is-active');
        else if (!isMobile.matches) {
          target.classList.remove('is-active');
          target.classList.toggle('is-above', boundingClientRect.top < 100);
        }
      });
    }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.6] });

    targets.forEach((target) => {
      target.classList.add('will-reveal');
      observer.observe(target);
    });
    return () => {
      observer.disconnect();
      targets.forEach((target) => target.classList.remove('will-reveal', 'is-active', 'is-above'));
    };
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
        <Contact />
      </main>
    </>
  );
}
