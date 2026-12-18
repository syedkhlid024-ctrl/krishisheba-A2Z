import { Phone } from 'lucide-react'

const LINES = [
  { number: '16123', bn: '১৬১২৩', title: 'কৃষি কল সেন্টার', note: 'সকাল ৮টা–রাত ৮টা (শুক্র-শনি বন্ধ)' },
  { number: '333', bn: '৩৩৩', title: 'জাতীয় সেবা হটলাইন', note: '২৪ ঘণ্টা খোলা' }
]

export default function HelplineBanner() {
  return (
    <section aria-label="হেল্পলাইন" className="grid grid-cols-2 gap-3">
      {LINES.map((l) => (
        <a
          key={l.number}
          href={`tel:${l.number}`}
          className="flex flex-col gap-1 rounded-2xl bg-brand-700 p-3 text-white shadow active:scale-[0.98]"
        >
          <span className="flex items-center gap-2 text-sm text-brand-100">
            <Phone size={16} /> এক ট্যাপে কল
          </span>
          <span className="text-3xl font-bold leading-none">{l.bn}</span>
          <span className="text-sm font-semibold">{l.title}</span>
          <span className="text-xs text-brand-100">{l.note}</span>
        </a>
      ))}
    </section>
  )
}
