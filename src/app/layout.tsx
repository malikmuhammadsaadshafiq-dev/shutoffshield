import type { Metadata } from 'next'
import { Sora } from 'next/font/google'
import './globals.css'

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ShutoffShield - Emergency Utility Assistance Locator',
  description: 'Emergency utility assistance locator that auto-fills applications for low-income households facing imminent shutoffs. Find LIHEAP and local charity programs instantly.',
  keywords: 'utility assistance, LIHEAP, emergency help, shutoff prevention, low income help, energy assistance',
  authors: [{ name: 'ShutoffShield' }],
  openGraph: {
    title: 'ShutoffShield - Emergency Utility Assistance Locator',
    description: 'Auto-fill utility assistance applications in 2 clicks. Prevent shutoffs with emergency LIHEAP matching.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={sora.variable}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${sora.className} bg-[#0F172A] text-slate-50 antialiased min-h-screen`}>
        {children}
      </body>
    </html>
  )
}