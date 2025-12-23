import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MECH Quote Generator',
  description: 'Professional quotation generator for design studio',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}


