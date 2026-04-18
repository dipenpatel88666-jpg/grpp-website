'use client'
import { useInView } from '@/lib/useInView'

const services = [
  {
    num: '01', tag: 'TURNKEY',
    title: 'Turnkey Solar EPC Services',
    desc: 'Full responsibility from the first land visit to final commissioning. One team, one point of contact, zero gaps. We take ownership of every decision on site.',
  },
  {
    num: '02', tag: 'ASSESSMENT',
    title: 'Feasibility Study & Site Assessment',
    desc: 'Land shape, soil, sun hours, shading, access and infrastructure reviewed before a single rupee is committed. Good decisions start with clear data.',
  },
  {
    num: '03', tag: 'ENGINEERING',
    title: 'Solar Design & Engineering Services',
    desc: 'Panels, wiring and equipment placed where they capture the most sunlight and stay easy to operate. We design for performance and a healthy performance ratio.',
  },
  {
    num: '04', tag: 'PROCUREMENT',
    title: 'Procurement Services',
    desc: 'We select modules, inverters, structures, cables and parts that match real site conditions — ensuring expected energy output and long service life.',
  },
  {
    num: '05', tag: 'CONSTRUCTION',
    title: 'Construction Management',
    desc: 'Civil work, panel mounting, wiring, transformer pads — managed with discipline and documented safety. Built to specification, on schedule.',
  },
  {
    num: '06', tag: 'O&M',
    title: 'Operations, Monitoring & Support',
    desc: 'SCADA, robotic cleaning, real-time diagnostics, automated reporting. Regular checks and preventive care keep generation levels high, every single day.',
  },
]

function ServiceCard({ s, i }: { s: typeof services[0]; i: number }) {
  const { ref, inView } = useInView({ threshold: 0.15 })
  return (
    <div
      ref={ref}
      className="group relative bg-white overflow-hidden cursor-pointer border-b border-r border-green-100 p-10 transition-colors duration-400 hover:bg-green-50/60"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity .7s ${i * 0.08}s cubic-bezier(.16,1,.3,1), transform .7s ${i * 0.08}s cubic-bezier(.16,1,.3,1), background .4s`,
      }}
    >
      {/* Left border slide */}
      <span className="absolute top-0 left-0 w-[3px] h-0 bg-green-600 group-hover:h-full transition-all duration-500"
        style={{ transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }} />

      {/* Ghost number */}
      <span className="absolute right-4 -top-4 font-syne font-extrabold text-[96px] text-transparent pointer-events-none select-none"
        style={{ WebkitTextStroke: '1px rgba(46,125,50,0.07)', transition: 'transform .5s cubic-bezier(.16,1,.3,1)' }}
        data-ghost>
        {s.num}
      </span>

      <div className="text-[10px] font-bold text-green-600 tracking-[2.5px] mb-4 translate-x-0 group-hover:translate-x-1 transition-transform duration-300">{s.tag}</div>
      <h3 className="font-syne font-bold text-[18px] text-ink mb-3 leading-snug">{s.title}</h3>
      <p className="text-[13px] text-ink-3 leading-relaxed">{s.desc}</p>

      {/* Arrow circle */}
      <div className="mt-6 w-10 h-10 border border-green-200 rounded-full flex items-center justify-center transition-all duration-400 group-hover:bg-green-600 group-hover:border-green-600 group-hover:rotate-[-45deg]">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
            className="text-green-500 group-hover:text-white transition-colors duration-300" />
        </svg>
      </div>
    </div>
  )
}

export function Services() {
  const { ref, inView } = useInView({ threshold: 0.1 })
  return (
    <section id="services" className="py-28 px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-2 gap-16 items-end mb-16">
          <div ref={ref}>
            <div className="eyebrow fade-left" style={{ opacity: inView?1:0, transform: inView?'translateX(0)':'translateX(-20px)', transition: 'opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1)' }}>
              <span className="eyebrow-bar" /> What We Do
            </div>
            {['End-to-End', 'Solar EPC Services'].map((line, i) => (
              <div key={i} className="overflow-hidden">
                <h2 className="font-syne font-extrabold text-ink leading-none"
                  style={{ fontSize: 'clamp(30px,4.5vw,54px)', display:'block', transform: inView?'translateY(0)':'translateY(100%)', opacity: inView?1:0, transition: `transform .8s ${.1+i*.12}s cubic-bezier(.16,1,.3,1), opacity .8s ${.1+i*.12}s` }}>
                  {line}
                </h2>
              </div>
            ))}
          </div>
          <p className="text-[14px] text-ink-3 leading-relaxed fade-up"
            style={{ opacity: inView?1:0, transform: inView?'translateY(0)':'translateY(24px)', transition: 'opacity .8s .3s, transform .8s .3s cubic-bezier(.16,1,.3,1)' }}>
            As a specialised solar plant installation company, we provide services that cover every critical step of a project. Our role is to take ownership — planning, building and resolving challenges so you don't have to.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 border-t border-l border-green-100">
          {services.map((s, i) => <ServiceCard key={i} s={s} i={i} />)}
        </div>
      </div>
    </section>
  )
}
