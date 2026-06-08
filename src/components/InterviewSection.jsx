export default function InterviewSection() {
  return (
    <section className="bg-slate-950 px-5 py-14 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl rounded-2xl border border-white/10 bg-white/10 p-6 shadow-soft backdrop-blur md:p-8">
          <p className="text-sm font-bold text-mint-100">Interview Case</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">정보를 몰라 생기는 손실</h2>
          <p className="mt-6 text-lg leading-9 text-slate-200">
            자취를 시작한 대학생 김OO은 마트에서 두부 한 모를 사왔지만, 개봉 후 물을 갈아줘야 한다는 것을 몰라
            3일 만에 버리게 되었다. 닭가슴살은 냉장 보관 가능일이 이틀임을 몰라 냉장고에 방치했다가 폐기했다.
            식재료에는 소비기한과 보관법이라는 정보가 있었지만, 그 정보는 구매 이후 식생활 판단으로 연결되지 못했다.
          </p>
          <p className="mt-6 rounded-2xl bg-white p-5 text-xl font-black leading-8 text-slate-950">
            투명냉장고는 이 끊어진 정보를 다시 사용자의 판단 앞에 배치한다.
          </p>
          <p className="mt-4 text-sm text-slate-400">
            영양성분 출처: 국가표준식품성분 Database 10개정판 (농촌진흥청) · 식품의약품안전처 가공식품 영양성분 DB
          </p>
        </div>
      </div>
    </section>
  );
}
