export { ingredientNutrition, ingredientNames } from './nutrition_db.js';

export const categories = ['채소', '과일', '단백질', '유제품', '탄수화물', '기타'];
export const storageTypes = ['냉장', '냉동', '실온'];

export function addDays(days) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// 보관법 및 소비기한 기준: 식품의약품안전처 식품안전나라 가이드
export const ingredientStorage = {
  달걀:        { storage: '냉장', tipDays: 30,  tip: '뾰족한 쪽이 아래로 가게 세워서 보관' },
  두부:        { storage: '냉장', tipDays: 3,   tip: '개봉 후 물에 담가 매일 물을 갈아가며 보관' },
  우유:        { storage: '냉장', tipDays: 14,  tip: '개봉 후 7일 이내 소비, 용기 입구를 청결히' },
  닭가슴살:    { storage: '냉장', tipDays: 2,   tip: '즉시 사용하지 않으면 냉동 보관 권장' },
  돼지고기:    { storage: '냉장', tipDays: 3,   tip: '랩으로 밀봉 후 냉장 보관, 장기 보관 시 냉동' },
  고등어:      { storage: '냉장', tipDays: 2,   tip: '손질 후 소금을 약간 뿌려 냉장 보관' },
  참치캔:      { storage: '실온', tipDays: 1825, tip: '개봉 후 남은 내용물은 밀폐용기에 냉장 보관' },
  멥쌀:        { storage: '실온', tipDays: 365, tip: '서늘하고 건조한 곳, 벌레 방지 밀봉 보관' },
  감자:        { storage: '실온', tipDays: 30,  tip: '빛 차단·통풍 良, 사과와 함께 두면 싹 억제' },
  고구마:      { storage: '실온', tipDays: 60,  tip: '13~15°C 서늘한 곳, 신문지에 싸서 보관' },
  당근:        { storage: '냉장', tipDays: 14,  tip: '키친타월로 감싸 비닐백에 넣어 냉장 보관' },
  양파:        { storage: '실온', tipDays: 30,  tip: '망에 넣어 통풍 좋은 서늘한 곳 보관' },
  시금치:      { storage: '냉장', tipDays: 5,   tip: '젖은 키친타월로 감싸 냉장, 가능하면 냉동' },
  브로콜리:    { storage: '냉장', tipDays: 7,   tip: '데쳐서 냉동 보관하면 영양 손실 최소화' },
  토마토:      { storage: '실온', tipDays: 5,   tip: '꼭지 아래로 뒤집어 보관, 완숙 후 냉장' },
  배추:        { storage: '냉장', tipDays: 14,  tip: '신문지에 싸서 세워서 냉장 보관' },
  느타리버섯:  { storage: '냉장', tipDays: 5,   tip: '키친타월로 감싸 냉장, 씻지 않은 상태로 보관' },
  사과:        { storage: '냉장', tipDays: 30,  tip: '에틸렌 가스 배출로 다른 채소와 분리 보관' },
  바나나:      { storage: '실온', tipDays: 7,   tip: '냉장 보관 시 껍질이 검게 변하므로 실온 권장' },
  김치:        { storage: '냉장', tipDays: 90,  tip: '공기 접촉 최소화, 꾹 눌러 국물에 잠기게 보관' },
};

export const defaultIngredients = [
  { id: 'egg',      name: '달걀',     category: '단백질',   amount: '10개',  expiryDate: addDays(25),  storage: '냉장' },
  { id: 'tofu',     name: '두부',     category: '단백질',   amount: '300g',  expiryDate: addDays(3),   storage: '냉장' },
  { id: 'milk',     name: '우유',     category: '유제품',   amount: '900ml', expiryDate: addDays(8),   storage: '냉장' },
  { id: 'chicken',  name: '닭가슴살', category: '단백질',   amount: '200g',  expiryDate: addDays(1),   storage: '냉장' },
  { id: 'onion',    name: '양파',     category: '채소',     amount: '3개',   expiryDate: addDays(20),  storage: '실온' },
  { id: 'spinach',  name: '시금치',   category: '채소',     amount: '200g',  expiryDate: addDays(4),   storage: '냉장' },
  { id: 'banana',   name: '바나나',   category: '과일',     amount: '4개',   expiryDate: addDays(5),   storage: '실온' },
  { id: 'rice',     name: '멥쌀',     category: '탄수화물', amount: '1kg',   expiryDate: addDays(300), storage: '실온' },
];

export const problemCards = [
  {
    icon: 'D',
    title: '소비기한은 포장지에만 남아 있다',
    body: '구매 이후 냉장고 안으로 들어가면 날짜 정보는 기억과 포장지에 흩어집니다. 특히 개봉 후 소비기한은 더욱 파악하기 어렵습니다.'
  },
  {
    icon: 'N',
    title: '영양성분표는 숫자뿐이라 해석하기 어렵다',
    body: '단백질·탄수화물·지방 수치가 식단 판단으로 연결되기 어렵습니다. 하루 섭취 기준과 비교해야 의미가 생깁니다.'
  },
  {
    icon: 'S',
    title: '보관법을 몰라 식재료를 버리게 된다',
    body: '냉장·냉동·실온 구분뿐 아니라 세부 보관 요령을 모르면 먹을 수 있는 기간이 크게 짧아집니다.'
  }
];

export const recipeRules = [
  {
    menu: '달걀볶음밥',
    required: ['달걀', '멥쌀'],
    ingredients: '달걀, 밥, 양파, 간장',
    reason: '냉장고 속 달걀과 밥을 빠르게 한 그릇으로 만들 수 있는 기본 식사입니다.',
    point: '단백질 + 탄수화물 균형',
    tag: '빠른 한 끼'
  },
  {
    menu: '닭가슴살 시금치 볶음',
    required: ['닭가슴살', '시금치'],
    ingredients: '닭가슴살, 시금치, 마늘, 올리브오일',
    reason: '소비기한이 짧은 단백질과 채소를 함께 소진할 수 있는 고단백 식단입니다.',
    point: '고단백 · 철분 보강',
    tag: '소비기한 임박 우선'
  },
  {
    menu: '두부 달걀찜',
    required: ['두부', '달걀'],
    ingredients: '두부, 달걀, 참기름, 소금',
    reason: '냉장 단백질 두 가지를 조합해 부드럽고 소화가 잘 되는 반찬을 만들 수 있습니다.',
    point: '단백질 · 칼슘 보강',
    tag: '냉장 재료 조합'
  },
  {
    menu: '우유 바나나 스무디',
    required: ['우유', '바나나'],
    ingredients: '우유, 바나나, 꿀(선택)',
    reason: '소비기한이 임박한 바나나를 우유와 함께 갈아 빠르게 영양을 보충할 수 있습니다.',
    point: '칼슘 · 칼륨 · 에너지',
    tag: '간식 추천'
  },
  {
    menu: '시금치 된장국',
    required: ['시금치'],
    ingredients: '시금치, 된장, 두부, 멸치육수',
    reason: '빨리 시들기 쉬운 시금치를 된장국으로 활용해 철분과 칼슘을 보충합니다.',
    point: '철분 · 식이섬유 보강',
    tag: '채소 소진'
  },
  {
    menu: '양파 달걀 스크램블',
    required: ['양파', '달걀'],
    ingredients: '양파, 달걀, 버터, 소금, 후추',
    reason: '기본 재료만으로 5분 안에 완성되는 간단한 아침 식사입니다.',
    point: '단백질 · 빠른 조리',
    tag: '아침 한 끼'
  },
];
