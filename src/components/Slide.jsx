/** 화면 한 장 = 이미지 한 장. 이미지가 없으면 빈 자리 표시 칸 */
export function Media({ img, imgMobile, alt = '', focus = '50% 50%', priority = false }) {
  if (!img) return <div className="slide__placeholder" aria-hidden="true" />;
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
