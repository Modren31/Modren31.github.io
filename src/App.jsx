import { useEffect, useState } from 'react';
import { Media, WorkSlide } from './components/Slide.jsx';
import { COVER, WORKS, ABOUT } from './data.js';

const TOTAL = String(WORKS.length + 3).padStart(2, '0'); // 표지 + 작업 + 소개 + 빈 페이지
const pad = (n) => String(n).padStart(2, '0');

/** 오른쪽 아래 현재 화면 번호 (01 / 08) */
function Counter() {
  const [current, setCurrent] = useState(1);
  useEffect(() => {
    const slides = [...document.querySelectorAll('.slide')];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(slides.indexOf(e.target) + 1)),
      { threshold: 0.5 },
    );
    slides.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return <p className="counter" aria-hidden="true">{pad(current)} / {TOTAL}</p>;
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">본문으로 건너뛰기</a>
      <main id="main">
        <section className="slide slide--cover" id="top" aria-labelledby="t-cover">
          {COVER.img && <Media no="01" priority {...COVER} />}
          <div className="slide__content container">
            <h1 className="slide__title slide__title--xl" id="t-cover" lang="en">RATIONALE</h1>
          </div>
          <p className="scroll-hint" aria-hidden="true">SCROLL</p>
        </section>

        {WORKS.map((w, i) => (
          <WorkSlide key={w.title} id={i === 0 ? 'work' : undefined} no={pad(i + 2)} total={TOTAL} {...w} />
        ))}

        <section className="slide" id="about" aria-labelledby="t-about">
          <Media no={pad(WORKS.length + 2)} alt="오프컷 스튜디오 작업 공간" {...ABOUT} />
          <div className="slide__content container">
            <p className="slide__index">{pad(WORKS.length + 2)} / {TOTAL} — ABOUT</p>
            <h2 className="slide__title" id="t-about" lang="en">{ABOUT.title.map((l) => <span key={l}>{l}</span>)}</h2>
            <p className="slide__lead">{ABOUT.text}</p>
          </div>
        </section>

        <div className="slide slide--blank" aria-hidden="true" />
      </main>
      <Counter />
    </>
  );
}
