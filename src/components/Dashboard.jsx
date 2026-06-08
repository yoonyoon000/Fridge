import { categories } from '../data.js';
import { getCategoryCounts, getDaysLeft, getLevelText, getNutritionBalance } from '../utils.js';

function ProgressRow({ label, value, text, subText, className }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="font-black text-slate-800">{label}</span>
        <span className="text-sm font-bold text-slate-500">{text}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${className}`} style={{ width: `${value}%` }} />
      </div>
      {subText && <p className="mt-1 text-xs text-slate-400">{subText}</p>}
    </div>
  );
}

export default function Dashboard({ ingredients }) {
  const urgentCount = ingredients.filter((i) => getDaysLeft(i.expiryDate) <= 3).length;
  const categoryCounts = getCategoryCounts(ingredients);
  const nutrition = getNutritionBalance(ingredients);
  const maxCategoryCount = Math.max(...Object.values(categoryCounts), 1);

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 md:px-8">
      <div className="mb-8">
        <p className="text-sm font-bold text-mint-700">Dashboard</p>
        <h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">냉장고 대시보드</h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.75fr_1.2fr_1.05fr]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <article className="rounded-2xl border border-slate-100 bg-white p-6 shadow-soft">
            <p className="font-bold text-slate-500">전체 식재료</p>
            <p className="mt-3 text-5xl font-black text-slate-950">{ingredients.length}</p>
          </article>
          <article className="rounded-2xl border border-orange-100 bg-orange-50 p-6 shadow-soft">
            <p className="font-bold text-orange-700">3일 이내 소비 필요</p>
            <p className="mt-3 text-5xl font-black text-orange-700">{urgentCount}</p>
          </article>
        </div>

        <article className="rounded-2xl border border-slate-100 bg-white p-6 shadow-soft">
          <h3 className="text-xl font-black text-slate-950">카테고리별 식재료</h3>
          <div className="mt-6 grid gap-4">
            {categories.map((category) => {
              const count = categoryCounts[category] || 0;
              const width = count === 0 ? 2 : Math.max(8, (count / maxCategoryCount) * 100);
              return (
                <div key={category}>
                  <div className="mb-2 flex justify-between text-sm font-bold">
                    <span className="text-slate-700">{category}</span>
                    <span className="text-slate-500">{count}개</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-mint-500 to-ice-500"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        <article className="rounded-2xl border border-slate-100 bg-white p-6 shadow-soft">
          <h3 className="text-xl font-black text-slate-950">탄수화물 · 단백질 · 지방 균형</h3>
          <p className="mt-1 text-xs text-slate-400">출처: 국가표준식품성분 DB 10개정판 · 한국인 영양소 섭취 기준(KDRIs)</p>
          <div className="mt-5 grid gap-5">
            <ProgressRow
              label="탄수화물"
              value={nutrition.carbs}
              text={getLevelText(nutrition.carbs, '탄수화물')}
              subText={`${nutrition.carbsG}g 보유`}
              className="bg-ice-500"
            />
            <ProgressRow
              label="단백질"
              value={nutrition.protein}
              text={getLevelText(nutrition.protein, '단백질')}
              subText={`${nutrition.proteinG}g 보유`}
              className="bg-mint-500"
            />
            <ProgressRow
              label="지방"
              value={nutrition.fat}
              text={getLevelText(nutrition.fat, '지방')}
              subText={`${nutrition.fatG}g 보유`}
              className="bg-amber-400"
            />
          </div>
          <div className="mt-6 grid gap-2 rounded-2xl border border-ice-100 bg-ice-50 p-4 text-sm font-bold text-slate-700">
            <p>{nutrition.produceStatus}</p>
            <p>{urgentCount > 0 ? '소비기한 임박 식품 우선 사용 필요' : '소비기한 여유 식품 중심으로 구성됨'}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
