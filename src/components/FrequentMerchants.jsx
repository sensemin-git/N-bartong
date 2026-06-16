import { frequentMerchants } from '../data/mockData'

export default function FrequentMerchants() {
  return (
    <section className="mx-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-gray-900 font-bold text-base">자주가는 가맹점</h2>
        <button className="text-baton-primary text-sm font-medium">전체보기</button>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {frequentMerchants.map((merchant) => (
          <button
            key={merchant.id}
            className="flex flex-col items-center gap-1.5 active:scale-90 transition-transform"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm"
              style={{ background: `${merchant.color}15`, border: `1px solid ${merchant.color}20` }}
            >
              {merchant.emoji}
            </div>
            <span className="text-gray-700 text-xs font-medium">{merchant.name}</span>
            <span className="text-gray-400 text-[10px] leading-none">{merchant.visits.replace('이번 달 ', '')}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
