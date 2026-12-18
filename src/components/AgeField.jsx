export default function AgeField({ age, setAge }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">আপনার বয়স</span>
      <input
        type="number"
        inputMode="numeric"
        min="10"
        max="99"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        className="mt-1 w-full rounded-xl border border-brand-100 bg-white px-3 py-2.5 text-base outline-none focus:border-brand-600"
      />
    </label>
  )
}
