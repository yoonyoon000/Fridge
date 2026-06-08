export default function Header({ onAddClick }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="투명냉장고 홈">
          <span className="grid h-9 w-9 place-items-center rounded-2xl border border-mint-100 bg-mint-50 text-sm font-black text-mint-700">
            투
          </span>
          <span className="text-lg font-black tracking-tight">투명냉장고</span>
        </a>
        <button
          type="button"
          onClick={onAddClick}
          className="rounded-2xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-ice-200"
        >
          식재료 등록
        </button>
      </div>
    </header>
  );
}
