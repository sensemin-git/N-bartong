export default function TopBar() {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-baton-bg">
      <div>
        <p className="text-gray-500 text-xs">안녕하세요 👋</p>
        <p className="text-gray-900 font-bold text-base mt-0.5">김바통님</p>
      </div>
      <div className="flex items-center gap-2">
        <button className="relative w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
          <span className="text-lg">🔔</span>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </button>
        <button className="w-10 h-10 rounded-full overflow-hidden shadow-sm">
          <div className="w-full h-full bg-gradient-to-br from-purple-400 to-baton-primary flex items-center justify-center text-white font-bold text-sm">
            김
          </div>
        </button>
      </div>
    </header>
  )
}
