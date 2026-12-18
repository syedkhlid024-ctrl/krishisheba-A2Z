import { Building2, GraduationCap, Landmark, Calculator, BookOpen, CalendarClock, TriangleAlert } from 'lucide-react'
import HelplineBanner from '../components/HelplineBanner.jsx'

const ACTIONS = [
  { to: 'directory', label: 'কৃষি অফিস খুঁজুন', sub: 'ঘিওর, মানিকগঞ্জ ও জাতীয়', Icon: Building2 },
  { to: 'training', label: 'প্রশিক্ষণ', sub: 'বয়স ও যোগ্যতা অনুযায়ী', Icon: GraduationCap },
  { to: 'loans', label: 'ঋণ ও প্রণোদনা', sub: 'কোন ঋণ আপনার জন্য', Icon: Landmark },
  { to: 'loans', label: 'লাভ-ক্ষতি হিসাব', sub: 'ফসল ও খামার ক্যালকুলেটর', Icon: Calculator },
  { to: 'diary', label: 'খামার ডায়েরি', sub: 'আয়-ব্যয়ের হিসাব রাখুন', Icon: BookOpen }
]

export default function Home({ onNavigate }) {
  return (
    <div className="space-y-5">
      <HelplineBanner />

      <section
        aria-label="প্রশিক্ষণ অনুস্মারক"
        className="rounded-2xl border border-amber2-500/40 bg-amber2-50 p-4"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 rounded-full bg-amber2-500/20 p-2 text-amber2-700">
            <CalendarClock size={22} />
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-amber2-700">আসন্ন প্রশিক্ষণ</p>
            <h2 className="text-lg font-bold leading-snug text-slate-900">
              যুব উন্নয়ন অধিদপ্তরের আবাসিক ব্যাচ — এপ্রিল ২০২৭
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              গবাদিপশু, হাঁস-মুরগি ও মৎস্য চাষ (৩ মাস)। বয়স ১৮–৩৫, ন্যূনতম ৮ম শ্রেণি পাস। ফি মাত্র ১০০ টাকা।
            </p>
            <button
              onClick={() => onNavigate('training')}
              className="mt-3 rounded-xl bg-amber2-500 px-4 py-2 text-sm font-semibold text-slate-900 active:scale-[0.98]"
            >
              বিস্তারিত দেখুন
            </button>
          </div>
        </div>
      </section>

      <section aria-label="দ্রুত কাজ">
        <h2 className="mb-2 text-base font-bold text-brand-800">যা করতে পারেন</h2>
        <div className="grid grid-cols-2 gap-3">
          {ACTIONS.map(({ to, label, sub, Icon }, i) => (
            <button
              key={label}
              onClick={() => onNavigate(to)}
              className={`flex flex-col items-start gap-2 rounded-2xl border border-brand-100 bg-white p-4 text-left shadow-sm active:scale-[0.98] ${
                i === ACTIONS.length - 1 ? 'col-span-2' : ''
              }`}
            >
              <span className="rounded-xl bg-brand-100 p-2 text-brand-700">
                <Icon size={24} />
              </span>
              <span className="text-base font-semibold leading-tight text-slate-900">{label}</span>
              <span className="text-xs text-slate-600">{sub}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="flex gap-3 rounded-2xl border border-amber2-500/40 bg-white p-4">
        <TriangleAlert className="mt-0.5 shrink-0 text-amber2-700" size={20} />
        <p className="text-sm text-slate-700">
          যেকোনো আবেদনের আগে ফোন করে অফিসের সময় ও প্রয়োজনীয় কাগজপত্র জেনে নিন। তথ্য বদলাতে পারে।
        </p>
      </section>
    </div>
  )
}
