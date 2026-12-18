import { useState, useEffect } from 'react'
import { X, CheckSquare, Square } from 'lucide-react'

export default function ChecklistModal({ title, items, onClose }) {
  const [done, setDone] = useState({})
  useEffect(() => {
    const h = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  const count = Object.values(done).filter(Boolean).length

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="প্রয়োজনীয় কাগজপত্র"
        onClick={(e) => e.stopPropagation()}
        className="safe-bottom max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-brand-800">প্রয়োজনীয় কাগজপত্র</h2>
            <p className="text-sm text-slate-600">{title}</p>
          </div>
          <button onClick={onClose} aria-label="বন্ধ করুন" className="rounded-full bg-slate-100 p-2">
            <X size={20} />
          </button>
        </div>

        <ul className="mt-4 space-y-2">
          {items.map((it) => {
            const on = !!done[it]
            return (
              <li key={it}>
                <button
                  onClick={() => setDone({ ...done, [it]: !on })}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left ${
                    on ? 'border-brand-600 bg-brand-50' : 'border-slate-200'
                  }`}
                >
                  {on ? <CheckSquare className="shrink-0 text-brand-700" /> : <Square className="shrink-0 text-slate-400" />}
                  <span className={on ? 'text-slate-500 line-through' : 'text-slate-900'}>{it}</span>
                </button>
              </li>
            )
          })}
        </ul>

        <p className="mt-3 text-sm font-semibold text-brand-700">
          {count.toLocaleString('bn-BD')}/{items.length.toLocaleString('bn-BD')}টি প্রস্তুত
        </p>
        <p className="mt-2 rounded-xl bg-amber2-50 p-3 text-sm text-slate-700">
          আবেদনের আগে সংশ্লিষ্ট অফিসে ফোন করে কাগজপত্রের তালিকা নিশ্চিত করে নিন।
        </p>
      </div>
    </div>
  )
}
