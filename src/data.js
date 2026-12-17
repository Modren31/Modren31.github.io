// 시안용 가상 데이터입니다. 실제 콘텐츠로 교체하세요.
// 이미지: public/images/ 에 파일을 넣고 img 경로를 적으면 자리 표시 칸 대신 이미지가 나옵니다.
//   img       데스크톱용 (권장 2560×1440)
//   imgMobile 모바일용   (권장 1080×2340, 없으면 img를 잘라서 사용)
//   focus     잘릴 때 남길 위치 (CSS object-position, 예: '72% 45%' = 오른쪽 위 쪽 인물)

export const COVER = {
  img: null, // 비워 두면 #010101 단색. 새 이미지가 오면 '/images/01-desktop.jpg' 처럼 경로를 적으세요
  alt: '눈 내리는 밤 숲에서 하늘로 손을 뻗은 인물 일러스트',
  focus: '72% 45%',
};

export const WORKS = [
  { title: 'LUMIÈRE', ko: '루미에르 코스메틱', cat: 'Brand Identity · Lookbook', year: '2026', img: null },
  { title: 'NORTHFIELD', ko: '노스필드 커피', cat: 'Short-form Series', year: '2026', img: null },
  { title: 'MOA BANK', ko: '모아뱅크 앱 런칭', cat: 'Launch Film · UI Motion', year: '2026', img: null },
  { title: 'ORBIT', ko: '오르빗 모빌리티', cat: 'Rebranding', year: '2025', img: null },
  { title: 'ATLAS HOTEL', ko: '아틀라스 호텔', cat: 'Hotel Film · Campaign Photo', year: '2024', img: null },
];

export const ABOUT = {
  title: ['WE MAKE', 'STILL THINGS', 'SPEAK.'],
  text: '오프컷은 디자이너와 영상 감독이 함께 일하는 스튜디오입니다. 기획, 디자인, 촬영, 후반 작업을 외주 없이 직접 진행해 BI와 영상, 그래픽이 같은 톤으로 완성됩니다.',
  img: null,
};
