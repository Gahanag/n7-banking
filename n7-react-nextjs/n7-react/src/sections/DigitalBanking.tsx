import FadeIn from '@/components/FadeIn'
import Button from '@/components/Button'

const transactions = [
  { name: 'To Jin', sub: 'Work', date: '12 Jun 2022', amt: '-$59', pos: false },
  { name: 'From Google', sub: 'Salary', date: '10 Jun 2022', amt: '+$859', pos: true },
  { name: 'To David', sub: 'Work', date: '7 Jun 2022', amt: '-$479', pos: false },
  { name: 'From Google', sub: 'Bonus', date: '10 Jun 2022', amt: '+$859', pos: true },
]

function PhoneMockup() {
  return (
    <div className="w-48 bg-[#111] rounded-[36px] p-3 shadow-[0_40px_80px_rgba(0,0,0,0.3)] border-[6px] border-[#222]">
      <div className="w-16 h-4 bg-[#111] rounded-full mx-auto mb-2" />
      <div className="bg-[#f8f9ff] rounded-3xl p-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#e91e8c]" />
          <div>
            <div className="text-[10px] font-bold text-gray-800">Toni Kross</div>
            <div className="text-[8px] text-gray-400">Good Morning</div>
          </div>
          <span className="ml-auto text-xs">🔔</span>
        </div>
        <div className="text-sm font-black text-[#1a56f0] mb-2">$42,295.00 USD</div>
        <div className="flex justify-around py-2 border-t border-b border-gray-100 mb-2">
          {['💸 Fund\nTransfer', '➕ Add\nMoney', '⋯ More'].map(a => (
            <div key={a} className="text-[8px] text-gray-500 text-center whitespace-pre-line">{a}</div>
          ))}
        </div>
        <div className="text-[9px] font-bold text-gray-800 mb-1">Recent activity</div>
        <div className="flex gap-1 mb-2">
          {['Day','Week','Month'].map((t,i) => (
            <span key={t} className={`text-[8px] px-1.5 py-0.5 rounded-full ${i===1?'bg-[#1a56f0] text-white':'text-gray-400'}`}>{t}</span>
          ))}
        </div>
        {transactions.map(tx => (
          <div key={tx.name+tx.sub} className="flex justify-between items-center py-1 border-b border-gray-100 last:border-0">
            <div>
              <div className="text-[8px] font-medium text-gray-700">{tx.name} · {tx.sub}</div>
              <div className="text-[7px] text-gray-400">{tx.date}</div>
            </div>
            <span className={`text-[8px] font-bold ${tx.pos ? 'text-green-500' : 'text-[#e91e8c]'}`}>{tx.amt}</span>
          </div>
        ))}
        <div className="flex justify-around pt-2 mt-1 border-t border-gray-100">
          {['🏠','💳','⇄','👤'].map(i => <span key={i} className="text-xs">{i}</span>)}
        </div>
      </div>
    </div>
  )
}

export default function DigitalBanking() {
  return (
    <section id="digital" className="py-24 px-8 md:px-20 bg-[#e8f0fe]">
      <FadeIn>
        <h2 className="font-display text-4xl md:text-5xl font-extrabold leading-tight tracking-[-1.5px] text-[#0a0a1a] mb-3">
          Digital banking<br />out-of-the-box
        </h2>
        <p className="text-gray-500 text-sm mb-16 max-w-lg">
          N7 helps your financial institution improve the client experience, automate and optimize procedures.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
        <FadeIn>
          <div className="mb-8">
            <h3 className="font-display text-lg font-bold text-[#0a0a1a] mb-3">Fully compliant with regulatory requirement</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              The governance of risk management with regulators is achieved by our risk management framework that is fully integrated to work with digital bank&apos;s operational risk protocols and procedures.
            </p>
            <ul className="space-y-2">
              {['Pre-Integrated Security System', 'Fully Compliant With Regulatory Requirement', 'Digitally Connected Core'].map(i => (
                <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                  <span className="w-2 h-2 rounded-full bg-[#1a56f0] flex-shrink-0" />{i}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 items-start">
            <Button variant="primary">REQUEST DEMO</Button>
            <a href="#" className="text-[#1a56f0] text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all">LEARN MORE →</a>
          </div>
        </FadeIn>

        <FadeIn delay={150} className="flex justify-center">
          <PhoneMockup />
        </FadeIn>

        <FadeIn delay={300}>
          <div className="mb-8">
            <h3 className="font-display text-lg font-bold text-[#0a0a1a] mb-3">No legacy IT systems</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.
            </p>
            <ul className="space-y-2 mb-8">
              {['Adaptive & Intelligent API monetization', 'Ambient User Experience', 'Cloud-native With lower TCO'].map(i => (
                <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                  <span className="w-2 h-2 rounded-full bg-[#1a56f0] flex-shrink-0" />{i}
                </li>
              ))}
            </ul>
            <h3 className="font-display text-lg font-bold text-[#0a0a1a] mb-3">No traditional branches.</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.
            </p>
            <ul className="space-y-2">
              {['Branchless & Paperless Banking', 'Digital Transformation Capability', 'Optimised, Adaptable and Scalable'].map(i => (
                <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                  <span className="w-2 h-2 rounded-full bg-[#1a56f0] flex-shrink-0" />{i}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
