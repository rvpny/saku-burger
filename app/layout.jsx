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
