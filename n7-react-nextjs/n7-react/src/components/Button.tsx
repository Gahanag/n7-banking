import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'outline'
  href?: string
  className?: string
  onClick?: () => void
}

export default function Button({ children, variant = 'primary', href = '#', className = '' }: ButtonProps) {
  const base = 'inline-block text-sm font-semibold px-6 py-3 rounded-md transition-all duration-200 cursor-pointer tracking-wide'
  const styles = {
    primary: 'bg-[#1a56f0] text-white hover:bg-[#1444d0] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(26,86,240,0.35)]',
    outline: 'bg-transparent text-white border border-white/20 hover:bg-white/05 hover:border-white/30',
  }
  return (
    <a href={href} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </a>
  )
}
