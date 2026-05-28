const solutions = ['Core Banking CB7', 'Digital Banking N7', 'Open Banking', 'Loan Origination System', 'Loan Management System', 'Digital Transformation']
const banking = ['About Us', 'Solutions', 'Contact', 'Company', 'Careers', 'Insights', 'Case Studies', 'Brand Center']
const socials = ['LinkedIn', 'X']

const offices = [
  { city: 'London', addr: 'Linkitia Infosystems Ltd – CB7, 78 Main Road Sunningss, TN18 4EP, England, United Kingdom.' },
  { city: 'Dubai', addr: 'Linkitia Infosystems Ltd – CB7 Jumeriah Business, Center 5, Cluster W, Jumeriah Lakes Towers, Dubai, UAE.' },
  { city: 'India', addr: 'Linkitia Infosystems Ltd – CB7 Nirmal, Anand Nagar, Buncidy Road, Pune, Maharashtra, 412045, India.' },
]

export default function Footer() {
  return (
    <footer className="pt-20 pb-10 px-8 md:px-20 bg-[#050510]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-16 mb-16">
          {/* Brand */}
          <div>
            <div className="font-display text-8xl font-black leading-none tracking-[-4px] text-gradient-blue mb-6">N7</div>
            <div className="space-y-5">
              {offices.map(o => (
                <div key={o.city}>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-1">{o.city}</h4>
                  <p className="text-[#4a5568] text-xs leading-relaxed">{o.addr}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-sm font-bold text-white mb-5">Solutions</h4>
            <ul className="space-y-3">
              {solutions.map(s => (
                <li key={s}><a href="#" className="text-[#4a5568] text-xs hover:text-[#8892a4] transition-colors flex items-center gap-2">{s} <span className="text-[10px]">↗</span></a></li>
              ))}
            </ul>
          </div>

          {/* N7 Banking */}
          <div>
            <h4 className="text-sm font-bold text-white mb-5">N7 Banking</h4>
            <ul className="space-y-3">
              {banking.map(b => (
                <li key={b}><a href="#" className="text-[#4a5568] text-xs hover:text-[#8892a4] transition-colors flex items-center gap-2">{b} <span className="text-[10px]">↗</span></a></li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-sm font-bold text-white mb-5">Our Socials</h4>
            <ul className="space-y-3">
              {socials.map(s => (
                <li key={s}><a href="#" className="text-[#4a5568] text-xs hover:text-[#8892a4] transition-colors flex items-center gap-2">{s} <span className="text-[10px]">↗</span></a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/07 pt-6">
          <p className="text-[#4a5568] text-xs leading-relaxed">
            Copyright © 2022 by Linkitia Infosystems Limited — CB7 and N7 by Commercial Branch — Registered under the Companies Act 2006 in England and Wales, Number of Incorporations 12353802
          </p>
        </div>
      </div>
    </footer>
  )
}
