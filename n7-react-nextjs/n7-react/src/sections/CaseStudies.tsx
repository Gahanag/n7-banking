'use client'
import { useState } from 'react'
import FadeIn from '@/components/FadeIn'

export default function CaseStudies() {
  const [active, setActive] = useState(0)

  return (
    <section id="case-studies" className="py-16 px-8 md:px-20 bg-[#050510]">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-center tracking-tight mb-12">Our Case Studies</h2>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="max-w-2xl mx-auto bg-[#0f0f22] border border-white/07 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-[220px_1fr]">
            <div className="bg-gradient-to-br from-[#0d1a4a] to-[#1a2a6c] min-h-[180px] flex items-center justify-center">
              <div className="grid grid-cols-2 gap-3 p-5">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-12 h-12 border-2 border-[#00e5ff] rounded-lg flex items-center justify-center text-[#00e5ff] text-xl font-bold">✕</div>
                ))}
              </div>
            </div>
            <div className="p-8 flex flex-col">
              <div className="text-[10px] font-bold text-[#00e5ff] uppercase tracking-widest mb-3">GETTING STARTED</div>
              <h3 className="font-display text-xl font-extrabold leading-snug mb-4 tracking-tight">How we help brand reach out to more people</h3>
              <div className="flex items-center gap-2 text-sm text-[#8892a4] mb-6">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#00e5ff] to-[#7c3aed]" />
                Zoomerr
              </div>
              <a href="#" className="mt-auto self-start border border-white/10 text-[#8892a4] text-xs font-bold px-5 py-2 rounded-lg hover:border-[#00e5ff] hover:text-[#00e5ff] transition-all">
                READ MORE
              </a>
            </div>
          </div>

          {/* Nav */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={() => setActive(Math.max(0, active-1))} className="w-9 h-9 rounded-full border border-white/10 text-[#8892a4] hover:border-[#00e5ff] hover:text-[#00e5ff] transition-all">←</button>
            <div className="flex gap-1.5">
              {[0,1,2].map(i => (
                <button key={i} onClick={() => setActive(i)} className={`h-1 rounded-full transition-all ${i === active ? 'bg-[#00e5ff] w-8' : 'bg-white/15 w-6'}`} />
              ))}
            </div>
            <button onClick={() => setActive(Math.min(2, active+1))} className="w-9 h-9 rounded-full border border-white/10 text-[#8892a4] hover:border-[#00e5ff] hover:text-[#00e5ff] transition-all">→</button>
          </div>

          <div className="flex justify-end max-w-2xl mx-auto mt-4">
            <a href="#" className="text-[#8892a4] text-xs font-bold flex items-center gap-1 hover:text-white transition-colors">VIEW ALL →</a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
