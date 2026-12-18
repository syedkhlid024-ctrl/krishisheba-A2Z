import { useState } from 'react'
import Loans from './Loans.jsx'
import Calculator from './Calculator.jsx'

export default function LoansAndCalc() {
  const [view, setView] = useState('loans')
  const tabs = [['loans', 'ঋণ ম্যাচার'], ['calc', 'লাভ-ক্ষতি ক্যালকুলেটর']]
  return (
    <div className="space-y-4">
      <div role="tablist" className="grid grid-cols-2 gap-1 rounded-2xl bg-brand-100 p-1">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={view === id}
            onClick={() => setView(id)}
            className={`rounded-xl px-2 py-2 text-sm font-semibold ${view === id ? 'bg-brand-700 text-white shadow' : 'text-brand-800'}`}
          >
            {label}
          </button>
        ))}
      </div>
      {view === 'loans' ? <Loans /> : <Calculator />}
    </div>
  )
}
