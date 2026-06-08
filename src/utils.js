import { ingredientNutrition } from './data.js';

export function getDaysLeft(expiryDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(expiryDate);
  expiry.setHours(0, 0, 0, 0);
  return Math.round((expiry - today) / (1000 * 60 * 60 * 24));
}

export function getCategoryCounts(ingredients) {
  return ingredients.reduce((acc, ingredient) => {
    acc[ingredient.category] = (acc[ingredient.category] || 0) + 1;
    return acc;
  }, {});
}

// 실제 DB 기반 영양 균형 계산
// 기준: 한국인 영양소 섭취 기준(KDRIs) 성인 1일 기준
// 탄수화물 130g, 단백질 60g, 지방 54g (2000kcal 기준)
const DAILY_REF = { carbs: 130, protein: 60, fat: 54 };

export function getNutritionBalance(ingredients) {
  const totals = { carbs: 0, protein: 0, fat: 0 };

  ingredients.forEach((ingredient) => {
    const data = ingredientNutrition[ingredient.name];
    if (!data) return;

    // 보유량 파싱 (g 단위 기준, 개수는 1개당 약 60g으로 환산)
    const rawAmount = ingredient.amount || '';
    const gMatch = rawAmount.match(/(\d+(\.\d+)?)\s*g/);
    const kgMatch = rawAmount.match(/(\d+(\.\d+)?)\s*kg/);
    const mlMatch = rawAmount.match(/(\d+(\.\d+)?)\s*ml/);
    const countMatch = rawAmount.match(/(\d+)\s*개/);

    let grams = 100; // 기본값 100g
    if (gMatch) grams = parseFloat(gMatch[1]);
    else if (kgMatch) grams = parseFloat(kgMatch[1]) * 1000;
    else if (mlMatch) grams = parseFloat(mlMatch[1]);
    else if (countMatch) grams = parseInt(countMatch[1]) * 60;

    const ratio = grams / 100;
    totals.carbs   += (data.carbs   || 0) * ratio;
    totals.protein += (data.protein || 0) * ratio;
    totals.fat     += (data.fat     || 0) * ratio;
  });

  // 1일 기준 대비 % (최대 100%)
  const carbsPct   = Math.min(100, Math.round((totals.carbs   / DAILY_REF.carbs)   * 100));
  const proteinPct = Math.min(100, Math.round((totals.protein / DAILY_REF.protein) * 100));
  const fatPct     = Math.min(100, Math.round((totals.fat     / DAILY_REF.fat)     * 100));

  const produceStatus = getProduceStatus(carbsPct, proteinPct, fatPct);

  return {
    carbs: carbsPct,
    protein: proteinPct,
    fat: fatPct,
    carbsG: Math.round(totals.carbs),
    proteinG: Math.round(totals.protein),
    fatG: Math.round(totals.fat),
    produceStatus,
  };
}

function getProduceStatus(carbs, protein, fat) {
  if (protein < 30) return '단백질이 부족합니다. 달걀·두부·닭가슴살 보충을 권장합니다.';
  if (carbs < 30)  return '탄수화물이 부족합니다. 쌀·감자·고구마 보충을 권장합니다.';
  if (fat < 20)    return '지방이 부족합니다. 견과류·오일류 보충을 고려해보세요.';
  if (carbs > 85 && protein < 50) return '탄수화물 비중이 높습니다. 단백질 식품 추가를 권장합니다.';
  return '탄수화물·단백질·지방이 고르게 갖춰져 있습니다.';
}

export function getLevelText(pct, label) {
  if (pct >= 80) return `${label} 충분`;
  if (pct >= 50) return `${label} 보통`;
  if (pct >= 20) return `${label} 부족`;
  return `${label} 매우 부족`;
}

export function getStorageTip(ingredientName, storage) {
  const tips = {
    냉장: '냉장 보관 (0~10°C)',
    냉동: '냉동 보관 (-18°C 이하)',
    실온: '실온 보관 (서늘하고 건조한 곳)',
  };
  return tips[storage] || storage;
}
