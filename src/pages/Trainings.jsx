import { useState } from 'react'
import { Clock, Wallet, Gift, CalendarDays, ExternalLink, ClipboardList, BadgeCheck, Ban } from 'lucide-react'
import trainings from '../data/trainings.json'
import AgeField from '../components/AgeField.jsx'
import ChecklistModal from '../components/ChecklistModal.jsx'

const EDU = [
  { v: 0, label: 'অষ্টম শ্রেণির নিচে' },
  { v: 8, label: 'অষ্টম শ্রেণি পাস' },
  { v: 10, label: 'এসএসসি / সমমান' },
  { v: 12, label: 'এইচএসসি / সমমান' },
  { v: 16, label: 'স্নাতক বা তার উপরে' }
]
const DOCS = ['জাতীয় পরিচয়পত্র (NID)', 'শিক্ষাগত সনদ', 'পাসপোর্ট সাইজ ছবি', 'জমির খতিয়ান/পর্চা']
const minEdu = (t) => (/ন্যূনতম ৮ম/.test(t.education) ? 8 : 0)
const bn = (n) => n.toLocaleString('bn-BD')

function check(t, age, edu) {
  const a = parseInt(age, 10)
  if (a && (a < t.ageMin || a > t.ageMax)) return `বয়স ${bn(t.ageMin)}–${bn(t.ageMax)} বছর হতে হবে`
  if (edu < minEdu(t)) return 'ন্যূনতম ৮ম শ্রেণি পাস প্রয়োজন'
  return null
}

const Row = ({ Icon, label, text }) => (
  <p className="flex items-start gap-2 text-sm text-slate-700">
    <Icon size={16} className="mt-0.5 shrink-0 text-brand-600" />
    <span><b className="font-semibold">{label}:</b> {text}</span>
  </p>
)

export default function Trainings() {
  const [age, setAge] = useState('23')
  const [edu, setEdu] = useState(10)
  const [modal, setModal] = useState(null)

  const rows = trainings
    .map((t) => ({ t, why: check(t, age, edu) }))
    .sort((x, y) => Number(!!x.why) - Number(!!y.why))

  return (
    <div className="space-y-4">
      <section className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="text-base font-bold text-brand-800">আপনি কোন প্রশিক্ষণের যোগ্য?</h2>
        <AgeField age={age} setAge={setAge} />
        <label className="block">
          <span className="text-sm font-semibold text-slate-700">শিক্ষাগত যোগ্যতা</span>
          <select
            value={edu}
            onChange={(e) => setEdu(Number(e.target.value))}
            className="mt-1 w-full rounded-xl border border-brand-100 bg-white px-3 py-2.5 text-base"
          >
            {EDU.map((e) => <option key={e.v} value={e.v}>{e.label}</option>)}
          </select>
        </label>
      </section>

      {rows.map(({ t, why }) => (
        <article
          key={t.id}
          className={`rounded-2xl border p-4 shadow-sm ${
            why ? 'border-slate-200 bg-slate-50 opacity-80' : 'border-brand-600 bg-white'
          }`}
        >
          {why ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
              <Ban size={14} /> যোগ্য নন — {why}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
              <BadgeCheck size={14} /> আপনি যোগ্য
            </span>
          )}
          <h3 className="mt-2 text-base font-bold leading-snug text-slate-900">{t.title}</h3>
          <p className="mb-2 text-sm text-slate-600">{t.provider}</p>
          <div className="space-y-1">
            <Row Icon={Clock} label="মেয়াদ" text={t.duration} />
            <Row Icon={Wallet} label="ফি" text={t.fee} />
            <Row Icon={Gift} label="সুবিধা" text={t.allowance} />
            <Row Icon={CalendarDays} label="সূচি" text={t.schedule} />
            <p className="pl-6 text-sm text-slate-600">
              যোগ্যতা: বয়স {bn(t.ageMin)}–{bn(t.ageMax)}, {t.education}
            </p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              onClick={() => setModal(t)}
              className="flex items-center gap-1.5 rounded-xl bg-brand-700 px-3 py-2 text-sm font-semibold text-white active:scale-[0.98]"
            >
              <ClipboardList size={16} /> প্রয়োজনীয় কাগজপত্র দেখুন
            </button>
            <a
              href={t.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-xl border border-brand-600 px-3 py-2 text-sm font-semibold text-brand-700"
            >
              <ExternalLink size={16} /> ওয়েবসাইট
            </a>
          </div>
        </article>
      ))}

      {modal && <ChecklistModal title={modal.title} items={DOCS} onClose={() => setModal(null)} />}
    </div>
  )
}
