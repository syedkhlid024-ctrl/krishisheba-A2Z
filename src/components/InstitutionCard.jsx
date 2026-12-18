import { Phone, Mail, Globe, MapPin } from 'lucide-react'

const EMAIL_RE = /[\w.+-]+@[\w-]+\.[\w.-]+/

export default function InstitutionCard({ item }) {
  const dial = item.mobile || item.phone
  const email = item.email || (item.contact && item.contact.match(EMAIL_RE)?.[0])
  const showContact = item.contact && item.contact !== 'ওয়েবসাইট দেখুন'

  return (
    <article className="rounded-2xl border border-brand-100 bg-white p-4 shadow-sm">
      <span className="inline-block rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
        {item.category}
      </span>
      <h3 className="mt-2 text-base font-bold leading-snug text-slate-900">
        {item.name}
        {item.short && <span className="ml-1 text-sm font-medium text-slate-500">({item.short})</span>}
      </h3>
      <p className="mt-1 text-sm text-slate-700">{item.services}</p>
      <p className="mt-2 flex items-start gap-1.5 text-sm text-slate-600">
        <MapPin size={16} className="mt-0.5 shrink-0" /> <span>{item.address}</span>
      </p>
      {showContact && <p className="mt-1 break-words text-sm text-slate-600">{item.contact}</p>}

      <div className="mt-3 flex flex-wrap gap-2">
        {dial && (
          <a href={`tel:${dial}`} className="flex items-center gap-1.5 rounded-xl bg-brand-700 px-3 py-2 text-sm font-semibold text-white active:scale-[0.98]">
            <Phone size={16} /> কল করুন
          </a>
        )}
        {email && (
          <a href={`mailto:${email}`} className="flex items-center gap-1.5 rounded-xl border border-brand-600 px-3 py-2 text-sm font-semibold text-brand-700 active:scale-[0.98]">
            <Mail size={16} /> ইমেইল
          </a>
        )}
        {item.website && (
          <a href={item.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 active:scale-[0.98]">
            <Globe size={16} /> ওয়েবসাইট
          </a>
        )}
      </div>
    </article>
  )
}
