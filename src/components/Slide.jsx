import { ArrowRight } from '@phosphor-icons/react';

/** 화면 한 장 = 이미지 한 장. 이미지가 없으면 자리 표시 칸을 보여 줌 */
export function Media({ no, img, imgMobile, alt = '', focus = '50% 50%', priority = false }) {
  if (!img) {
    return (
      <div className="slide__placeholder" aria-hidden="true">
        <span className="slide__placeholder-no">{no}</span>
        <span>이미지 자리 · 데스크톱 2560×1440 / 모바일 1080×2340</span>
        <code>public/images/{no}-desktop.webp</code>
      </div>
    );
  }
  return (
    <picture>
      {imgMobile && <source media="(max-width: 767px)" srcSet={imgMobile} />}
      <img
        className="slide__img"
        src={img}
        alt={alt}
        style={{ objectPosition: focus }}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  );
}

export function WorkSlide({ no, total, id, title, ko, cat, year, ...media }) {
  return (
    <section className="slide" id={id} aria-labelledby={`t-${no}`}>
      <Media no={no} alt={`${ko} 작업 이미지`} {...media} />
      <div className="slide__content container">
        <p className="slide__index">{no} / {total} — WORK</p>
        <h2 className="slide__title" id={`t-${no}`} lang="en">{title}</h2>
        <p className="slide__meta">
          <span>{ko}</span>
          <span>{cat}</span>
          <span>{year}</span>
        </p>
        <a href="#" className="btn btn--outline-light" onClick={(e) => e.preventDefault()}>
          자세히 보기 <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
