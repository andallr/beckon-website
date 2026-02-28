import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans, DM_Mono } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Beckon Recruiting | Clinical & Technical Faculty Placement',
  description: 'Specialized recruiting for clinical and technical professionals in vocational and higher education. We connect exceptional talent with institutions that shape futures.',
  keywords: 'clinical faculty recruiting, technical faculty placement, nursing instructor jobs, allied health faculty, vocational education staffing',
  openGraph: {
    title: 'Beckon Recruiting | Clinical & Technical Faculty Placement',
    description: 'Specialized recruiting for clinical and technical faculty in vocational and higher education.',
    type: 'website',
    url: 'https://beckonrecruiting.com',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@BeckonRecruiting',
  },
  alternates: {
    canonical: 'https://beckonrecruiting.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${cormorant.variable} ${dmSans.variable} ${dmMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
