const groups = [
  { title: 'Frontend', items: ['React', 'Vite', 'HTML', 'CSS'] },
  { title: 'Backend', items: ['Flask', 'FastAPI', 'SQLAlchemy', 'REST API'] },
  { title: 'AI / Data', items: ['YOLO', 'PyTorch', 'TensorFlow','Deep Learning', 'LLM', 'OpenAI API'] },
  { title: 'Database', items: ['SQLite', 'MySQL', 'PostgreSQL'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'SourceTree' ,'VS Code', 'Arduino', 'Docker', 'Render'] },
  { title: 'Languages', items: ['Python', 'JavaScript', 'C', 'Java'] },
];

export default function Skills() {
  return (
    <section className="section page-section skills-section" id="skills">
      <div className="section-heading"><h2>Skills</h2></div>
      <div className="skill-grid">
        {groups.map((group) => <article className="info-card" key={group.title}>
          <h3>{group.title}</h3>
          <ul className="skill-list">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>)}
      </div>
    </section>
  );
}
