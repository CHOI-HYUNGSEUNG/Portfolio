export default function Cover() {
  return (
    <section className="section page-section cover-section" id="home">
      <div className="cover-content">
        <p className="cover-role">신입 풀스택 개발자</p>
        <h1>PORTFOLIO</h1>
        <p className="cover-copy">배운 것을 직접 만들고 배포하며 성장하는 개발자 <strong>최형승</strong>입니다.</p>
      </div>
      <div className="cover-footer"><p>{new Date().getFullYear()}</p></div>
    </section>
  );
}
