import { formatDday, getDaysLeft, getExpiryStatus } from '../utils.js';

export default function FridgeList({ ingredients, onDeleteIngredient }) {
  return (
    <section className="rounded-2xl border border-white bg-white/70 p-5 shadow-soft backdrop-blur md:p-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-ice-700">냉장고 목록</p>
          <h2 className="text-3xl font-black tracking-tight text-slate-950">보이는 식재료</h2>
        </div>
        <span className="rounded-full bg-ice-50 px-4 py-2 text-sm font-black text-ice-700">{ingredients.length}개</span>
      </div>

      {ingredients.length === 0 ? (
        <div className="grid min-h-80 place-items-center rounded-2xl border border-dashed border-ice-200 bg-ice-50/70 p-8 text-center">
          <div>
            <p className="text-xl font-black text-slate-900">등록된 식재료가 없습니다</p>
            <p className="mt-2 leading-7 text-slate-600">첫 식재료를 등록하면 소비기한과 영양 시각화가 시작됩니다.</p>
          </div>
        </div>
      ) : (
        <div className="grid max-h-[650px] gap-3 overflow-y-auto pr-1">
          {ingredients.map((ingredient) => {
            const daysLeft = getDaysLeft(ingredient.expiryDate);
            const status = getExpiryStatus(daysLeft);
            return (
              <article key={ingredient.id} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-black text-slate-950">{ingredient.name}</h3>
                      <span className={`rounded-full border px-3 py-1 text-xs font-black ${status.className}`}>{status.label}</span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-slate-500">
                      {ingredient.category} · {ingredient.amount} · {ingredient.storage}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteIngredient(ingredient.id)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus:ring-4 focus:ring-rose-100"
                    aria-label={`${ingredient.name} 삭제`}
                  >
                    삭제
                  </button>
                </div>
                <div className="mt-4">
                  <div className="mb-2 flex items-center justify-between text-sm font-bold">
                    <span className="text-slate-500">남은 소비기한</span>
                    <span className="text-slate-950">{formatDday(daysLeft)}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${status.barClass}`} style={{ width: `${Math.max(8, Math.min(100, daysLeft * 10))}%` }} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
