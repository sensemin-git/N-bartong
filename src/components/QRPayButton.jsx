import { useState } from 'react'

export default function QRPayButton() {
  const [pressed, setPressed] = useState(false)

  return (
    <div className="mx-4 mb-4">
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #5B4FE9 0%, #8B7FF8 50%, #A78BFA 100%)' }}
      >
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10"
          style={{ background: 'white', transform: 'translate(30%, -30%)' }} />
        <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-10"
          style={{ background: 'white', transform: 'translate(-30%, 30%)' }} />

        <div className="relative px-6 pt-6 pb-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-purple-200 text-xs font-medium mb-0.5">바통페이</p>
              <p className="text-white text-lg font-bold">QR 결제</p>
            </div>
            <div className="bg-white/20 rounded-2xl px-3 py-1.5">
              <span className="text-white text-xs font-medium">잔액 38,500원</span>
            </div>
          </div>

          {/* QR Button */}
          <button
            className={`w-full flex flex-col items-center justify-center py-6 rounded-2xl transition-all duration-150 ${
              pressed ? 'scale-95' : 'scale-100'
            }`}
            style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)' }}
            onMouseDown={() => setPressed(true)}
            onMouseUp={() => setPressed(false)}
            onTouchStart={() => setPressed(true)}
            onTouchEnd={() => setPressed(false)}
          >
            {/* QR Icon */}
            <div className={`w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-3 ${!pressed ? 'qr-btn-pulse' : ''}`}>
              <QRIcon />
            </div>
            <p className="text-white font-bold text-base">QR 코드 열기</p>
            <p className="text-purple-200 text-xs mt-1">터치하면 바로 결제할 수 있어요</p>
          </button>

          {/* Quick actions */}
          <div className="flex gap-2 mt-3">
            {['바코드 결제', '송금', '충전'].map((label) => (
              <button
                key={label}
                className="flex-1 py-2.5 rounded-xl text-white text-xs font-medium"
                style={{ background: 'rgba(255,255,255,0.12)' }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function QRIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      {/* Top-left square */}
      <rect x="4" y="4" width="12" height="12" rx="2" stroke="#5B4FE9" strokeWidth="2.5" fill="none" />
      <rect x="7" y="7" width="6" height="6" rx="1" fill="#5B4FE9" />
      {/* Top-right square */}
      <rect x="20" y="4" width="12" height="12" rx="2" stroke="#5B4FE9" strokeWidth="2.5" fill="none" />
      <rect x="23" y="7" width="6" height="6" rx="1" fill="#5B4FE9" />
      {/* Bottom-left square */}
      <rect x="4" y="20" width="12" height="12" rx="2" stroke="#5B4FE9" strokeWidth="2.5" fill="none" />
      <rect x="7" y="23" width="6" height="6" rx="1" fill="#5B4FE9" />
      {/* Data dots */}
      <rect x="20" y="20" width="3" height="3" rx="0.5" fill="#5B4FE9" />
      <rect x="25" y="20" width="3" height="3" rx="0.5" fill="#5B4FE9" />
      <rect x="29" y="20" width="3" height="3" rx="0.5" fill="#5B4FE9" />
      <rect x="20" y="25" width="3" height="3" rx="0.5" fill="#5B4FE9" />
      <rect x="29" y="25" width="3" height="3" rx="0.5" fill="#5B4FE9" />
      <rect x="20" y="29" width="3" height="3" rx="0.5" fill="#5B4FE9" />
      <rect x="25" y="29" width="3" height="3" rx="0.5" fill="#5B4FE9" />
      <rect x="29" y="29" width="3" height="3" rx="0.5" fill="#5B4FE9" />
    </svg>
  )
}
