import { defaultIngredients } from '../data.js';
import { getDaysLeft } from '../utils.js';

function getItemColor(daysLeft) {
  if (daysLeft <= 1) return 'bg-rose-100 text-rose-700';
  if (daysLeft <= 3) return 'bg-orange-100 text-orange-800';
  if (daysLeft <= 7) return 'bg-amber-100 text-amber-800';
  return 'bg-mint-100 text-mint-700';
}

function getDayLabel(daysLeft) {
  if (daysLeft < 0) return '기한 초과';
  if (daysLeft === 0) return '오늘까지';
  if (daysLeft === 1) return 'D-1 오늘 먹기';
  return `D-${daysLeft}`;
}

export default function Hero({ onAddClick }) {
  const previewItems = [...defaultIngredients]
    .sort((a, b) => getDaysLeft(a.expiryDate) - getDaysLeft(b.expiryDate))
    .slice(0, 4)
    .map((item) => {
      const days = getDaysLeft(item.expiryDate);
      return {
        name: item.name,
        meta: `${getDayLabel(days)} ${item.category}`,
        color: getItemColor(days),
      };
    });

  return (
    <section
      id="top"
      className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-10 md:grid-cols-[1fr_0.9fr] md:px-8 md:pb-20 md:pt-16"
    >
      <div>
        <p className="mb-4 inline-flex rounded-full border border-mint-100 bg-white/80 px-4 py-2 text-sm font-bold text-mint-700 shadow-sm">
          식생활 정보격차 해소 프로토타입
        </p>
        <h1 className="max-w-3xl text-5xl font-black tracking-tight text-slate-950 md:text-7xl">투명냉장고</h1>
        <p className="mt-5 text-2xl font-bold text-slate-700 md:text-3xl">냉장고 속 보이지 않는 식생활 정보를 한눈에</p>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
          소비기한, 보관법, 영양 성분처럼 흩어져 있던 정보를 시각적으로 번역해 자취생의 식생활 판단을 돕습니다.
        </p>
        <button
          type="button"
          onClick={onAddClick}
          className="mt-8 rounded-2xl bg-mint-500 px-6 py-4 text-base font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-mint-700 focus:outline-none focus:ring-4 focus:ring-mint-100"
        >
          식재료 등록하기
        </button>
      </div>

      <div className="relative mx-auto w-full max-w-md">
        <div className="absolute inset-6 rounded-[2rem] bg-ice-200/50 blur-3xl" aria-hidden="true" />
        <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/50 p-5 shadow-soft backdrop-blur-xl">
          <div className="rounded-[1.7rem] border border-ice-100 bg-gradient-to-b from-white/80 to-ice-50/80 p-4">
            <div className="mb-4 flex items-center justify-between border-b border-ice-100 pb-4">
              <div>
                <p className="text-sm font-bold text-slate-500">오늘의 냉장고</p>
                <p className="text-2xl font-black text-slate-900">{defaultIngredients.length}개 식재료</p>
              </div>
              <div className="h-12 w-4 rounded-full bg-mint-100">
                <div className="mt-2 h-5 rounded-full bg-mint-500" />
              </div>
            </div>
            <div className="grid gap-3">
              {previewItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-2xl border border-white bg-white/80 p-4 shadow-sm"
                >
                  <div>
                    <p className="font-black text-slate-900">{item.name}</p>
                    <p className="text-sm text-slate-500">{item.meta}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-black ${item.color}`}>
                    {item.name.slice(0, 1)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-dashed border-ice-200 bg-white/60 p-4 text-sm font-bold text-ice-700">
              소비기한과 영양 정보를 시각 신호로 번역 중
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
