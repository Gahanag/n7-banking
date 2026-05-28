import FadeIn from '@/components/FadeIn'

const features = [
  'Customizable pricing', 'CRM Activities',
  'Managing accounts and deposits', 'Configuring Non-Banking Requirements',
  'Transaction management', 'Loan default & Management',
  'Network Education', 'Vehicle on premises',
  'Platform (KYC/AML, SWIFT, EMI)', 'Multi-currency Support',
]

const tableRows = [
  ['KYC/AML Integration', 'Enterprise', 'Active', '#22c55e'],
  ['SWIFT Connectivity', 'Enterprise', 'Active', '#22c55e'],
  ['Multi-currency Support', 'Pro', 'Active', '#22c55e'],
  ['Loan Origination', 'Enterprise', 'Active', '#22c55e'],
  ['Digital Onboarding', 'All Plans', 'Active', '#22c55e'],
  ['Open Banking APIs', 'Pro', 'Beta', '#f0c000'],
  ['AI Credit Scoring', 'Enterprise', 'Beta', '#f0c000'],
  ['Regulatory Reporting', 'All Plans', 'Active', '#22c55e'],
  ['Branch Management', 'Enterprise', 'Active', '#22c55e'],
  ['Mobile Banking SDK', 'Pro', 'Active', '#22c55e'],
]

export default function Features() {
  return (
    <section id="features" className="py-24 px-8 md:px-20 bg-[#0a0a1a]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <FadeIn>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight tracking-tight mb-5">
            Run a more efficient, flexible and digitally connected corebanking system
          </h2>
          <p className="text-[#8892a4] text-sm leading-relaxed mb-2">
            N7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations.
          </p>
          <p className="text-white text-sm font-bold mt-8 mb-4">What you get:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map(f => (
              <div key={f} className="flex items-start gap-2 text-[#8892a4] text-xs leading-relaxed">
                <span className="text-[#00e5ff] text-[8px] mt-1 flex-shrink-0">●</span>
                {f}
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <div className="bg-[#0f0f22] border border-white/07 rounded-xl overflow-hidden">
            <div className="grid grid-cols-3 bg-[#12122a] border-b border-white/07">
              {['Feature', 'Plan', 'Status'].map(h => (
                <span key={h} className="px-4 py-3 text-[10px] font-bold text-[#4a5568] uppercase tracking-widest">{h}</span>
              ))}
            </div>
            {tableRows.map(([feat, plan, status, color]) => (
              <div key={feat} className="grid grid-cols-3 border-b border-white/07 last:border-0 hover:bg-[#12122a] transition-colors">
                <span className="px-4 py-2.5 text-[11px] text-[#8892a4]">{feat}</span>
                <span className="px-4 py-2.5 text-[11px] text-[#00e5ff]">{plan}</span>
                <span className="px-4 py-2.5 text-[11px] font-semibold" style={{ color }}>{status}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
