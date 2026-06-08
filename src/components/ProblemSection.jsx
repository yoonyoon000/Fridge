import { problemCards } from '../data.js';

export default function ProblemSection() {
  return (
    <section className="border-y border-ice-100 bg-white/70 px-5 py-14 md:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">왜 냉장고 속 정보는 보이지 않을까?</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {problemCards.map((card) => (
            <article key={card.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-soft">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-ice-100 bg-ice-50 text-lg font-black text-ice-700">
                {card.icon}
              </div>
              <h3 className="text-xl font-black text-slate-900">{card.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
