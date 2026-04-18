'use client'
import { useInView } from '@/lib/useInView'

const footerLinks = {
  Pages: [
    { label: 'Home',     href: '/'                      },
    { label: 'Projects', href: '/Projects'               },
    { label: 'Services', href: '/solar-epc-services'     },
    { label: 'About Us', href: '/aboutus'                },
    { label: 'Careers',  href: '/careers'                },
    { label: 'Blogs',    href: '/Blog'                   },
    { label: 'FAQs',     href: '/faqs'                   },
    { label: 'Contact',  href: '/Contact'                },
  ],
  Services: [
    { label: 'Turnkey Solar EPC',        href: '/solar-epc-services' },
    { label: 'Feasibility Study',        href: '/solar-epc-services' },
    { label: 'Design & Engineering',     href: '/solar-epc-services' },
    { label: 'Procurement',              href: '/solar-epc-services' },
    { label: 'Construction Management',  href: '/solar-epc-services' },
    { label: 'O&M & Monitoring',         href: '/solar-epc-services' },
  ],
  Contact: [
    { label: 'info@greenrevolutionpowerpark.com', href: 'mailto:info@greenrevolutionpowerpark.com' },
    { label: '+91 6352283856',                    href: 'tel:+916352283856'                        },
    { label: '4th & 5th Floor, Horizon Arcade, Sanala Road, Morbi, Gujarat — 363641', href: '#'   },
  ],
}

export function Footer() {
  const { ref, inView } = useInView({ threshold: 0.1 })

  return (
    <footer ref={ref} className="bg-ink pt-16 pb-8 px-12">
      <div className="max-w-7xl mx-auto">

        {/* Top grid */}
        <div className="grid grid-cols-4 gap-12 mb-14">

          {/* Brand */}
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity .7s cubic-bezier(.16,1,.3,1), transform .7s' }}>
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <div className="w-4 h-4 bg-white" style={{ clipPath: 'polygon(50% 0%,100% 50%,50% 100%,0% 50%)' }} />
              </div>
              <div>
                <div className="font-syne font-extrabold text-sm text-white tracking-wide">GRPP</div>
                <div className="text-[9px] text-white/40 tracking-widest">GREEN REVOLUTION POWER PARK</div>
              </div>
            </div>
            <p className="text-[12px] text-white/40 leading-relaxed mb-5">
              Delivering renewable energy solutions, turning ideas into sustainable realities.
              Rooted in Morbi, Gujarat — working for a cleaner future across India.
            </p>
            {/* Social */}
            <a href="https://x.com/Green_Rev_2020" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 text-[11px] text-white/35 hover:text-white/70 transition-colors duration-200">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.743l7.736-8.851L2.177 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              @Green_Rev_2020
            </a>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([heading, links], colIdx) => (
            <div key={heading}
              style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)', transition: `opacity .7s ${.1 + colIdx * .08}s cubic-bezier(.16,1,.3,1), transform .7s ${.1 + colIdx * .08}s` }}>
              <div className="text-[10px] font-bold text-white/35 tracking-[2.5px] uppercase mb-5">{heading}</div>
              {links.map(({ label, href }) => (
                <a key={label} href={href}
                  className="group flex items-center gap-0 text-[13px] text-white/50 mb-3 hover:text-white transition-colors duration-200 leading-tight">
                  <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300 text-green-400 text-xs">→</span>
                  {label}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.08] pt-6 flex items-center justify-between flex-wrap gap-4"
          style={{ opacity: inView ? 1 : 0, transition: 'opacity .8s .4s' }}>
          <div className="text-[11px] text-white/25">
            © 2026 Green Revolution Powerpark LLP. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Use', 'Solar EPC Company in India'].map(item => (
              <span key={item} className="text-[11px] text-white/25 hover:text-white/50 cursor-pointer transition-colors duration-200">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
