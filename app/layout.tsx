import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Navigation } from '@/components/navigation'
import { VisitorTracker } from '@/components/visitor-tracker'
import { AnalyticsTracker } from '@/components/analytics-tracker'
import { MouseMascot } from '@/components/mouse-mascot'
import { assetPath } from '@/lib/utils'
import { getSiteConfig } from '@/lib/content'

const inter = Inter({ subsets: ['latin'] })

const siteConfig = getSiteConfig()

export const metadata: Metadata = {
  title: siteConfig.site.title,
  description: siteConfig.site.description,
  keywords: siteConfig.site.keywords.split(', '),
  authors: [{ name: siteConfig.author.name }],
  icons: {
    icon: assetPath('/favicon.ico'),
    shortcut: assetPath('/favicon.ico'),
    apple: assetPath('/favicon.ico'),
  },
  openGraph: {
    title: siteConfig.site.title,
    description: siteConfig.site.description,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.site.title,
    description: siteConfig.site.description,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-0E3RMXDRS3"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0E3RMXDRS3');
          `}
        </Script>
        {/* Cloudflare Web Analytics (manual JS snippet; DNS is not proxied, so it cannot be auto-injected) */}
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "23813a1d790145029e70bee815216cde"}'
          strategy="afterInteractive"
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <AnalyticsTracker />
          <MouseMascot />
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1">{children}</main>
            <VisitorTracker />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
