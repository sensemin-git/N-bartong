import { recentPayments } from '../data/mockData'

export default function RecentPayments() {
  return (
    <section className="mx-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-gray-900 font-bold text-base">최근 결제</h2>
        <button className="text-baton-primary text-sm font-medium">전체보기</button>
      </div>
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        {recentPayments.map((item, idx) => (
          <div key={item.id}>
            <div className="flex items-center px-4 py-3.5">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mr-3 flex-shrink-0"
                style={{ background: `${item.color}15` }}
              >
                {item.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-900 font-semibold text-sm truncate">{item.name}</p>
                <p className="text-gray-400 text-xs mt-0.5">{item.time} · {item.category}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-900 font-bold text-sm">{item.amount}원</p>
                <p className="text-baton-primary text-xs mt-0.5 font-medium">적립 완료</p>
              </div>
            </div>
            {idx < recentPayments.length - 1 && (
              <div className="h-px bg-gray-50 mx-4" />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
