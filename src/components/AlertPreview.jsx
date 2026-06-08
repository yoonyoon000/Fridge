import { defaultIngredients } from '../data.js';
import { getDaysLeft } from '../utils.js';
import { ingredientStorage } from '../data.js';

// 소비기한 알림 + 보관 팁을 실제 데이터 기반으로 생성
function generateAlerts(ingredients) {
  const alerts = [];

  // 소비기한 임박 알림 (3일 이하)
  const urgent = [...ingredients]
    .sort((a, b) => getDaysLeft(a.expiryDate) - getDaysLeft(b.expiryDate))
    .filter((i) => getDaysLeft(i.expiryDate) <= 3);

  urgent.slice(0, 2).forEach((item) => {
    const days = getDaysLeft(item.expiryDate);
    if (days <= 0) {
      alerts.push({ type: 'urgent', text: `${item.name}의 소비기한이 오늘까지입니다. 오늘 바로 사용하세요.` });
    } else {
      alerts.push({ type: 'warning', text: `${item.name}의 소비기한이 ${days}일 남았습니다.` });
    }
  });

  // 보관 팁 알림
  const tips = ingredients.filter((i) => ingredientStorage[i.name]?.tip);
  if (tips.length > 0) {
    const pick = tips[Math.floor(Math.random() * tips.length)];
    const tip = ingredientStorage[pick.name]?.tip;
    if (tip) alerts.push({ type: 'tip', text: `[보관 팁] ${pick.name}: ${tip}` });
  }

  // 알림이 부족하면 기본 팁으로 채움
  if (alerts.length === 0) {
    alerts.push({ type: 'tip', text: '소비기한이 임박한 식재료가 없습니다. 잘 관리하고 계세요!' });
  }

  return alerts.slice(0, 3);
}

const ALERT_COLORS = {
  urgent: 'bg-rose-50 border-rose-100 text-rose-800',
  warning: 'bg-orange-50 border-orange-100 text-orange-800',
  tip: 'bg-ice-50 border-ice-100 text-ice-700',
};

const DOT_COLORS = {
  urgent: 'bg-rose-500',
  warning: 'bg-orange-400',
  tip: 'bg-mint-500',
};

export default function AlertPreview() {
  const alerts = generateAlerts(defaultIngredients);

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 md:px-8">
      <div className="mb-8">
        <p className="text-sm font-bold text-mint-700">Notification Preview</p>
        <h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">소비기한 알림 예시</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {alerts.map((alert, index) => (
          <article
            key={index}
            className={`rounded-2xl border p-5 shadow-soft ${ALERT_COLORS[alert.type] || ALERT_COLORS.tip}`}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full bg-white/60 px-3 py-1 text-xs font-black">알림 {index + 1}</span>
              <span className={`h-2.5 w-2.5 rounded-full ${DOT_COLORS[alert.type] || DOT_COLORS.tip}`} />
            </div>
            <p className="text-lg font-black leading-7">{alert.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
