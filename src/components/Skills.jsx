const groups = [
  { title: 'Frontend', items: ['React', 'JavaScript', 'HTML & CSS', 'Responsive UI'] },
  { title: 'Tools', items: ['Git & GitHub', 'Figma', 'VS Code', 'Vite'] },
  { title: 'Currently learning', items: ['TypeScript', 'Accessibility', 'Testing'] },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-heading"><p className="eyebrow">WHAT I USE</p><h2>기술과 도구</h2></div>
      <div className="skill-grid">
        {groups.map((group) => <article className="info-card" key={group.title}>
          <h3>{group.title}</h3>
          <ul className="tag-list">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>)}
      </div>
    </section>
  );
}
