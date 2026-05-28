import Button from '@/components/Button'
import FadeIn from '@/components/FadeIn'

const trustedLogos = ['SHELLS', 'SmartFinder', 'Zoomerr', 'ArtVenue', 'kontrastr', 'WAVESMARATHON']

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center px-8 md:px-20 pt-24 pb-16 relative overflow-hidden">
      {/* bg glow */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,229,255,0.07)_0%,rgba(124,58,237,0.04)_50%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(26,86,240,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto w-full">
        {/* Left */}
        <FadeIn>
          <h1 className="font-display text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-[-2px] mb-6">
            The new{' '}
            <span className="text-gradient-yellow">foundation</span>
            <br />of modern banking
          </h1>
          <p className="text-[#8892a4] text-base leading-relaxed max-w-md mb-10">
            We drive innovation and growth, provide seamless customer experience and operational excellence
          </p>
          <div className="flex gap-4 flex-wrap">
            <Button variant="primary">REQUEST DEMO</Button>
            <Button variant="outline">CONTACT US</Button>
          </div>

          <div className="mt-16">
            <p className="text-xs text-[#4a5568] uppercase tracking-widest mb-4">Trusted By:</p>
            <div className="flex flex-wrap items-center gap-6">
              {trustedLogos.map(logo => (
                <span key={logo} className="text-[#4a5568] text-sm font-medium hover:text-[#8892a4] transition-colors">{logo}</span>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Right — Bank card mockup */}
        <FadeIn delay={200}>
          <div className="relative flex justify-center items-center">
            <div className="w-full max-w-md aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-[#1a1535] to-[#0d0d2b] flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a56f0]/5 to-transparent" />
              <div className="text-center z-10">
                <div className="text-6xl mb-3">👩‍💼</div>
                <p className="text-[#4a5568] text-sm">N7 Banking Platform</p>
              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -left-4 bg-white rounded-2xl p-4 min-w-[220px] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#e91e8c]" />
                <div>
                  <div className="text-xs font-bold text-gray-800">Toni Kross</div>
                  <div className="text-[10px] text-gray-400">Good Morning</div>
                </div>
                <div className="ml-auto text-sm">🔔</div>
              </div>
              <div className="text-lg font-extrabold text-[#1a56f0] border-2 border-[#1a56f0] rounded px-2 py-0.5 inline-block mb-3">
                $42,295.00 USD
              </div>
              <div className="flex gap-1">
                {['This Day', 'This Week', 'This Month', '6 Month'].map((t, i) => (
                  <span key={t} className={`text-[9px] px-2 py-1 rounded-full ${i === 1 ? 'bg-[#1a56f0] text-white' : 'text-gray-400'}`}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
