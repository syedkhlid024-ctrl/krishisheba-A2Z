import { useState } from 'react'
import { Sprout, Beef, Fish, Tractor, ClipboardList, ExternalLink, BadgeCheck, Ban } from 'lucide-react'
import loans from '../data/loansAndGrants.json'
import AgeField from '../components/AgeField.jsx'
import ChecklistModal from '../components/ChecklistModal.jsx'

const TYPES = [
  { id: 'crop', label: 'ধান/সবজি', Icon: Sprout },
  { id: 'livestock', label: 'গরু/হাঁস-মুরগি', Icon: Beef },
  { id: 'fish', label: 'মৎস্য', Icon: Fish },
  { id: 'machinery', label: 'যন্ত্রপাতি', Icon: Tractor }
]
const bn = (n) => n.toLocaleString('bn-BD')

function match(l, type, age) {
  const a = parseInt(age, 10)
  if (l.region) return `${l.region} প্রযোজ্য — ঘিওর/মানিকগঞ্জের জন্য নয়`
  if (a && (a < l.ageMin || a > l.ageMax)) return `বয়স ${bn(l.ageMin)}–${bn(l.ageMax)} বছর হতে হবে`
  if (!l.types.includes(type)) return 'এই ধরনের কাজে প্রযোজ্য নয়'
  return null
}

export default function Loans() {
  const [type, setType] = useState('crop')
  const [age, setAge] = useState('23')
  const [modal, setModal] = useState(null)

  const rows = loans
    .map((l) => ({ l, why: match(l, type, age) }))
    .sort((x, y) => Number(!!x.why) - Number(!!y.why))

  return (
    <div className="space-y-4">
      <section className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="text-base font-bold text-brand-800">কোন ঋণ আপনার জন্য?</h2>
        <div>
          <p className="text-sm font-semibold text-slate-700">কী চাষ বা পালন করবেন?</p>
          <div className="mt-1 grid grid-cols-2 gap-2">
            {TYPES.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setType(id)}
                aria-pressed={type === id}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm ${
                  type === id ? 'border-brand-700 bg-brand-700 font-semibold text-white' : 'border-brand-100 bg-white text-slate-700'
                }`}
              >
                <Icon size={18} /> {label}
              </button>
            ))}
          </div>
        </div>
        <AgeField age={age} setAge={setAge} />
      </section>

      {rows.map(({ l, why }) => (
        <article
          key={l.id}
          className={`rounded-2xl border p-4 shadow-sm ${
            why ? 'border-slate-200 bg-slate-50 opacity-80' : 'border-brand-600 bg-white'
          }`}
        >
          {why ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
              <Ban size={14} /> মানানসই নয় — {why}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
              <BadgeCheck size={14} /> আপনার জন্য মানানসই
            </span>
          )}
          <h3 className="mt-2 text-base font-bold text-slate-900">{l.name}</h3>
          <p className="text-sm text-slate-600">{l.provider}</p>
          <p className="mt-1 text-sm text-slate-700"><b>ঋণের পরিমাণ:</b> {l.amount}</p>
          <p className="mt-1 text-sm text-slate-700">{l.note}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              onClick={() => setModal(l)}
              className="flex items-center gap-1.5 rounded-xl bg-brand-700 px-3 py-2 text-sm font-semibold text-white active:scale-[0.98]"
            >
              <ClipboardList size={16} /> কাগজপত্রের চেকলিস্ট
            </button>
            <a
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-xl border border-brand-600 px-3 py-2 text-sm font-semibold text-brand-700"
            >
              <ExternalLink size={16} /> ওয়েবসাইট
            </a>
          </div>
        </article>
      ))}

      {modal && <ChecklistModal title={modal.name} items={modal.docs} onClose={() => setModal(null)} />}
    </div>
  )
}
