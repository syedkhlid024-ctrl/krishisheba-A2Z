import { useState } from 'react'
import { Sprout } from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Directory from './pages/Directory.jsx'
import Trainings from './pages/Trainings.jsx'
import LoansAndCalc from './pages/LoansAndCalc.jsx'
import FarmDiary from './pages/FarmDiary.jsx'

export default function App() {
  const [tab, setTab] = useState('home')

  const pages = {
    home: <Home onNavigate={setTab} />,
    directory: <Directory />,
    training: <Trainings />,
    loans: <LoansAndCalc />,
    diary: <FarmDiary />
  }

  return (
    <div className="mx-auto min-h-screen max-w-md bg-[#f4faf6]">
      <header className="safe-top sticky top-0 z-20 bg-brand-700 text-white shadow">
        <div className="flex items-center gap-2 px-4 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
            <Sprout size={20} />
          </span>
          <div className="leading-tight">
            <h1 className="text-lg font-bold">কৃষিসেবা বাংলা</h1>
            <p className="text-xs text-brand-100">ঘিওর ও মানিকগঞ্জের কৃষকের সহায়ক</p>
          </div>
        </div>
      </header>

      <main className="px-4 pb-28 pt-4">{pages[tab]}</main>

      <Navbar active={tab} onChange={setTab} />
    </div>
  )
}
