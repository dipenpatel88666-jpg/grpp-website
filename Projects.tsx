'use client'
import { useInView } from '@/lib/useInView'

const featured = {
  tag: 'FLAGSHIP PROJECT — ONGOING',
  name: '150MW Solar Project — Ludbay',
  loc: 'Ludbay-Dhoro (Nakhtrana), Kutch, Gujarat',
  mw: '207',
  desc: "Gujarat's largest ground-mounted solar installation — managed end-to-end by the GRPP team from land acquisition to commissioning.",
}

const projects = [
  { name: 'Chitrapatang (Kidi)',         mw: '22.4 MW', loc: 'Kidi, Gujarat',             shade: 'from-green-200 to-green-300' },
  { name: 'Ramest Group',                mw: '14 MW',   loc: 'Kavadiya, Halvad, Gujarat',  shade: 'from-green-300 to-green-400' },
  { name: 'Ambani Vitrified Pvt. Ltd',   mw: '4 MW',    loc: 'Miyani, Halvad, Gujarat',    shade: 'from-green-100 to-green-200' },
  { name: 'Italake Ceramic Pvt. Ltd',    mw: '4 MW',    loc: 'Miyani, Halvad, Gujarat',    shade: 'from-green-200 to-green-300' },
  { name: 'Clan Vitrified Pvt. Ltd',     mw: '3.9 MW',  loc: 'Ghanshyamgadh, Gujarat',    shade: 'from-green-300 to-green-400' },
  { name: 'Millennium Vitrified Tiles',  mw: '3.9 MW',  loc: 'Ghanshyamgadh, Gujarat',    shade: 'from-green-100 to-green-200' },
  { name: 'Siyaram Vitrified Pvt. Ltd',  mw: '3 MW',    loc: 'Jamwanthali, Jamnagar',      shade: 'from-green-200 to-green-300' },
  { name: 'Duracon Vitrified Pvt. Ltd',  mw: '3 MW',    loc: 'Miyani, Halvad, Gujarat',    shade: 'from-green-300 to-green-400' },
]

function PanelGrid() {
  return (
    <div className="absolute inset-0 grid p-3 opacity-40" style={{ gridTemplateColumns:'repeat(8,1fr)', gridTemplateRows:'repeat(5,1fr)', gap:'3px' }}>
      {Array.from({length:40}).map((_,i) => (
        <div key={i} className="bg-green-600 rounded-[1px]" />
      ))}
    </div>
  )
}

export function Projects() {
  const { ref: hRef, inView: hInView } = useInView({ threshold: 0.2 })
  const { ref: fRef, inView: fInView } = useInView({ threshold: 0.15 })

  return (
    <section id="projects" className="py-28 px-12 bg-green-50/30">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div ref={hRef} className="mb-14">
          <div className="eyebrow" style={{ opacity:hInView?1:0, transform:hInView?'translateX(0)':'translateX(-20px)', transition:'opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1)' }}>
            <span className="eyebrow-bar"/>Our Portfolio
          </div>
          {['Turning Land into', 'Renewable Assets'].map((line,i)=>(
            <div key={i} className="overflow-hidden">
              <h2 className="font-syne font-extrabold text-ink leading-none"
                style={{ fontSize:'clamp(30px,4.5vw,54px)', display:'block', transform:hInView?'translateY(0)':'translateY(100%)', opacity:hInView?1:0, transition:`transform .8s ${.1+i*.12}s cubic-bezier(.16,1,.3,1), opacity .8s ${.1+i*.12}s` }}>
                {line}
              </h2>
            </div>
          ))}
        </div>

        {/* Featured */}
        <div
          ref={fRef}
          className="group grid grid-cols-2 rounded-2xl overflow-hidden border border-green-200 mb-5 cursor-pointer"
          style={{ opacity:fInView?1:0, transform:fInView?'translateY(0)':'translateY(32px)', transition:'opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1)' }}
        >
          {/* Visual side */}
          <div className="relative bg-green-100 min-h-[240px] flex items-end p-10 overflow-hidden">
            <PanelGrid/>
            <div className="relative z-10">
              <div className="text-[10px] font-bold text-green-600 tracking-[2px] mb-2">{featured.tag}</div>
              <div className="font-syne font-extrabold text-ink text-xl leading-tight">{featured.name}</div>
              <div className="text-sm text-ink-3 mt-1">{featured.loc}</div>
            </div>
          </div>
          {/* Info side — slides in green on hover */}
          <div className="relative overflow-hidden bg-white p-10 flex flex-col justify-center">
            <div className="absolute inset-0 bg-green-600 -translate-x-full group-hover:translate-x-0 transition-transform duration-700"
              style={{ transitionTimingFunction:'cubic-bezier(.16,1,.3,1)' }}/>
            <div className="relative z-10">
              <div className="text-[10px] font-bold text-green-600 group-hover:text-green-200 tracking-[2px] mb-2 transition-colors duration-300">SITE CAPACITY</div>
              <div className="font-syne font-extrabold text-green-600 group-hover:text-white transition-colors duration-300 leading-none" style={{fontSize:'clamp(48px,6vw,72px)'}}>207</div>
              <div className="text-sm text-ink-3 group-hover:text-green-200 transition-colors duration-300 mt-1">MW — Kutch, Gujarat</div>
              <p className="text-[13px] text-ink-3 group-hover:text-green-100 transition-colors duration-300 mt-4 leading-relaxed">{featured.desc}</p>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-4 gap-3">
          {projects.map((p, i) => {
            const { ref, inView } = useInView({ threshold: 0.1 })
            return (
              <div
                key={i} ref={ref}
                className="group rounded-xl overflow-hidden border border-green-100 bg-white cursor-pointer hover:border-green-300 hover:shadow-lg hover:shadow-green-100/50 transition-all duration-300"
                style={{ opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(32px)', transition:`opacity .6s ${i*.07}s cubic-bezier(.16,1,.3,1), transform .6s ${i*.07}s cubic-bezier(.16,1,.3,1), box-shadow .3s, border-color .3s` }}
              >
                <div className={`h-24 bg-gradient-to-br ${p.shade} relative overflow-hidden`}>
                  <div className="absolute inset-0 grid p-2 opacity-30 group-hover:opacity-50 transition-opacity duration-300"
                    style={{ gridTemplateColumns:'repeat(5,1fr)', gridTemplateRows:'repeat(4,1fr)', gap:'2px' }}>
                    {Array.from({length:20}).map((_,j)=><div key={j} className="bg-green-700 rounded-[1px]"/>)}
                  </div>
                  {/* zoom on hover */}
                  <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500"
                    style={{ transitionTimingFunction:'cubic-bezier(.16,1,.3,1)' }}/>
                  <div className="absolute bottom-2 right-2 bg-green-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">{p.mw}</div>
                </div>
                <div className="p-3.5">
                  <div className="font-syne font-bold text-[13px] text-ink mb-1">{p.name}</div>
                  <div className="text-[11px] text-ink-3">{p.loc}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
