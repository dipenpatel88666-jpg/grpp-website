'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

const links = [
  { label: 'Services', href: '#services'  },
  { label: 'Projects', href: '#projects'  },
  { label: 'About Us', href: '#about'     },
  { label: 'Blogs',    href: '#blogs'     },
  { label: 'Careers',  href: '/careers'   },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted]   = useState(false)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50
        flex items-center justify-between
        px-12 transition-all duration-500
        ${scrolled
          ? 'h-14 bg-white/90 backdrop-blur-xl border-b border-green-100 shadow-sm'
          : 'h-16 bg-transparent'}
        ${mounted ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}
      `}
      style={{ transition: 'height .4s cubic-bezier(.16,1,.3,1), background .4s, transform .8s cubic-bezier(.16,1,.3,1) .2s, opacity .8s .2s' }}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 group">
        <div className="relative w-9 h-9 bg-green-600 rounded-lg overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0 bg-green-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
            style={{ transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }}
          />
          {/* Leaf diamond */}
          <div className="relative z-10 w-4 h-4 bg-white" style={{ clipPath: 'polygon(50% 0%,100% 50%,50% 100%,0% 50%)' }} />
        </div>
        <div>
          <div className="font-syne font-extrabold text-sm text-ink tracking-wide leading-none">GRPP</div>
          <div className="text-[9px] text-ink-3 tracking-widest font-medium leading-tight mt-0.5">GREEN REVOLUTION POWER PARK</div>
        </div>
      </Link>

      {/* Links */}
      <div className="hidden md:flex items-center gap-8">
        {links.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="nav-link-item relative text-[13px] text-ink-2 overflow-hidden group"
            style={{ paddingBottom: '2px' }}
          >
            <span className="block transition-transform duration-500 group-hover:-translate-y-full" style={{ transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }}>
              {label}
            </span>
            <span
              className="absolute top-full left-0 text-green-600 font-medium transition-transform duration-500 group-hover:-translate-y-full whitespace-nowrap"
              style={{ transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }}
            >
              {label}
            </span>
          </a>
        ))}
      </div>

      {/* CTA */}
      <a
        href="#contact"
        className="relative overflow-hidden px-6 py-2.5 rounded-full bg-green-600 text-white text-[13px] font-semibold group transition-transform duration-200 hover:scale-105"
      >
        <span
          className="absolute inset-0 bg-ink translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-full"
          style={{ transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }}
        />
        <span className="relative z-10">Contact Us</span>
      </a>
    </nav>
  )
}
