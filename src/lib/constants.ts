export const SITE_CONFIG = {
  name: '카킹',
  fullName: 'AI 스마트 공유주차 플랫폼 카킹',
  company: '주식회사 케이피엠씨 (K-pmc Co.,Ltd.)',
  phone: '1600-6245',
  email: 'cs@k-pmc.com',
  address: '서울시 서초구 반포대로24길 14, 3층 (서초동, 서초중앙빌딩)',
  businessNumber: '743-87-01688',
  salesNumber: '2024-서울서초-0948호',
  companyUrl: 'https://www.k-pmc.com',
  youtubeUrl: 'https://www.youtube.com/@주식회사케이피엠씨',
};

export const NAV_ITEMS = [
  { label: 'Main', href: '/Main', external: false },
  { label: '상세페이지', href: '/detail', external: false },
  { label: '케이피엠씨', href: '//www.k-pmc.com', external: true },
];

export const HERO_SLIDES = [
  {
    image: '/images/hero-1.jpg',
    title: 'AI 스마트 공유주차 플랫폼!',
    subtitle: '카킹(Karking)이 시작합니다.',
    description: '스마트주차차단기 0원, 설치비 0원, 유지비 0원!\n스마트한 주차관리의 시작\n\n카킹은 설치부터 운영, 수익화까지 모두 책임지는\nAI스마트 공유주차의 리더입니다.',
  },
  {
    image: '/images/hero-2.jpg',
    title: 'AI 스마트 공유주차 플랫폼!',
    subtitle: '카킹(Karking)이 시작합니다.',
    description: '스마트주차차단기 0원, 설치비 0원, 유지비 0원!\n스마트한 주차관리의 시작\n\n카킹은 설치부터 운영, 수익화까지 모두 책임지는\nAI스마트 공유주차의 리더입니다.',
  },
  {
    image: '/images/hero-3.jpg',
    title: '',
    subtitle: '',
    description: '',
  },
];

export const WHY_KARKING_ITEMS = [
  {
    title: '무단 주차 몸살',
    description: '외부차량 완벽 차단!\n입주민은 전용 앱으로 편리하게!\n방문객인 일회용 스마트키로!',
    image: '/images/why-1.jpg',
  },
  {
    title: '민원 및 입주민 갈등',
    description: '외부차량 통제로 주차공간 확보\n입주민 만족도 상승\n건물 가치 상승',
    image: '/images/why-2.jpg',
  },
  {
    title: '초기비용,유지 관리 부담',
    description: '초기 비용 0원\n유지관리 0원\n추가 수익 또는 완전 무료',
    image: '/images/why-3.jpg',
  },
  {
    title: '방치된 기회 비용',
    description: '비어있는 주차면을 수익 전환\n입주민 불편없는 AI 시스템\n스마트시티 도심속 공유주차',
    image: '/images/why-4.jpg',
  },
];

export const PROMO_ITEMS = [
  {
    title: '초기비용 0원! 비용부담 0원!',
    description: '차단기 구매 및 설치비 0원!\n유지보수비 0원!',
    image: '/images/promo-1.jpg',
  },
  {
    title: '공유주차 수익',
    description: '발생한 수익의 40%를\n매달 관리비 통장으로 입금 (수익구독형)',
    image: '/images/promo-2.jpg',
  },
  {
    title: '유지관리부담 ZERO',
    description: '차단기 설치부터 운영, 유지보수까지\n카킹이 100% 책임 관리',
    image: '/images/promo-3.jpg',
  },
];

export const PLAN_ITEMS = [
  {
    id: 'plan_A',
    name: 'Plan A',
    title: '수익 구독형',
    bgImage: '/images/plan-a-bg.jpg',
    emojiImage: '/images/emoji-a.png',
    description: '방치된 주차장, 이제는 관리비 절감과 수익 창출의 열쇠!\n관리비 절감과 부가수익이 필요한 건물에 추천합니다.',
    features: [
      { text: '설치부터 운영, 관리, A/S까지 전담 관리', highlight: false },
      { text: '구독료 월5만원(유지관리비용 포함)', highlight: false },
      { text: '비워진 주차면 활용 ', highlightText: '공유주차 수익의 40% 매달 정산' },
      { text: '타사의 경우 주차면 전용 제공 But 카킹은 빈 주차면만을 활용', highlight: false },
      { text: '입주민 주차에 전혀 영향없는 공유주차 운영', highlight: false },
      { text: '리모컨 필요없는 스마트키 전용', highlight: false },
      { text: '계약 기간 60개월', highlight: false },
    ],
  },
  {
    id: 'plan_B',
    name: 'Plan B',
    title: '공유 주차형',
    bgImage: '/images/plan-b-bg.jpg',
    emojiImage: '/images/emoji-b.png',
    description: '차단기, 월구독료 모두 0원!\n무단 주차 예방과 비용 지출 0원을 원하는 건물에 추천합니다.',
    features: [
      { text: '설치부터 운영, 관리, A/S까지 전담 관리', highlight: false },
      { text: '구독료 0원!', highlight: true },
      { text: '비워진 주차면 활용 공유주차', highlight: false },
      { text: '타사의 경우 주차면 전용 제공 But 카킹은 빈 주차면만을 활용', highlight: false },
      { text: '입주민 주차에 전혀 영향없는 공유주차 운영', highlight: true },
      { text: '리모컨 필요없는 스마트키 전용', highlight: false },
      { text: '계약 기간 24개월', highlight: false },
    ],
  },
  {
    id: 'plan_C',
    name: 'Plan C',
    title: '구독형',
    bgImage: '/images/plan-c-bg.jpg',
    emojiImage: '/images/emoji-c.png',
    description: '초기비용 없이 부담없는 월구독료로\n주차차단기가 필요한 건물에 추천합니다.',
    features: [
      { text: '초기비용 0원', highlight: false },
      { text: '공유주차 X', highlight: true },
      { text: '구독료 월5만원부터(유지관리비용 포함)', highlight: false },
      { text: '24,36,48,60개월 자유로운 계약 기간', highlight: false },
      { text: '리모컨 전용', highlight: false },
      { text: '설치부터 운영,관리,A/S까지 전담관리', highlight: false },
    ],
  },
  {
    id: 'plan_D',
    name: 'Plan D',
    title: '판매형',
    bgImage: '',
    emojiImage: '/images/emoji-d.png',
    description: '스마트 주차 차단기를 설치하여\n부동산 가치를 올리실 건물에 추천합니다.',
    features: [
      { text: '국내 생산 제조', highlight: false },
      { text: '슬림형 주차 차단기', highlight: false },
      { text: 'LED 바', highlight: false },
      { text: '품질보증 2년', highlight: false },
      { text: '리모컨 전용 (스마트키 업그레이드 가능)', highlight: false },
      { text: '방문자 일회용 스마트 키 발급', highlight: false },
    ],
  },
];

export const APP_FEATURES = [
  '리모컨이 필요없는 스마트 KEY',
  '복수의 공유 주차장 등록 기능',
  '등록 차량 수정 기능',
  '개인정보 수정 기능',
  '최근 이용 내역 조회',
  '방문 차량 등록',
  '일회용 스마트 KEY 발급',
];

export const IOT_SPECS = [
  { label: '제조사', value: '㈜K-피엠씨' },
  { label: '브랜드', value: 'Karking' },
  { label: '모델명', value: 'KPB-100' },
  { label: '무선통신', value: 'WiFi2.4GHz, BLE5.0 LongRange 2Mbps' },
  { label: '제어방식', value: 'BLE 5.0 Advertising, WiFi API' },
  { label: '동작온도', value: '-40°C ~ 85°C' },
  { label: '입력전압', value: 'DC 12V' },
];
