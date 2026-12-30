export default function About() {
  return (
    <section className="section page-section about-section" id="about">
      <div className="section-heading">
        <h2>About</h2>
        <p className="eyebrow">About me</p>
      </div>
      <div className="about-layout">
        <div className="about-content">
          <h3 className="about-greeting">안녕하세요. 최형승입니다.</h3>
          <p className="about-copy">사용자에게 좋은 경험을 만드는 풀스택 개발자입니다. 여러 기술을 익히고 프로젝트에 적용하며 문제 해결 능력을 키우고 있습니다.</p>
        </div>
        <div className="about-actions">
          <a className="about-button" href="/resume.pdf">이력서 <span aria-hidden="true"></span></a>
          <a className="about-button" href="#projects">프로젝트 보기 <span aria-hidden="true"></span></a>
          <a className="about-button" href="https://github.com/CHOI-HYUNGSEUNG?tab=repositories" target="_blank" rel="noreferrer">
            <span className="github-button-label">
              <svg className="github-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.31-3.76-1.31-.51-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.68 2.44 3.42 1.74.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.53.23 2.67.12 2.95.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              GitHub
            </span>
          </a>
        </div>
        <div className="about-image-grid" aria-label="개발자로서의 강점">
          <article className="about-feature-card">
            <span className="about-feature-number">01</span>
            <h4>원인을 찾아<br />해결하는 개발자</h4>
            <span className="about-feature-rule" />
            <p>문제가 생기면 꼼꼼하게 원인을 파고들어 끝까지 해결하겠습니다.</p>
          </article>
          <article className="about-feature-card">
            <span className="about-feature-number">02</span>
            <h4>함께 소통하며<br />만드는 개발자</h4>
            <span className="about-feature-rule" />
            <p>진행 상황과 어려움을 먼저 나누고, 팀원의 의견에 귀 기울이며 더 나은 결과를 만들겠습니다.</p>
          </article>
          <article className="about-feature-card">
            <span className="about-feature-number">03</span>
            <h4>책임감 있게<br />배우는 개발자</h4>
            <span className="about-feature-rule" />
            <p>맡은 일은 끝까지 책임지고, 새로운 기술을 꾸준히 배워 팀에 보탬이 되겠습니다.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
