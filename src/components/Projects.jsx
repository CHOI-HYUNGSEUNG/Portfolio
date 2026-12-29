export default function Projects({ projects }) {
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">SELECTED WORK</p>
        <h2>프로젝트</h2>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-image" aria-hidden="true"><span>PROJECT PREVIEW</span></div>
            <p className="project-type">{project.type}</p>
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <ul className="tag-list">
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            {project.href && <a className="project-link" href={project.href}>프로젝트 보기 ↗</a>}
          </article>
        ))}
      </div>
    </section>
  );
}
