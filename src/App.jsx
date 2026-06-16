import TopBar from './components/TopBar'
import QRPayButton from './components/QRPayButton'
import RecentPayments from './components/RecentPayments'
import Benefits from './components/Benefits'
import FrequentMerchants from './components/FrequentMerchants'
import BottomNav from './components/BottomNav'

function App() {
  return (
    <div className="relative bg-baton-bg min-h-screen pb-24">
      <TopBar />
      <main className="pt-2">
        <QRPayButton />
        <RecentPayments />
        <Benefits />
        <FrequentMerchants />
      </main>
      <BottomNav />
    </div>
  )
}

export default App
