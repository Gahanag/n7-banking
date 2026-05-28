import Navbar from '@/components/Navbar'
import Hero from '@/sections/Hero'
import Marquee from '@/sections/Marquee'
import Solutions from '@/sections/Solutions'
import CloudBanking from '@/sections/CloudBanking'
import Features from '@/sections/Features'
import CTABanner from '@/components/CTABanner'
import DigitalBanking from '@/sections/DigitalBanking'
import Insights from '@/sections/Insights'
import CaseStudies from '@/sections/CaseStudies'
import Footer from '@/sections/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Marquee />
      <Solutions />
      <CloudBanking />
      <Features />
      <CTABanner />
      <DigitalBanking />
      {/* CTA inside digital bg */}
      <div className="bg-[#e8f0fe] pb-20">
        <div className="px-8 md:px-20">
          <div className="max-w-7xl mx-auto bg-[#0a0a1a] rounded-2xl p-10 md:p-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="max-w-md">
              <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight tracking-tight">
                Take the full advantage of going paper-less now.
              </h2>
              <p className="text-[#8892a4] text-sm mt-3">
                N7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations.
              </p>
            </div>
            <div className="flex gap-4 flex-wrap flex-shrink-0">
              <a href="#" className="border border-white/20 text-white text-sm font-semibold px-6 py-3 rounded-md hover:bg-white/05 transition-all">CONTACT US</a>
              <a href="#" className="bg-[#1a56f0] text-white text-sm font-semibold px-6 py-3 rounded-md hover:bg-[#1444d0] transition-all">REQUEST DEMO</a>
            </div>
          </div>
        </div>
      </div>
      <Insights />
      <CaseStudies />
      <CTABanner />
      <Footer />
    </main>
  )
}
