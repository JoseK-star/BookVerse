import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { AuthProvider } from '@/lib/auth/context'

export const metadata: Metadata = {
  title: 'BookVerse - Premium Digital Bookstore',
  description: 'Discover and purchase digital and physical books. Preview pages, personalized recommendations, and secure payments via Stripe, PayPal, Flutterwave & Paystack.',
  keywords: 'books, ebooks, digital books, bookstore, read online, Kenya, M-Pesa',
  authors: [{ name: 'BookVerse' }],
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bookverse.app',
    title: 'BookVerse - Premium Digital Bookstore',
    description: 'Discover and purchase digital and physical books with personalized recommendations',
    siteName: 'BookVerse',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0f0f0f',
  colorScheme: 'dark',
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="bg-background text-foreground antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
