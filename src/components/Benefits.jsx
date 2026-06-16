import { benefits } from '../data/mockData'

export default function Benefits() {
  return (
    <section className="mb-4">
      <div className="flex items-center justify-between mb-3 mx-4">
        <h2 className="text-gray-900 font-bold text-base">혜택</h2>
        <button className="text-baton-primary text-sm font-medium">전체보기</button>
      </div>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-1">
        {benefits.map((item) => (
          <div
            key={item.id}
            className="flex-shrink-0 w-44 bg-white rounded-2xl p-4 shadow-sm cursor-pointer active:scale-95 transition-transform"
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                style={{ background: `${item.color}15` }}
              >
                {item.emoji}
              </div>
              <span
                className="text-xs font-bold px-2 py-1 rounded-full text-white"
                style={{ background: item.color }}
              >
                {item.badge}
              </span>
            </div>
            <p className="text-gray-900 font-bold text-sm leading-snug">{item.title}</p>
            <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
            <div
              className="mt-3 text-xs font-semibold py-2 rounded-xl text-center"
              style={{ color: item.color, background: `${item.color}12` }}
            >
              혜택 받기
            </div>
          </div>
        ))}
        {/* More card */}
        <div className="flex-shrink-0 w-36 bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center justify-center gap-2 cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-xl">🎁</div>
          <p className="text-gray-500 text-xs font-medium text-center">더 많은 혜택<br/>확인하기</p>
        </div>
      </div>
    </section>
  )
}
