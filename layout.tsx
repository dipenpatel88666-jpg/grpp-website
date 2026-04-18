import type { Metadata } from 'next'
import '../styles/globals.css'
import { SmoothScrollProvider } from '@/components/ui/SmoothScrollProvider'
import { CustomCursor } from '@/components/ui/CustomCursor'

export const metadata: Metadata = {
  title: 'Green Revolution Power Park LLP | Solar EPC Company in India',
  description: 'End-to-end Solar EPC solutions. From land assessment to final commissioning — one team, one responsibility. Rooted in Morbi, Gujarat. Working for a cleaner future across India.',
  keywords: 'Solar EPC Company India, Renewable Energy Gujarat, Ground Mounted Solar, Solar Plant Installation, Solar EPC Contractor India, GRPP',
  openGraph: {
    title: 'Green Revolution Power Park LLP | Solar EPC Company in India',
    description: 'End-to-end Solar EPC solutions built for reliability. 207MW+ installed. Rooted in Morbi, Gujarat.',
    url: 'https://www.greenrevolutionpowerpark.com',
    siteName: 'GRPP',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="lenis">
      <body>
        <CustomCursor />
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
