import FadeIn from '@/components/FadeIn'
import Button from '@/components/Button'

const services = [
  { icon: '🏦', badge: 'CB7', title: 'Core Banking CB7', desc: 'CB7 helps your financial institution improve the client experience, automate and optimize procedures, improve risk management, increase productivity, and ensure full regulatory compliance.' },
  { icon: '📱', badge: 'N7', title: 'Digital Banking N7', desc: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation specifically designed to help clients.' },
  { icon: '🔌', badge: '', title: 'Open Banking', desc: 'Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools and enhanced credit scoring.' },
  { icon: '📋', badge: 'N7', title: 'Loan Origination System', desc: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation specifically designed to help clients.' },
  { icon: '📊', badge: 'N7', title: 'Loan Management System', desc: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation specifically designed to help clients.' },
  { icon: '🔄', badge: '', title: 'Digital Transformation', desc: 'We help financial institutions navigate the complex landscape of digital transformation, offering end-to-end services from strategy to implementation for sustained growth.' },
]

export default function Solutions() {
  return (
    <section id="solutions" className="py-24 px-8 md:px-20 bg-[#0a0a1a]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-20">
        <FadeIn>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight tracking-tight mb-8">
            All of our solutions are tailor-made for your needs
          </h2>
          <Button variant="outline">REQUEST DEMO</Button>
        </FadeIn>

        <FadeIn delay={150}>
          <div className="grid grid-cols-1 md:grid-cols-2 divide-x divide-y divide-white/07 border border-white/07 rounded-xl overflow-hidden">
            {services.map((s) => (
              <div key={s.title} className="bg-[#0f0f22] p-8 hover:bg-[#12122a] transition-colors group">
                <div className="text-2xl mb-3">{s.icon}</div>
                {s.badge && (
                  <span className="text-[10px] font-bold text-[#00e5ff] border border-[#00e5ff]/30 px-2 py-0.5 rounded-full uppercase tracking-widest mb-3 inline-block">
                    {s.badge}
                  </span>
                )}
                <h3 className="font-display text-base font-bold mb-3">{s.title}</h3>
                <p className="text-[#8892a4] text-xs leading-relaxed mb-5">{s.desc}</p>
                <a href="#" className="text-[#00e5ff] text-xs font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                  LEARN MORE <span>→</span>
                </a>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
