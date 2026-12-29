export default function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#home"><span className="wordmark-mark">P</span> Your Name</a>
      <nav aria-label="주요 메뉴">
        <a href="#about">소개</a>
        <a href="#skills">기술</a>
        <a href="#archiving">아카이빙</a>
        <a href="#projects">프로젝트</a>
        <a href="#career">경력</a>
      </nav>
    </header>
  );
}
