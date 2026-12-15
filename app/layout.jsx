import './globals.css'
import ShopProvider from '@/components/ShopProvider'
import Toasts from '@/components/site/Toasts'

export const metadata = {
  title: 'Saku Burger — Smash Burger Jujur · Jakarta',
  description:
    'Saku Burger: smash burger di Jakarta. Patty digiling sendiri, dipanggang di atas besi, disusun tanpa drama. Buka setiap hari 11.00–23.00.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <ShopProvider>
          {children}
          <Toasts />
        </ShopProvider>
      </body>
    </html>
  )
}
