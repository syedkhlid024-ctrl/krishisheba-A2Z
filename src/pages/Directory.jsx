import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import InstitutionCard from '../components/InstitutionCard.jsx'
import local from '../data/localOffices.json'
import national from '../data/nationalInstitutions.json'

const TABS = [
  { id: 'local', label: 'ঘিওর ও মানিকগঞ্জ', data: local },
  { id: 'national', label: 'সারাদেশের ২৪টি প্রতিষ্ঠান', data: national }
]
const ALL = 'সবগুলো'

export default function Directory() {
  const [tab, setTab] = useState('local')
  const [q, setQ] = useState('')
  const [cat, setCat] = useState(ALL)

  const data = TABS.find((t) => t.id === tab).data
  const cats = useMemo(() => [ALL, ...new Set(data.map((d) => d.category))], [data])

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return data.filter((d) => {
      if (cat !== ALL && d.category !== cat) return false
      if (!s) return true
      return [d.name, d.short, d.services, d.address, d.category, d.upazila, d.contact, d.phone, d.mobile, d.email]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(s)
    })
  }, [data, q, cat])

  const switchTab = (id) => { setTab(id); setCat(ALL); setQ('') }

  return (
    <div className="space-y-3">
      <div role="tablist" className="grid grid-cols-2 gap-1 rounded-2xl bg-brand-100 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => switchTab(t.id)}
            className={`rounded-xl px-2 py-2 text-sm font-semibold leading-tight ${
              tab === t.id ? 'bg-brand-700 text-white shadow' : 'text-brand-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="নাম, সংক্ষিপ্ত নাম (BRRI), সেবা বা ঠিকানা লিখুন"
          aria-label="অফিস খুঁজুন"
          className="w-full rounded-xl border border-brand-100 bg-white py-2.5 pl-10 pr-10 text-base outline-none focus:border-brand-600"
        />
        {q && (
          <button onClick={() => setQ('')} aria-label="মুছুন" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
            <X size={18} />
          </button>
        )}
      </div>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-sm ${
              cat === c ? 'border-brand-700 bg-brand-700 font-semibold text-white' : 'border-brand-100 bg-white text-slate-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="text-sm text-slate-600">{list.length.toLocaleString('bn-BD')}টি ফলাফল</p>

      <div className="space-y-3">
        {list.map((item) => <InstitutionCard key={item.id} item={item} />)}
        {list.length === 0 && (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-slate-600">
            কিছু পাওয়া যায়নি। অন্য শব্দ লিখুন বা "সবগুলো" বেছে নিন।
          </p>
        )}
      </div>
    </div>
  )
}
