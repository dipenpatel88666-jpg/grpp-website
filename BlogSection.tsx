'use client'
import { useInView } from '@/lib/useInView'

const posts = [
  {
    date: '13 Apr 2026',
    tag: 'COSTS',
    title: '2MW Solar Power Plant Cost in Gujarat, India 2026',
    excerpt: 'Pricing, ROI, land requirements and installation insights. Everything you need before committing to a 2MW plant.',
    href: '/blogpost/2mw-solar-power-plant-cost',
    accent: 'from-green-100 to-green-200',
  },
  {
    date: '24 Mar 2026',
    tag: 'ROI',
    title: 'How Solar EPC Companies in Gujarat Optimize Industrial ROI',
    excerpt: 'Efficient plant design, turnkey installation, and optimized performance that maximises returns for manufacturers.',
    href: '/blogpost/solar-epc-companies-gujarat-industrial-roi',
    accent: 'from-green-200 to-green-300',
  },
  {
    date: '17 Mar 2026',
    tag: 'AI & TECH',
    title: 'How AI & Smart Monitoring Are Transforming Solar Power Plants',
    excerpt: 'AI systems improving efficiency, reducing downtime and optimizing energy performance across India.',
    href: '/blogpost/ai-smart-monitoring-solar-power-plants',
    accent: 'from-green-100 to-green-200',
  },
  {
    date: '10 Mar 2026',
    tag: 'SAVINGS',
    title: 'How Renewable Energy Solutions Help Businesses Cut Electricity Costs',
    excerpt: 'Practical guide to reducing electricity costs, improving energy efficiency and achieving long-term savings.',
    href: '/blogpost/renewable-energy-solutions-cut-electricity-costs',
    accent: 'from-green-200 to-green-300',
  },
]

export function BlogSection() {
  const { ref, inView } = useInView({ threshold: 0.1 })

  return (
    <section id="blogs" className="py-28 px-12 bg-green-50/30">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div ref={ref} className="flex justify-between items-end mb-14">
          <div>
            <div className="eyebrow"
              style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateX(-20px)', transition: 'opacity .7s cubic-bezier(.16,1,.3,1), transform .7s' }}>
              <span className="eyebrow-bar" />Insights
            </div>
            {['Latest from', 'Our Blog'].map((line, i) => (
              <div key={i} className="overflow-hidden">
                <h2 className="font-syne font-extrabold text-ink leading-none"
                  style={{ fontSize: 'clamp(30px,4.5vw,54px)', display: 'block', transform: inView ? 'translateY(0)' : 'translateY(100%)', opacity: inView ? 1 : 0, transition: `transform .8s ${.1 + i * .12}s cubic-bezier(.16,1,.3,1), opacity .8s ${.1 + i * .12}s` }}>
                  {line}
                </h2>
              </div>
            ))}
          </div>
          <a href="/Blog"
            className="relative overflow-hidden flex items-center gap-2 px-6 py-3 rounded-full border-2 border-green-600/25 text-green-600 text-sm font-semibold group hover:border-green-600 transition-colors duration-300 self-end mb-2"
            style={{ opacity: inView ? 1 : 0, transition: 'opacity .8s .4s' }}>
            <span className="absolute inset-0 bg-green-50 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full"
              style={{ transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }} />
            <span className="relative z-10">View All Posts</span>
            <span className="relative z-10 group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4">
          {posts.map((post, i) => {
            const { ref: pr, inView: pi } = useInView({ threshold: 0.1 })
            return (
              <a
                key={i} href={post.href} ref={pr}
                className="group bg-white border border-green-100 rounded-2xl overflow-hidden cursor-pointer hover:border-green-300 hover:shadow-xl hover:shadow-green-100/50 transition-all duration-400 block"
                style={{ opacity: pi ? 1 : 0, transform: pi ? 'translateY(0)' : 'translateY(28px)', transition: `opacity .7s ${i * .09}s cubic-bezier(.16,1,.3,1), transform .7s ${i * .09}s cubic-bezier(.16,1,.3,1), box-shadow .3s, border-color .3s` }}
              >
                {/* Thumb with zoom */}
                <div className="h-32 overflow-hidden relative">
                  <div className={`w-full h-full bg-gradient-to-br ${post.accent} group-hover:scale-105 transition-transform duration-600`}
                    style={{ transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }}>
                    {/* Panel decoration */}
                    <div className="absolute inset-0 opacity-20"
                      style={{ display: 'grid', gridTemplateColumns: 'repeat(8,1fr)', gridTemplateRows: 'repeat(4,1fr)', gap: '2px', padding: '8px' }}>
                      {Array.from({ length: 32 }).map((_, j) => (
                        <div key={j} className="bg-green-700 rounded-[1px]" />
                      ))}
                    </div>
                  </div>
                  {/* Date badge */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-green-700 text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {post.date}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <div className="text-[10px] font-bold text-green-600 tracking-[2px] mb-3 bg-green-50 inline-block px-2.5 py-1 rounded-full">{post.tag}</div>
                  <h3 className="font-syne font-bold text-[15px] text-ink leading-snug mb-3 group-hover:text-green-700 transition-colors duration-300">{post.title}</h3>
                  <p className="text-[13px] text-ink-3 leading-relaxed">{post.excerpt}</p>
                  <div className="mt-4 flex items-center gap-2 text-green-600 text-[12px] font-semibold group-hover:gap-3 transition-all duration-300">
                    Read More <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
