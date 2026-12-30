const groups = [
  { title: 'Frontend', items: ['React', 'Vite', 'HTML', 'CSS'] },
  { title: 'Backend', items: ['Flask', 'FastAPI', 'SQLAlchemy', 'REST API'] },
  { title: 'AI / DATA', items: ['YOLO', 'PyTorch', 'TensorFlow','Deep Learning', 'LLM', 'OpenAI API'] },
  { title: 'DATABASE', items: ['SQLite', 'MySQL', 'PostgreSQL'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'SourceTree' ,'VS Code', 'Arduino', 'Docker', 'Render'] },
  { title: 'Languages', items: ['Python', 'JavaScript', 'C', 'Java'] },
];

export default function Skills() {
  return (
    <section className="section page-section skills-section" id="skills">
      <div className="section-heading"><h2>Skills</h2><p className="eyebrow">WHAT I USE</p></div>
      <div className="skill-grid">
        {groups.map((group, index) => <article className="info-card" key={group.title}>
          <span className="skill-card-number">{String(index + 1).padStart(2, '0')}</span>
          <h3>{group.title}</h3>
          <span className="skill-card-rule" />
          <ul className="tag-list">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>)}
      </div>
    </section>
  );
}
