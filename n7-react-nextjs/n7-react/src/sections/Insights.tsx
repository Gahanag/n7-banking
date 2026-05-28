import FadeIn from '@/components/FadeIn'

const articles = [
  { tag: 'GETTING STARTED', title: 'How to transition from a traditional to a digital bank', date: 'DAVID SILVER · 3/7/2024', large: true },
  { tag: 'GETTING STARTED', title: 'How to transition from a traditional to a digital bank', date: 'DAVID SILVER · 3/1/2024', large: false },
  { tag: 'GETTING STARTED', title: 'How to transition from a traditional to a digital bank', date: 'DAVID SILVER · 1/1/2026', large: false },
]

function XGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 p-6">
      {[1,2,3,4].map(i => (
        <div key={i} className="w-10 h-10 border-2 border-[#00e5ff] rounded-lg flex items-center justify-center text-[#00e5ff] font-bold text-lg">✕</div>
      ))}
    </div>
  )
}

export default function Insights() {
  return (
    <section id="insights" className="py-24 px-8 md:px-20 bg-[#050510]">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="flex justify-between items-start mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold max-w-xs leading-tight tracking-tight">
              Get yourself up-to-speed on all the things happening in fintech
            </h2>
            <div className="flex items-center gap-4">
              <a href="#" className="hidden md:inline-block border border-white/15 text-[#8892a4] text-xs font-bold px-4 py-2 rounded-lg hover:border-[#00e5ff] hover:text-[#00e5ff] transition-all">INSIGHTS</a>
              <a href="#" className="text-[#00e5ff] text-xs font-bold flex items-center gap-1 whitespace-nowrap">READ ALL INSIGHTS →</a>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="bg-[#0f0f22] border border-white/07 rounded-xl overflow-hidden hover:border-white/15 hover:-translate-y-1 transition-all">
                <div className="bg-gradient-to-br from-[#0d1a4a] to-[#1a2a6c] aspect-video flex items-center justify-center">
                  <XGrid />
                </div>
                <div className="p-5">
                  <div className="text-[10px] font-bold text-[#00e5ff] uppercase tracking-widest mb-2">{a.tag}</div>
                  <h4 className="font-display text-sm font-bold leading-snug mb-2">{a.title}</h4>
                  <div className="text-[10px] text-[#4a5568] mb-4">{a.date}</div>
                  <div className="border-t border-white/07 pt-3">
                    <a href="#" className="text-[11px] font-bold text-[#8892a4] border border-white/10 px-3 py-1.5 rounded-md hover:border-[#00e5ff] hover:text-[#00e5ff] transition-all inline-block">
                      READ MORE
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
