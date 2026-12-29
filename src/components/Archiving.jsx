const links = [
  { name: 'GitHub', note: '프로젝트 코드와 작업 기록', href: 'https://github.com/' },
  { name: 'Blog', note: '배운 내용과 생각을 정리하는 곳', href: 'https://velog.io/' },
];

export default function Archiving() {
  return (
    <section className="section" id="archiving">
      <div className="section-heading"><p className="eyebrow">ARCHIVING</p><h2>기록과 아카이빙</h2></div>
      <div className="archive-grid">
        {links.map((link) => <a className="info-card archive-card" href={link.href} key={link.name} target="_blank" rel="noreferrer">
          <span className="archive-arrow">↗</span><h3>{link.name}</h3><p>{link.note}</p>
        </a>)}
      </div>
    </section>
  );
}
