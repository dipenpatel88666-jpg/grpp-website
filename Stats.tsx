'use client'
import { useInView } from '@/lib/useInView'
import { useEffect, useState } from 'react'

const stats = [
  { num: 5,   suffix: '+',    label: 'Years of Experience'      },
  { num: 207, suffix: ' MW+', label: 'Total Installed Capacity' },
  { num: 15,  suffix: '+',    label: 'Completed Projects'       },
  { num: 50,  suffix: '+',    label: 'Team Members'             },
]

function CountUp({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = 0
    const step = Math.ceil(target / 40)
    const t = setInterval(() => {
      start = Math.min(start + step, target)
      setVal(start)
      if (start >= target) clearInterval(t)
    }, 30)
    return () => clearInterval(t)
  }, [active, target])
  return <>{val}{suffix}</>
}

export function Stats() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 })
  return (
    <div ref={ref} className="grid grid-cols-4 border-y border-green-100 bg-green-50/40">
      {stats.map(({ num, suffix, label }, i) => (
        <div
          key={i}
          className="group relative overflow-hidden px-6 py-7 text-center border-r border-green-100 last:border-r-0 cursor-default"
          style={{ transitionDelay: `${i * 80}ms` }}
        >
          {/* hover fill */}
          <span className="absolute inset-0 bg-green-50 translate-y-full group-hover:translate-y-0 transition-transform duration-500"
            style={{ transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }} />
          <div
            className="relative font-syne font-extrabold text-green-600 leading-none"
            style={{ fontSize: 'clamp(28px,4vw,44px)' }}
          >
            <CountUp target={num} suffix={suffix} active={inView} />
          </div>
          <div className="relative text-xs text-ink-3 mt-2 tracking-wide font-medium">{label}</div>
          {/* top accent bar */}
          <span
            className="absolute top-0 left-0 h-[3px] bg-green-500 w-0 group-hover:w-full transition-all duration-500"
            style={{ transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }}
          />
        </div>
      ))}
    </div>
  )
}
