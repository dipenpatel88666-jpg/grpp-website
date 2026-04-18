'use client'
import { useInView } from '@/lib/useInView'

const values = [
  { letter:'R', word:'Reliability',   desc:'Consistent performance and transparency in every project we take on.' },
  { letter:'I', word:'Innovation',    desc:'New ideas are valuable only if they work on your land and your budget.' },
  { letter:'S', word:'Sustainability',desc:'Every plant is designed to cut emissions in a way that can be measured.' },
  { letter:'H', word:'Harmony',       desc:'Safe sites, disciplined work and minimal disruption to communities.' },
  { letter:'I', word:'Integrity',     desc:'We do not over-promise to win a project. Honest expectations, always.' },
]

export function Values() {
  const { ref, inView } = useInView({ threshold: 0.1 })
  return (
    <section className="py-28 px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="mb-14">
          <div className="eyebrow" style={{ opacity:inView?1:0, transform:inView?'none':'translateX(-20px)', transition:'opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1)' }}>
            <span className="eyebrow-bar"/>Our Values
          </div>
          {['R.I.S.H.I — Values', 'That Define Us'].map((line,i)=>(
            <div key={i} className="overflow-hidden">
              <h2 className="font-syne font-extrabold text-ink leading-none"
                style={{ fontSize:'clamp(30px,4.5vw,54px)', display:'block', transform:inView?'translateY(0)':'translateY(100%)', opacity:inView?1:0, transition:`transform .8s ${.1+i*.12}s cubic-bezier(.16,1,.3,1), opacity .8s ${.1+i*.12}s` }}>
                {line}
              </h2>
            </div>
          ))}
          <p className="text-[14px] text-ink-3 leading-relaxed max-w-xl mt-4"
            style={{ opacity:inView?1:0, transition:'opacity .8s .4s' }}>
            They guide how we think, plan, and deliver — shaping choices on site, decisions in the office,
            and the way every project ultimately performs.
          </p>
        </div>

        <div className="grid grid-cols-5 gap-4">
          {values.map((v,i)=>{
            const { ref: vr, inView: vi } = useInView({ threshold:0.2 })
            return (
              <div
                key={i} ref={vr}
                className="group relative overflow-hidden border border-green-100 rounded-2xl p-7 text-center cursor-default"
                style={{ transform:vi?'translateY(0) scale(1)':'translateY(36px) scale(0.92)', opacity:vi?1:0, transition:`transform .65s ${i*.08}s cubic-bezier(.16,1,.3,1), opacity .65s ${i*.08}s` }}
              >
                {/* morph fill */}
                <span className="absolute inset-0 bg-green-600 scale-0 rounded-2xl group-hover:scale-100 transition-transform duration-500"
                  style={{ transitionTimingFunction:'cubic-bezier(.34,1.56,.64,1)' }}/>
                <div className="relative z-10 font-syne font-extrabold text-4xl text-green-600 group-hover:text-white transition-colors duration-300 mb-2">{v.letter}</div>
                <div className="relative z-10 font-semibold text-[12px] text-ink-2 group-hover:text-white transition-colors duration-300 tracking-wide mb-2">{v.word}</div>
                <div className="relative z-10 text-[11px] text-ink-3 group-hover:text-green-100 transition-colors duration-300 leading-relaxed">{v.desc}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
