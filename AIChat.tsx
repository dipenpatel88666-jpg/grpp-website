'use client'
import { useState, useRef, useEffect } from 'react'
import { useInView } from '@/lib/useInView'

type Msg = { role: 'user'|'assistant'; content: string }

export function AIChat() {
  const { ref: secRef, inView } = useInView({ threshold: 0.1 })
  const { ref: chatRef, inView: chatIn } = useInView({ threshold: 0.2 })
  const [msgs, setMsgs] = useState<Msg[]>([
    { role:'assistant', content:"Hi! I'm GRPP's solar assistant. Ask me anything about solar plant costs, ROI, feasibility, or sizing for your business." }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:'smooth' }) }, [msgs])

  const send = async () => {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setMsgs(m => [...m, { role:'user', content: userMsg }])
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ messages: [...msgs, { role:'user', content: userMsg }] }),
      })
      const reader = res.body!.getReader()
      const decoder = new TextDecoder()
      let full = ''
      setMsgs(m => [...m, { role:'assistant', content:'' }])
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        full += decoder.decode(value)
        setMsgs(m => {
          const copy = [...m]
          copy[copy.length - 1] = { role:'assistant', content: full }
          return copy
        })
      }
    } catch {
      setMsgs(m => [...m, { role:'assistant', content:"Sorry, I couldn't process that. Please try again." }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-28 px-12 bg-green-50/30">
      <div className="max-w-7xl mx-auto grid grid-cols-2 gap-20 items-center">

        {/* Left */}
        <div ref={secRef}>
          <div className="eyebrow" style={{ opacity:inView?1:0, transform:inView?'none':'translateX(-20px)', transition:'opacity .7s cubic-bezier(.16,1,.3,1), transform .7s' }}>
            <span className="eyebrow-bar"/>AI-Powered
          </div>
          {['Ask Our Solar', 'Expert Anything'].map((line,i)=>(
            <div key={i} className="overflow-hidden">
              <h2 className="font-syne font-extrabold text-ink leading-none"
                style={{ fontSize:'clamp(28px,4vw,50px)', display:'block', transform:inView?'translateY(0)':'translateY(100%)', opacity:inView?1:0, transition:`transform .8s ${.1+i*.12}s cubic-bezier(.16,1,.3,1), opacity .8s ${.1+i*.12}s` }}>
                {line}
              </h2>
            </div>
          ))}
          <p className="text-[14px] text-ink-3 leading-relaxed mt-5 mb-8 max-w-sm"
            style={{ opacity:inView?1:0, transition:'opacity .8s .35s' }}>
            Our Claude-powered assistant answers questions about solar costs, ROI, plant sizing and feasibility — instantly, any time.
          </p>
          <a href="#contact"
            className="inline-flex items-center gap-2 relative overflow-hidden px-7 py-3.5 rounded-full bg-green-600 text-white text-sm font-semibold group transition-transform hover:scale-[1.02]">
            <span className="absolute inset-0 bg-ink -translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-full" style={{transitionTimingFunction:'cubic-bezier(.16,1,.3,1)'}}/>
            <span className="relative z-10">Get a Free Consultation →</span>
          </a>
        </div>

        {/* Chat */}
        <div
          ref={chatRef}
          className="bg-white rounded-2xl overflow-hidden border border-green-100 shadow-xl shadow-green-100/40"
          style={{ opacity:chatIn?1:0, transform:chatIn?'translateX(0)':'translateX(48px)', transition:'opacity .8s .2s cubic-bezier(.16,1,.3,1), transform .8s .2s cubic-bezier(.16,1,.3,1)' }}
        >
          {/* Header */}
          <div className="bg-green-600 px-5 py-4 flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-blink"/>
            <span className="w-2.5 h-2.5 rounded-full bg-white/40"/>
            <span className="font-syne font-bold text-sm text-white flex-1">GRPP Solar Assistant</span>
            <span className="text-[10px] text-white/70 bg-white/15 px-2.5 py-1 rounded-full tracking-wide">Claude AI</span>
          </div>

          {/* Messages */}
          <div className="p-4 flex flex-col gap-3 max-h-80 overflow-y-auto" data-lenis-prevent>
            {msgs.map((m,i) => (
              <div key={i} className={`flex gap-2.5 ${m.role==='user'?'flex-row-reverse':''}`}>
                <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[11px] font-bold ${m.role==='user'?'bg-green-600 text-white':'bg-green-50 text-green-600'}`}>
                  {m.role==='user'?'U':'G'}
                </div>
                <div className={`rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed max-w-[78%] ${m.role==='user'?'bg-green-600 text-white':'bg-green-50/60 border border-green-100 text-ink'}`}>
                  {m.content || (loading && i===msgs.length-1 && (
                    <span className="flex gap-1.5 items-center h-4">
                      {[0,.2,.4].map(d=><span key={d} className="w-2 h-2 rounded-full bg-green-400" style={{animation:`bounce 0.9s ${d}s ease-in-out infinite`}}/>)}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <div ref={endRef}/>
          </div>

          {/* Input */}
          <div className="px-4 py-3 border-t border-green-100 flex gap-2.5 bg-green-50/30">
            <input
              value={input}
              onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>e.key==='Enter'&&send()}
              placeholder="Ask about solar costs, ROI, sizing..."
              className="flex-1 bg-white border border-green-100 rounded-full px-4 py-2 text-[13px] text-ink outline-none focus:border-green-400 transition-colors"
              style={{ cursor:'auto' }}
            />
            <button onClick={send} disabled={loading}
              className="w-9 h-9 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 hover:bg-green-700 transition-all hover:rotate-[45deg] duration-300 disabled:opacity-50">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M1 6.5H12M12 6.5L8 2.5M12 6.5L8 10.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes bounce { 0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)} }
      `}</style>
    </section>
  )
}
