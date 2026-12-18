import { useState } from 'react'
import presets from '../data/cropsCalculator.json'

const COSTS = [
  { k: 'seed', label: 'বীজ / বাচ্চা' },
  { k: 'feed', label: 'সার / খাদ্য' },
  { k: 'care', label: 'সেচ / ওষুধ' },
  { k: 'labor', label: 'শ্রম' },
  { k: 'other', label: 'অন্যান্য' }
]
const num = (v) => (Number.isFinite(parseFloat(v)) ? parseFloat(v) : 0)
const tk = (n) => `৳ ${Math.round(n).toLocaleString('bn-BD')}`

function Field({ label, value, onChange, suffix }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <div className="relative mt-1">
        <input
          type="number"
          inputMode="decimal"
          min="0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0"
          className="w-full rounded-xl border border-brand-100 bg-white px-3 py-2.5 pr-14 text-base outline-none focus:border-brand-600"
        />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">{suffix}</span>}
      </div>
    </label>
  )
}

export default function Calculator() {
  const [pid, setPid] = useState('boro')
  const [size, setSize] = useState('')
  const [unit, setUnit] = useState('শতাংশ')
  const [costs, setCosts] = useState({})
  const [yieldQty, setYieldQty] = useState('')
  const [price, setPrice] = useState('')

  const p = presets.find((x) => x.id === pid)
  const isLand = p.basis === 'land'
  const cost = COSTS.reduce((s, c) => s + num(costs[c.k]), 0)
  const revenue = num(yieldQty) * num(price)
  const profit = revenue - cost
  const roi = cost > 0 ? (profit / cost) * 100 : null
  const max = Math.max(cost, revenue, 1)
  const area = isLand && num(size) > 0 ? (unit === 'বিঘা' ? num(size) * 33 : num(size)) : 0

  return (
    <div className="space-y-4">
      <section className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="text-base font-bold text-brand-800">প্রকল্প বেছে নিন</h2>
        <div className="flex flex-wrap gap-2">
          {presets.map((x) => (
            <button
              key={x.id}
              onClick={() => setPid(x.id)}
              aria-pressed={pid === x.id}
              className={`rounded-full border px-3 py-1.5 text-sm ${
                pid === x.id ? 'border-brand-700 bg-brand-700 font-semibold text-white' : 'border-brand-100 bg-white text-slate-700'
              }`}
            >
              {x.name}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-[1fr_auto] items-end gap-2">
          <Field label={isLand ? 'জমি / পুকুরের আকার' : 'গবাদিপশুর সংখ্যা'} value={size} onChange={setSize} suffix={isLand ? '' : 'টি'} />
          {isLand && (
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              aria-label="একক"
              className="rounded-xl border border-brand-100 bg-white px-3 py-2.5 text-base"
            >
              <option>শতাংশ</option>
              <option>বিঘা</option>
            </select>
          )}
        </div>
        {unit === 'বিঘা' && isLand && <p className="text-xs text-slate-500">হিসাবে ১ বিঘা = ৩৩ শতাংশ ধরা হয়েছে (এলাকাভেদে ভিন্ন হতে পারে)।</p>}
      </section>

      <section className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="text-base font-bold text-brand-800">মোট খরচ (টাকা)</h2>
        {COSTS.map((c) => (
          <Field key={c.k} label={c.label} value={costs[c.k] ?? ''} onChange={(v) => setCosts({ ...costs, [c.k]: v })} suffix="৳" />
        ))}
      </section>

      <section className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="text-base font-bold text-brand-800">প্রত্যাশিত আয়</h2>
        <Field label="মোট উৎপাদন" value={yieldQty} onChange={setYieldQty} suffix={p.yieldUnit} />
        <Field label={`প্রতি ${p.yieldUnit} বিক্রয়মূল্য`} value={price} onChange={setPrice} suffix="৳" />
      </section>

      <section aria-live="polite" className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white p-3 shadow-sm">
            <p className="text-sm text-slate-600">মোট খরচ</p>
            <p className="text-xl font-bold text-amber2-700">{tk(cost)}</p>
          </div>
          <div className="rounded-2xl bg-white p-3 shadow-sm">
            <p className="text-sm text-slate-600">প্রত্যাশিত আয়</p>
            <p className="text-xl font-bold text-brand-700">{tk(revenue)}</p>
          </div>
          <div className={`rounded-2xl p-3 text-white shadow-sm ${profit >= 0 ? 'bg-brand-700' : 'bg-red-700'}`}>
            <p className="text-sm opacity-90">{profit >= 0 ? 'নিট লাভ' : 'নিট ক্ষতি'}</p>
            <p className="text-xl font-bold">{tk(Math.abs(profit))}</p>
          </div>
          <div className="rounded-2xl bg-white p-3 shadow-sm">
            <p className="text-sm text-slate-600">ROI</p>
            <p className="text-xl font-bold text-slate-900">
              {roi === null ? '—' : `${roi.toLocaleString('bn-BD', { maximumFractionDigits: 1 })}%`}
            </p>
          </div>
        </div>

        {area > 0 && (
          <p className="rounded-xl bg-brand-50 p-3 text-sm text-slate-700">
            প্রতি শতাংশে {profit >= 0 ? 'লাভ' : 'ক্ষতি'}: <b>{tk(Math.abs(profit) / area)}</b>
          </p>
        )}

        <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-700">খরচ বনাম আয়</p>
          {[['খরচ', cost, 'bg-amber2-500'], ['আয়', revenue, 'bg-brand-600']].map(([l, v, c]) => (
            <div key={l} className="flex items-center gap-2">
              <span className="w-10 text-sm text-slate-600">{l}</span>
              <div className="h-5 flex-1 rounded bg-slate-100">
                <div className={`h-5 rounded ${c}`} style={{ width: `${(v / max) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500">এটি আপনার দেওয়া সংখ্যার ভিত্তিতে আনুমানিক হিসাব। বাস্তব খরচ ও বাজারদর ভিন্ন হতে পারে।</p>
      </section>
    </div>
  )
}
