import { useState } from 'react'

const navItems = [
  { id: 'home', label: '홈', icon: '🏠' },
  { id: 'pay', label: '결제', icon: '💳' },
  { id: 'history', label: '내역', icon: '📋' },
  { id: 'benefit', label: '혜택', icon: '🎁' },
  { id: 'my', label: '마이', icon: '👤' },
]

export default function BottomNav() {
  const [active, setActive] = useState('home')

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-gray-100 pb-safe">
      <div className="flex">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`flex-1 flex flex-col items-center py-3 gap-1 transition-colors ${
              active === item.id ? 'text-baton-primary' : 'text-gray-400'
            }`}
          >
            <span className="text-xl leading-none">{item.icon}</span>
            <span className={`text-[10px] font-medium ${active === item.id ? 'text-baton-primary' : 'text-gray-400'}`}>
              {item.label}
            </span>
            {active === item.id && (
              <span className="absolute bottom-0 w-1 h-1 rounded-full bg-baton-primary" />
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}
