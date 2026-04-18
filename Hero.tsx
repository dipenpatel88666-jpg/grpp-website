'use client'
import { useEffect, useRef, useState } from 'react'
import { SolarIllustration } from '@/components/ui/SolarIllustration'

const TAGLINES = [
  'End-to-end Solar EPC, built for reliability.',
  'From land assessment to final commissioning.',
  'Turning land into long-term renewable assets.',
]

export function Hero() {
  const [tagIdx, setTagIdx]     = useState(0)
  const [tagVisible, setVisible] = useState(true)
  const [loaded, setLoaded]     = useState(false)
  const bgRef = useRef<HTMLDivElement>(null)

  // Entry animation
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  // Tagline cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setTagIdx(i => (i + 1) % TAGLINES.length)
        setVisible(true)
      }, 400)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  // Mouse parallax on bg text
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!bgRef.current) return
      const x = (e.clientX / window.innerWidth  - 0.5) * 30
      const y = (e.clientY / window.innerHeight - 0.5) * 15
      bgRef.current.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const titleLines = ['Nischay Se', 'Aatmanirbharta']

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-white px-12 pt-20">

      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(46,125,50,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(46,125,50,0.04) 1px,transparent 1px)',
          backgroundSize: '60px 60px',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 1.5s ease',
        }}
      />

      {/* Floating bg text */}
      <div
        ref={bgRef}
        className="absolute top-1/2 left-1/2 pointer-events-none select-none whitespace-nowrap font-syne font-extrabold"
        style={{
          fontSize: 'clamp(100px,15vw,180px)',
          color: 'transparent',
          WebkitTextStroke: '1px rgba(46,125,50,0.055)',
          transform: 'translate(-50%,-50%)',
          transition: 'transform 0.8s cubic-bezier(.16,1,.3,1)',
          zIndex: 0,
        }}
      >
        SOLAR EPC
      </div>

      {/* Content grid */}
      <div className="relative z-10 grid grid-cols-2 gap-16 items-center max-w-7xl mx-auto w-full">

        {/* LEFT */}
        <div>
          {/* Eyebrow */}
          <div
            className="eyebrow mb-7"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateX(0)' : 'translateX(-20px)',
              transition: 'opacity 0.8s .35s cubic-bezier(.16,1,.3,1), transform 0.8s .35s cubic-bezier(.16,1,.3,1)',
            }}
          >
            <span className="eyebrow-bar" />
            Solar EPC Company in India · Est. 2020
          </div>

          {/* Headline - mask reveal */}
          <h1 className="font-syne mb-6" style={{ fontSize: 'clamp(44px,6vw,78px)', fontWeight: 800, lineHeight: 1.05 }}>
            {titleLines.map((line, i) => (
              <span key={i} className="reveal-mask block">
                <span
                  className={i === 1 ? 'text-green-600' : 'text-ink'}
                  style={{
                    display: 'block',
                    transform: loaded ? 'translateY(0)' : 'translateY(110%)',
                    opacity: loaded ? 1 : 0,
                    transition: `transform 0.9s ${0.45 + i * 0.12}s cubic-bezier(.16,1,.3,1), opacity 0.9s ${0.45 + i * 0.12}s`,
                  }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          {/* Animated tagline */}
          <div className="overflow-hidden h-8 mb-5" style={{ opacity: loaded ? 1 : 0, transition: 'opacity .8s .9s' }}>
            <p
              className="text-base text-ink-3 font-normal leading-relaxed"
              style={{
                transform: tagVisible ? 'translateY(0)' : 'translateY(-100%)',
                opacity: tagVisible ? 1 : 0,
                transition: 'transform 0.45s cubic-bezier(.16,1,.3,1), opacity 0.45s',
              }}
            >
              {TAGLINES[tagIdx]}
            </p>
          </div>

          {/* Description */}
          <p
            className="text-[14px] text-ink-3 leading-relaxed max-w-md mb-9"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.8s .95s cubic-bezier(.16,1,.3,1), transform 0.8s .95s',
            }}
          >
            Rooted in Morbi, Gujarat — delivering renewable energy solutions that are built to last,
            not just to get commissioned.
          </p>

          {/* Buttons */}
          <div
            className="flex gap-4 items-center"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.8s 1.05s cubic-bezier(.16,1,.3,1), transform 0.8s 1.05s',
            }}
          >
            <a
              href="#projects"
              className="relative overflow-hidden px-8 py-3.5 rounded-full bg-green-600 text-white text-sm font-semibold group transition-transform duration-200 hover:scale-[1.02]"
            >
              <span className="absolute inset-0 bg-ink -translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-full"
                style={{ transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }} />
              <span className="relative z-10 flex items-center gap-2">Explore Our Work <span className="group-hover:translate-x-1 transition-transform duration-300">→</span></span>
            </a>
            <a
              href="#contact"
              className="relative overflow-hidden px-7 py-3 rounded-full border-2 border-green-600/30 text-green-600 text-sm font-medium group hover:border-green-600 transition-colors duration-300"
            >
              <span className="absolute inset-0 bg-green-50 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full"
                style={{ transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }} />
              <span className="relative z-10">Free Feasibility Study</span>
            </a>
          </div>
        </div>

        {/* RIGHT — floating illustration */}
        <div
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateX(0)' : 'translateX(50px)',
            transition: 'opacity 0.9s .6s cubic-bezier(.16,1,.3,1), transform 0.9s .6s',
          }}
        >
          <SolarIllustration />
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-12 flex items-center gap-3"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity .8s 1.5s',
        }}
      >
        <div className="relative w-px h-14 bg-green-200 overflow-hidden">
          <div
            className="absolute left-0 w-full bg-green-600"
            style={{
              animation: 'scrollLine 1.8s ease-in-out 1.6s infinite',
              height: '100%',
            }}
          />
        </div>
        <span className="text-[10px] text-ink-3 tracking-[3px] uppercase"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
          Scroll
        </span>
      </div>

      <style jsx>{`
        @keyframes scrollLine {
          0%   { top: -100%; }
          100% { top: 100%; }
        }
      `}</style>
    </section>
  )
}
