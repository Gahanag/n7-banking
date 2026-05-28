'use client'
import { useState, useEffect } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`fixed top-0 left-5 right-5 z-50 flex items-center justify-between px-8 h-16 rounded-b-xl border border-white/15 transition-all duration-300 ${scrolled ? 'bg-[#050510]/85 backdrop-blur-xl' : 'bg-transparent'}`}>
        <a href="#" className="font-display text-xl font-extrabold tracking-tight text-white">N7</a>

        <ul className="hidden md:flex items-center gap-8 list-none">
          {[['SOLUTIONS', '#solutions'], ['RESOURCES', '#insights'], ['ABOUT US', '#case-studies']].map(([label, href]) => (
            <li key={label}>
              <a href={href} className="flex items-center gap-1 text-[#8892a4] hover:text-white text-sm font-medium transition-colors">
                {label}
                {label !== 'ABOUT US' && <ChevronDown size={12} className="opacity-60" />}
              </a>
            </li>
          ))}
        </ul>

        <a href="#" className="hidden md:inline-block border border-white/20 text-white text-sm font-medium px-5 py-2 rounded-md hover:bg-white/10 transition-all">
          REQUEST DEMO
        </a>

        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed top-20 left-4 right-4 z-50 bg-[#0a0a1a]/97 backdrop-blur-xl border border-white/15 rounded-xl p-6 flex flex-col gap-4 md:hidden">
          {[['Solutions', '#solutions'], ['Resources', '#insights'], ['About Us', '#case-studies']].map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)} className="text-[#8892a4] text-base py-2 border-b border-white/07">{label}</a>
          ))}
          <a href="#" className="bg-[#1a56f0] text-white text-center py-3 rounded-lg font-semibold mt-2">Request Demo</a>
        </div>
      )}
    </>
  )
}
