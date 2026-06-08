import { recipeRules } from '../data.js';

const fallback = {
  menu: '냉장고 정리 식단',
  ingredients: '현재 등록된 재료',
  reason: '조건에 맞는 조합이 부족합니다. 소비기한이 가까운 재료부터 우선 소비하는 식단을 권장합니다.',
  point: '식재료 손실 최소화',
  tag: '정리 우선'
};

export default function RecipeRecommendation({ ingredients }) {
  const names = ingredients.map((i) => i.name);
  const recommendations = recipeRules
    .filter((rule) => rule.required.every((item) => names.includes(item)))
    .slice(0, 3);
  const visible = recommendations.length > 0 ? recommendations : [fallback];

  return (
    <section className="border-y border-ice-100 bg-white/70 px-5 py-14 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-bold text-ice-700">Recommendation</p>
          <h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">현재 재료로 가능한 식단</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {visible.map((recipe) => (
            <article key={recipe.menu} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-soft">
              <span className="rounded-full bg-mint-50 px-3 py-1 text-xs font-black text-mint-700">{recipe.tag}</span>
              <h3 className="mt-5 text-2xl font-black text-slate-950">{recipe.menu}</h3>
              <dl className="mt-5 grid gap-3 text-sm leading-6">
                <div>
                  <dt className="font-black text-slate-800">사용 재료</dt>
                  <dd className="text-slate-600">{recipe.ingredients}</dd>
                </div>
                <div>
                  <dt className="font-black text-slate-800">추천 이유</dt>
                  <dd className="text-slate-600">{recipe.reason}</dd>
                </div>
                <div>
                  <dt className="font-black text-slate-800">영양 포인트</dt>
                  <dd className="text-slate-600">{recipe.point}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
