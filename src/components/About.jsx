export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-heading">
        <p className="eyebrow">ABOUT</p>
        <h2>소개</h2>
      </div>
      <div className="about-content">
        <p className="about-copy">경험과 강점, 어떤 방식으로 문제를 풀어가는지 소개해 주세요. 방문자가 나를 빠르게 이해할 수 있도록 핵심 내용을 간결하게 적어보세요.</p>
        <div className="profile-grid">
          <div className="profile-item"><span>이름</span><strong>[이름]</strong></div>
          <div className="profile-item"><span>직무</span><strong>[직무 / 관심 분야]</strong></div>
          <div className="profile-item"><span>이메일</span><strong>hello@example.com</strong></div>
          <div className="profile-item"><span>위치</span><strong>[도시, 국가]</strong></div>
        </div>
        <a className="text-link" href="/resume.pdf">이력서 보기 ↗</a>
      </div>
    </section>
  );
}
