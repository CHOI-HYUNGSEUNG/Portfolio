import { useEffect, useState } from 'react';

const EMAIL = 'sam1171102@gmail.com';

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // 클립보드 권한이 없는 브라우저용 대체 방법
    const field = document.createElement('textarea');
    field.value = text;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    return copied;
  }
}

export default function Contact() {
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (status === 'idle') return undefined;
    const timer = setTimeout(() => setStatus('idle'), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const handleCopy = async () => {
    setStatus((await copyText(EMAIL)) ? 'copied' : 'failed');
  };

  const handleTop = () => {
    // 다시 내려왔을 때 첫 프로젝트부터 보이도록 되돌린다.
    document.querySelector('.project-scroll')?.scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector('.portfolio-pages')?.scrollTo({ top: 0 });
  };

  return (
    <section className="section page-section contact-section" id="contact">
      <h2>함께 일하고 싶으신가요?</h2>
      <p>아래 이메일로 편하게 연락해 주세요.</p>
      <div className="contact-actions">
        <a className="button" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <button className="button button-outline copy-button" type="button" onClick={handleCopy}>
          {status === 'copied' ? '복사했습니다' : '이메일 복사'}
        </button>
        <span className="copy-status" role="status">
          {status === 'copied' && <span className="sr-only">이메일 주소를 복사했습니다.</span>}
          {status === 'failed' && '복사하지 못했습니다. 주소를 직접 선택해 주세요.'}
        </span>
      </div>
      <button className="top-button" type="button" onClick={handleTop}>
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M10 16V4M4.5 9.5 10 4l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        맨 위로
      </button>
    </section>
  );
}
