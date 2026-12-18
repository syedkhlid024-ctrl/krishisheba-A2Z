import { Home, Building2, GraduationCap, Calculator, BookOpen } from 'lucide-react'

export const TABS = [
  { id: 'home', label: 'হোম', Icon: Home },
  { id: 'directory', label: 'অফিস ডিরেক্টরি', Icon: Building2 },
  { id: 'training', label: 'প্রশিক্ষণ', Icon: GraduationCap },
  { id: 'loans', label: 'ঋণ ও ক্যালকুলেটর', Icon: Calculator },
  { id: 'diary', label: 'খামার ডায়েরি', Icon: BookOpen }
]

export default function Navbar({ active, onChange }) {
  return (
    <nav
      aria-label="প্রধান মেনু"
      className="safe-bottom fixed bottom-0 left-1/2 z-30 w-full max-w-md -translate-x-1/2 border-t border-brand-100 bg-white"
    >
      <ul className="grid grid-cols-5">
        {TABS.map(({ id, label, Icon }) => {
          const on = active === id
          return (
            <li key={id}>
              <button
                onClick={() => onChange(id)}
                aria-current={on ? 'page' : undefined}
                className={`flex w-full flex-col items-center gap-0.5 px-1 py-2 text-[11px] leading-tight ${
                  on ? 'font-semibold text-brand-700' : 'text-slate-500'
                }`}
              >
                <span className={`rounded-full px-3 py-1 ${on ? 'bg-brand-100' : ''}`}>
                  <Icon size={22} strokeWidth={on ? 2.4 : 1.8} />
                </span>
                <span className="text-center">{label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
