import Button from '@/components/Button'
import FadeIn from '@/components/FadeIn'

interface CTABannerProps {
  bgClass?: string
}

export default function CTABanner({ bgClass = '' }: CTABannerProps) {
  return (
    <div className={`px-8 md:px-20 py-10 ${bgClass}`}>
      <FadeIn>
        <div className="max-w-7xl mx-auto border border-white/15 rounded-2xl p-10 md:p-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 bg-[#0f0f22] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(circle,rgba(26,86,240,0.1)_0%,transparent_70%)] pointer-events-none" />
          <div className="max-w-md">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight tracking-tight">
              Take the full advantage of going paper-less now.
            </h2>
            <p className="text-[#8892a4] text-sm mt-3 leading-relaxed">
              N7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations.
            </p>
          </div>
          <div className="flex gap-4 flex-shrink-0 flex-wrap">
            <Button variant="outline">CONTACT US</Button>
            <Button variant="primary">REQUEST DEMO</Button>
          </div>
        </div>
      </FadeIn>
    </div>
  )
}
