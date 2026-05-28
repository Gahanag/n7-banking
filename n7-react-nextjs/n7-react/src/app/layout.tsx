import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'N7 — The New Foundation of Modern Banking',
  description: 'N7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
