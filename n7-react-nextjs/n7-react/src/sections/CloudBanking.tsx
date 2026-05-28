import FadeIn from '@/components/FadeIn'
import Button from '@/components/Button'

export default function CloudBanking() {
  return (
    <section id="cloud-banking" className="py-24 px-8 md:px-20 bg-[#050510]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <FadeIn>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold leading-tight tracking-[-1.5px] mb-5">
            A complete cloud-based core banking.
          </h2>
          <p className="text-[#8892a4] text-sm leading-relaxed mb-8 max-w-md">
            Foster time to market with our cloud-based core banking services.
          </p>
          <div className="flex flex-col gap-3 items-start">
            <Button variant="primary">REQUEST DEMO</Button>
            <a href="#" className="text-[#00e5ff] text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all">LEARN MORE →</a>
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <div className="bg-[#0f0f22] border border-white/07 rounded-2xl p-6">
            {/* AML Dashboard mockup */}
            <div className="bg-white rounded-xl overflow-hidden shadow-2xl">
              <div className="bg-gray-50 px-4 py-3 flex items-center gap-2 border-b border-gray-100">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="text-xs font-bold text-gray-500 ml-2">AML Dashboard</span>
              </div>
              <div className="p-4">
                <div className="flex gap-8 mb-4">
                  <div>
                    <div className="text-3xl font-black text-[#e91e8c]">450</div>
                    <div className="text-[9px] text-gray-400 mt-0.5">Total AML Suspicious Transactions</div>
                  </div>
                  <div>
                    <div className="text-3xl font-black text-[#1a56f0]">3</div>
                    <div className="text-[9px] text-gray-400 mt-0.5">Rules Pending for AML Process</div>
                  </div>
                </div>
                <div className="text-[10px] font-bold text-gray-600 mb-2">Suspicious Transactions as on 10-01-2022</div>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="h-16 bg-gray-50 rounded-lg flex items-end justify-center gap-1 p-2">
                    {[30,50,70,45,60].map((h,i) => (
                      <div key={i} className="w-4 rounded-t" style={{ height: `${h}%`, background: i < 3 ? '#e91e8c' : '#ddd' }} />
                    ))}
                  </div>
                  <div className="h-16 bg-gray-50 rounded-lg flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full" style={{ background: 'conic-gradient(#e91e8c 0deg 180deg, #1a56f0 180deg 280deg, #f0c000 280deg 360deg)' }} />
                  </div>
                </div>
                <div className="text-[10px] font-bold text-gray-600 mb-2">AML Report</div>
                {[['Branch 1','001','01-01','₹45K','#e91e8c'],['Branch 2','002','01-02','₹32K','#1a56f0'],['Branch 3','003','01-03','₹28K','#22c55e']].map(([b,id,d,amt,c]) => (
                  <div key={b} className="flex gap-4 py-1 border-b border-gray-100 text-[9px] text-gray-500">
                    <span className="flex-1">{b}</span><span>{id}</span><span>{d}</span>
                    <span style={{ color: c }} className="font-bold">{amt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
