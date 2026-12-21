import { Media } from './components/Slide.jsx';
import { COVER, WORKS, ABOUT } from './data.js';

export default function App() {
  return (
    <main>
      <section className="slide slide--cover" aria-labelledby="t-cover">
        {COVER.img && <Media priority {...COVER} />}
        <h1 className="sr-only" id="t-cover" lang="en">RATIONALE</h1>
      </section>

      {WORKS.map((w) => (
        <section className="slide" key={w.title}>
          <Media alt={`${w.ko} 작업 이미지`} {...w} />
        </section>
      ))}

      <section className="slide">
        <Media alt="스튜디오 작업 공간" {...ABOUT} />
      </section>

      <div className="slide" aria-hidden="true" />
    </main>
  );
}
