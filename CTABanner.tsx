'use client'
import { useInView } from '@/lib/useInView'

export function CTABanner() {
  const { ref, inView } = useInView({ threshold: 0.25 })

  return (
    <section id="contact" className="px-12 pb-20">
      <div
        ref={ref}
        className="relative overflow-hidden bg-green-600 rounded-3xl py-20 px-14 text-center"
        style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(32px)', transition: 'opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1)' }}
      >
        {/* Floating orbs */}
        <div className="absolute -top-24 -left-16 w-72 h-72 rounded-full border-[60px] border-white/[0.06]"
          style={{ animation: 'orbDrift 9s ease-in-out infinite' }} />
        <div className="absolute -bottom-20 -right-10 w-56 h-56 rounded-full border-[44px] border-white/[0.04]"
          style={{ animation: 'orbDrift 12s ease-in-out infinite reverse' }} />
        <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full border border-white/[0.04] pointer-events-none" />

        {/* Content */}
        <div className="relative z-10">
          <div className="text-[11px] font-bold text-white/55 tracking-[3px] uppercase mb-4">Ready to Start?</div>

          <h2
            className="font-syne font-extrabold text-white leading-none mb-5"
            style={{ fontSize: 'clamp(32px,5vw,60px)', transform: inView ? 'translateY(0)' : 'translateY(24px)', opacity: inView ? 1 : 0, transition: 'transform .8s .15s cubic-bezier(.16,1,.3,1), opacity .8s .15s' }}
          >
            Your Solar Future<br />Starts Here
          </h2>

          <p
            className="text-[15px] text-white/70 max-w-xl mx-auto leading-relaxed mb-10"
            style={{ transform: inView ? 'translateY(0)' : 'translateY(20px)', opacity: inView ? 1 : 0, transition: 'transform .8s .25s cubic-bezier(.16,1,.3,1), opacity .8s .25s' }}
          >
            If you are planning a solar plant and need a partner who treats your project like their own,
            our team is ready to help. Let's explore how a well-designed solar EPC project can secure
            your energy future.
          </p>

          <div
            className="flex justify-center gap-4 flex-wrap"
            style={{ transform: inView ? 'translateY(0)' : 'translateY(20px)', opacity: inView ? 1 : 0, transition: 'transform .8s .35s cubic-bezier(.16,1,.3,1), opacity .8s .35s' }}
          >
            <a
              href="mailto:info@greenrevolutionpowerpark.com"
              className="group relative overflow-hidden bg-white text-green-600 font-bold text-sm px-9 py-3.5 rounded-full transition-transform hover:scale-[1.03] duration-200"
            >
              <span className="absolute inset-0 bg-green-50 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full"
                style={{ transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }} />
              <span className="relative z-10">Contact Us Today</span>
            </a>
            <a
              href="#projects"
              className="group border-2 border-white/40 hover:border-white text-white font-medium text-sm px-8 py-3 rounded-full transition-all duration-300 hover:bg-white/10"
            >
              View All Projects
            </a>
          </div>

          {/* Contact details */}
          <div
            className="mt-12 pt-8 border-t border-white/15 flex justify-center gap-10 flex-wrap"
            style={{ opacity: inView ? 1 : 0, transition: 'opacity .8s .5s' }}
          >
            {[
              { icon: '✉', label: 'info@greenrevolutionpowerpark.com', href: 'mailto:info@greenrevolutionpowerpark.com' },
              { icon: '✆', label: '+91 6352283856',                     href: 'tel:+916352283856' },
              { icon: '⌖', label: 'Morbi, Gujarat — 363641',            href: 'https://maps.google.com' },
            ].map(({ icon, label, href }) => (
              <a key={label} href={href}
                className="flex items-center gap-2.5 text-white/60 hover:text-white text-[13px] transition-colors duration-200">
                <span className="text-white/40 text-xs">{icon}</span>
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes orbDrift {
          0%,100% { transform: translate(0,0); }
          50%      { transform: translate(18px,-22px); }
        }
      `}</style>
    </section>
  )
}
