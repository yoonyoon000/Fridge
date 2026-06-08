import { useState, useMemo, useRef } from 'react';
import { categories, storageTypes, ingredientNames, ingredientNutrition, ingredientStorage } from '../data.js';

const initialForm = {
  name: '',
  category: '채소',
  amount: '',
  expiryDate: '',
  storage: '냉장'
};

export default function IngredientForm({ onAddIngredient }) {
  const [form, setForm] = useState(initialForm);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  // 검색어 기반 자동완성 (최대 10개)
  const suggestions = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return ingredientNames.filter((n) => n.includes(q)).slice(0, 10);
  }, [query]);

  const handleNameChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setForm((cur) => ({ ...cur, name: value }));
    setOpen(true);
  };

  const handleSelect = (name) => {
    const storageMeta = ingredientStorage[name];
    setForm((cur) => ({
      ...cur,
      name,
      storage: storageMeta?.storage || cur.storage,
    }));
    setQuery(name);
    setOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((cur) => ({ ...cur, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const amount = form.amount.trim();
    const expiryDate = form.expiryDate;
    if (!name || !amount || !expiryDate) return;
    onAddIngredient({ name, category: form.category, amount, expiryDate, storage: form.storage });
    setForm(initialForm);
    setQuery('');
  };

  const nutritionPreview = ingredientNutrition[form.name];

  return (
    <section className="rounded-2xl border border-white bg-white/80 p-5 shadow-soft backdrop-blur md:p-6">
      <div className="mb-6">
        <p className="text-sm font-bold text-mint-700">등록</p>
        <h2 className="text-3xl font-black tracking-tight text-slate-950">식재료 등록</h2>
        <p className="mt-2 leading-7 text-slate-600">
          구매한 식품의 기본 정보를 입력하면 소비기한과 식단 판단 정보로 변환됩니다.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4">
        {/* 식품명 + 자동완성 */}
        <label className="grid gap-2 text-sm font-bold text-slate-700">
          식품명
          {/* onMouseDown으로 클릭을 잡아 onBlur보다 먼저 처리 */}
          <div ref={containerRef} className="relative">
            <input
              name="name"
              value={query}
              onChange={handleNameChange}
              onFocus={() => query.trim() && setOpen(true)}
              placeholder="예: 보리, 떡, 닭가슴살..."
              autoComplete="off"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base font-medium outline-none transition focus:border-mint-500 focus:ring-4 focus:ring-mint-100"
            />
            {open && suggestions.length > 0 && (
              <ul className="absolute z-20 mt-1 max-h-64 w-full overflow-y-auto rounded-2xl border border-slate-100 bg-white shadow-lg">
                {suggestions.map((name) => {
                  const n = ingredientNutrition[name];
                  return (
                    <li
                      key={name}
                      onMouseDown={(e) => {
                        e.preventDefault(); // blur 방지
                        handleSelect(name);
                      }}
                      className="flex cursor-pointer items-center justify-between px-4 py-2.5 text-sm hover:bg-mint-50"
                    >
                      <span className="font-bold text-slate-800">{name}</span>
                      {n && (
                        <span className="ml-2 shrink-0 text-xs text-slate-400">
                          {n.kcal}kcal · 단백질 {n.protein}g
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </label>

        {/* 영양정보 미리보기 */}
        {nutritionPreview && (
          <div className="rounded-2xl border border-mint-100 bg-mint-50 px-4 py-3 text-xs font-bold text-mint-800">
            <span className="mr-3">📊 100g 기준</span>
            <span className="mr-3">{nutritionPreview.kcal}kcal</span>
            <span className="mr-3">단백질 {nutritionPreview.protein}g</span>
            <span className="mr-3">지방 {nutritionPreview.fat}g</span>
            <span>탄수화물 {nutritionPreview.carbs}g</span>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold text-slate-700">
            카테고리
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base font-medium outline-none transition focus:border-mint-500 focus:ring-4 focus:ring-mint-100"
            >
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-bold text-slate-700">
            용량 또는 개수
            <input
              name="amount"
              value={form.amount}
              onChange={handleChange}
              placeholder="예: 200g, 3개"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base font-medium outline-none transition focus:border-mint-500 focus:ring-4 focus:ring-mint-100"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold text-slate-700">
            소비기한 날짜
            <input
              type="date"
              name="expiryDate"
              value={form.expiryDate}
              onChange={handleChange}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base font-medium outline-none transition focus:border-mint-500 focus:ring-4 focus:ring-mint-100"
            />
          </label>
          <label className="grid gap-2 text-sm font-bold text-slate-700">
            보관 방식
            <select
              name="storage"
              value={form.storage}
              onChange={handleChange}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base font-medium outline-none transition focus:border-mint-500 focus:ring-4 focus:ring-mint-100"
            >
              {storageTypes.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
        </div>

        <button
          type="submit"
          className="mt-2 rounded-2xl bg-slate-900 px-5 py-4 text-base font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-ice-200"
        >
          등록하기
        </button>
      </form>
    </section>
  );
}
