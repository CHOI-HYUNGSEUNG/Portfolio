import { useEffect, useState } from 'react';

export default function Header() {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const cover = document.querySelector('#home');
    const scrollArea = document.querySelector('.portfolio-pages');
    if (!cover || !scrollArea) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setHidden(entry.isIntersecting);
    }, { root: scrollArea, threshold: 0.6 });

    observer.observe(cover);
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`site-header${hidden ? ' is-hidden' : ''}`}>
      <a className="wordmark" href="#home"><span className="wordmark-mark">P</span> Portfolio</a>
      <nav aria-label="주요 메뉴">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#career">Experience</a>
        <a href="#projects">Projects</a>
      </nav>
    </header>
  );
}
