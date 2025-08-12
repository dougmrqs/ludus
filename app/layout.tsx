import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ludus - Arena of Champions',
  description: 'Enter the arena as a gladiator and prove your worth in combat!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
