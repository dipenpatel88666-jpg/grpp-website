const items = [
  'Solar EPC India', '207 MW Installed', 'Gujarat & Pan-India',
  'Nischay Se Aatmanirbharta', 'End-to-End EPC', 'Ground Mounted Solar',
  'Turnkey Solutions', 'R.I.S.H.I. Values',
]

export function Marquee() {
  const doubled = [...items, ...items]
  return (
    <div className="overflow-hidden bg-green-600 border-y border-green-700 py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 px-6 font-syne font-bold text-[15px] text-white/90 uppercase tracking-widest">
            {item}
            <span className="w-1.5 h-1.5 rounded-full bg-white/35 flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  )
}
