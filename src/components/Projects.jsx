export default function Projects({ projects }) {
  return (
    <section className="section page-section projects-section" id="projects">
      <div className="section-heading">
        <h2>Projects</h2>
        <p className="eyebrow">FEATURED PROJECTS</p>
      </div>
      <div className="project-scroll" aria-label="Projects, scroll to browse one project at a time" tabIndex={0}>
        {projects.map((project) => {
          const metadata = [project.type, project.period, project.teamSize].filter(Boolean).join(' · ');
          const responsibilities = Array.isArray(project.responsibilities)
            ? project.responsibilities
            : project.responsibilities
              ? [project.responsibilities]
              : [];

          return (
          <article className="project-card" key={project.title}>
            <div className="project-image">
              {project.imageUrl
                ? <img className={project.imageFit === 'contain' ? 'project-image-contain' : ''} src={project.imageUrl} alt={`${project.title} 프로젝트 화면`} />
                : <span aria-hidden="true">PROJECT PREVIEW</span>}
            </div>
            <div className="project-details">
              <p className="project-type">{metadata}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-role">
                <span>MY ROLE</span>
                {responsibilities.length > 0
                  ? <ul>{responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
                  : <p>담당한 일과 기여 내용을 입력해 주세요.</p>}
              </div>
              {project.keyFeatures?.length > 0 && <div className="project-features">
                <span>KEY FEATURES</span>
                <p>{project.keyFeatures.join(' · ')}</p>
              </div>}
              <ul className="tag-list">
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <div className="project-actions">
                {project.githubUrl
                  ? <a className="project-action" href={project.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
                  : <span className="project-action is-unavailable" aria-disabled="true">GitHub</span>}
                {project.demoUrl
                  ? <a className="project-action project-action-primary" href={project.demoUrl} target="_blank" rel="noreferrer">Live Demo</a>
                  : <span className="project-action project-action-primary is-unavailable" aria-disabled="true">Live Demo</span>}
                {project.pdfUrl && <a className="project-action" href={project.pdfUrl} target="_blank" rel="noreferrer">PDF 보기</a>}
              </div>
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}
