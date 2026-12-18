import { useEffect, useState } from 'react'
import { Plus, Trash2, Download, TrendingUp, TrendingDown, Wallet } from 'lucide-react'

const KEY = 'krishisheba-diary-v1'
const CATS = {
  income: ['ফসল বিক্রি', 'দুধ/ডিম/মাছ বিক্রি', 'ভর্তুকি/প্রণোদনা', 'অন্যান্য আয়'],
  expense: ['বীজ/বাচ্চা', 'সার/খাদ্য', 'সেচ/ওষুধ', 'শ্রম', 'যন্ত্রপাতি', 'অন্যান্য ব্যয়']
}
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
const tk = (n) => `৳ ${Math.round(n).toLocaleString('bn-BD')}`

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
}

export default function FarmDiary() {
  const [list, setList] = useState(load)
  const [type, setType] = useState('expense')
  const [date, setDate] = useState(today())
  const [category, setCategory] = useState(CATS.expense[0])
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [askId, setAskId] = useState(null)
  const [saveErr, setSaveErr] = useState(false)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(list)); setSaveErr(false) } catch { setSaveErr(true) }
  }, [list])

  const pick = (t) => { setType(t); setCategory(CATS[t][0]) }
  const income = list.filter((e) => e.type === 'income').reduce((s, e) => s + e.amount, 0)
  const expense = list.filter((e) => e.type === 'expense').reduce((s, e) => s + e.amount, 0)
  const net = income - expense
  const amt = parseFloat(amount)

  const add = (e) => {
    e.preventDefault()
    if (!(amt > 0)) return
    setList([{ id: Date.now(), date, type, category, amount: amt, note: note.trim() }, ...list])
    setAmount(''); setNote('')
  }

  const exportCsv = () => {
    const q = (v) => `"${String(v).replace(/"/g, '""')}"`
    const rows = [['তারিখ', 'ধরন', 'বিভাগ', 'পরিমাণ (টাকা)', 'নোট'],
      ...list.map((e) => [e.date, e.type === 'income' ? 'আয়' : 'ব্যয়', e.category, e.amount, e.note])]
    const csv = '\uFEFF' + rows.map((r) => r.map(q).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
    const a = document.createElement('a')
    a.href = url; a.download = `khamar-diary-${today()}.csv`
    document.body.appendChild(a); a.click(); a.remove()
    URL.revokeObjectURL(url)
  }

  const sorted = [...list].sort((a, b) => (b.date || '').localeCompare(a.date || '') || b.id - a.id)

  return (
    <div className="space-y-4">
      <section className="grid grid-cols-3 gap-2" aria-label="সারসংক্ষেপ">
        <div className="rounded-2xl bg-white p-3 shadow-sm">
          <TrendingUp size={18} className="text-brand-600" />
          <p className="mt-1 text-xs text-slate-600">মোট আয়</p>
          <p className="text-base font-bold text-brand-700">{tk(income)}</p>
        </div>
        <div className="rounded-2xl bg-white p-3 shadow-sm">
          <TrendingDown size={18} className="text-amber2-700" />
          <p className="mt-1 text-xs text-slate-600">মোট ব্যয়</p>
          <p className="text-base font-bold text-amber2-700">{tk(expense)}</p>
        </div>
        <div className={`rounded-2xl p-3 text-white shadow-sm ${net >= 0 ? 'bg-brand-700' : 'bg-red-700'}`}>
          <Wallet size={18} />
          <p className="mt-1 text-xs opacity-90">{net >= 0 ? 'নিট লাভ' : 'নিট ক্ষতি'}</p>
          <p className="text-base font-bold">{tk(Math.abs(net))}</p>
        </div>
      </section>

      <form onSubmit={add} className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="text-base font-bold text-brand-800">নতুন হিসাব যোগ করুন</h2>
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-brand-100 p-1">
          {[['expense', 'ব্যয়'], ['income', 'আয়']].map(([t, l]) => (
            <button
              key={t}
              type="button"
              onClick={() => pick(t)}
              aria-pressed={type === t}
              className={`rounded-lg py-2 text-sm font-semibold ${type === t ? 'bg-brand-700 text-white' : 'text-brand-800'}`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">তারিখ</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required
              className="mt-1 w-full rounded-xl border border-brand-100 px-3 py-2.5 text-base" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">বিভাগ</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full rounded-xl border border-brand-100 bg-white px-3 py-2.5 text-base">
              {CATS[type].map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
        </div>
        <label className="block">
          <span className="text-sm font-semibold text-slate-700">টাকার পরিমাণ</span>
          <input type="number" inputMode="decimal" min="0" step="any" value={amount} onChange={(e) => setAmount(e.target.value)}
            placeholder="0" required className="mt-1 w-full rounded-xl border border-brand-100 px-3 py-2.5 text-base" />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-slate-700">নোট (ঐচ্ছিক)</span>
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="যেমন: ইউরিয়া ২ বস্তা"
            className="mt-1 w-full rounded-xl border border-brand-100 px-3 py-2.5 text-base" />
        </label>
        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 py-3 font-semibold text-white active:scale-[0.99]">
          <Plus size={18} /> হিসাব যোগ করুন
        </button>
      </form>

      {saveErr && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-red-800">
          ব্রাউজারে হিসাব সংরক্ষণ করা যাচ্ছে না। প্রাইভেট মোড বন্ধ করুন বা স্টোরেজ খালি করুন, নইলে পেজ রিলোডে হিসাব হারাবে।
        </p>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-brand-800">হিসাবের তালিকা ({list.length.toLocaleString('bn-BD')})</h2>
        <button onClick={exportCsv} disabled={!list.length}
          className="flex items-center gap-1.5 rounded-xl border border-brand-600 px-3 py-2 text-sm font-semibold text-brand-700 disabled:opacity-40">
          <Download size={16} /> CSV ডাউনলোড
        </button>
      </div>

      <ul className="space-y-2">
        {sorted.map((e) => (
          <li key={e.id} className="flex items-center gap-3 rounded-2xl border border-brand-100 bg-white p-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900">{e.category}</p>
              <p className="text-xs text-slate-500">{new Date(e.date + 'T00:00').toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              {e.note && <p className="break-words text-sm text-slate-600">{e.note}</p>}
            </div>
            <p className={`shrink-0 text-base font-bold ${e.type === 'income' ? 'text-brand-700' : 'text-amber2-700'}`}>
              {e.type === 'income' ? '+' : '−'}{tk(e.amount)}
            </p>
            {askId === e.id ? (
              <div className="flex shrink-0 gap-1">
                <button onClick={() => { setList(list.filter((x) => x.id !== e.id)); setAskId(null) }}
                  className="rounded-lg bg-red-700 px-2 py-1.5 text-xs font-semibold text-white">মুছুন</button>
                <button onClick={() => setAskId(null)} className="rounded-lg bg-slate-200 px-2 py-1.5 text-xs">না</button>
              </div>
            ) : (
              <button onClick={() => setAskId(e.id)} aria-label="মুছে ফেলুন" className="shrink-0 rounded-lg p-2 text-slate-500">
                <Trash2 size={18} />
              </button>
            )}
          </li>
        ))}
        {!list.length && (
          <li className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-slate-600">
            এখনও কোনো হিসাব নেই। উপরের ফর্মে প্রথম আয় বা ব্যয় যোগ করুন।
          </li>
        )}
      </ul>
      <p className="text-xs text-slate-500">হিসাব শুধু এই ফোনের ব্রাউজারে সংরক্ষিত থাকে। ব্রাউজারের ডেটা মুছলে হিসাব চলে যাবে, তাই মাঝে মাঝে CSV ডাউনলোড করে রাখুন।</p>
    </div>
  )
}
