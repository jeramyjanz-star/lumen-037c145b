import './globals.css'
import { siteConfig } from '@/config/site-config'

export const metadata = {
  title: siteConfig.businessName,
  description: siteConfig.tagline,
  keywords: `${siteConfig.industry}, ${siteConfig.businessName}, ${siteConfig.city}, ${siteConfig.state}`,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
