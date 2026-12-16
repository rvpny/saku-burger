'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { useShop } from '@/components/ShopProvider'

const links = [
  { href: '/#menu', label: 'Menu', id: 'menu' },
  { href: '/katalog', label: 'Katalog' },
  { href: '/#cerita', label: 'Cerita', id: 'cerita' },
  { href: '/#lokasi', label: 'Lokasi', id: 'lokasi' },
]

const ticker = ['SAKU BURGER · KEMANG · No. 05', 'BUKA 11.00–23.00', 'DIGILING TIAP PAGI · BESI 250°C']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { count, setCartOpen } = useShop()
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    if (!isHome) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((l) => {
      if (!l.id) return
      const el = document.getElementById(l.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [isHome])

  const isActive = (l) => {
    if (l.href === '/katalog') return pathname.startsWith('/katalog') || pathname.startsWith('/produk')
    return isHome && active === l.id
  }

  return (
    <>
      <div className="flex h-[38px] items-center overflow-hidden bg-ink text-mustard">
        <div className="marquee-track font-display text-[18px] tracking-[0.16em] uppercase">
          {[0, 1].map((i) => (
            <div key={i} className="flex shrink-0 items-center">
              {ticker.map((t) => (
                <span key={t} className="flex items-center whitespace-nowrap">
                  <span className="px-4">{t}</span>
                  <span aria-hidden="true">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-40 foil-masthead">
        <div className="mx-auto flex h-[86px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/#main" className="group flex flex-col" onClick={() => setOpen(false)}>
            <span className="font-display text-[48px] leading-[0.8] uppercase">Saku</span>
            <span className="hidden font-mono text-[11px] leading-[1.4] tracking-[0.3em] text-ink uppercase sm:block">
              Smash Burger · JKT
            </span>
          </Link>

          <nav className="hidden items-center gap-[18px] md:flex" aria-label="Navigasi utama">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={isActive(l) ? 'true' : undefined} className="packet-tab">
                {l.label}
              </Link>
            ))}
            <Link href="/admin" className="packet-tab">
              Admin
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Buka keranjang, ${count} item`}
              className="relative rounded-t-lg rounded-b-2xl border-[3px] border-ink bg-paper px-4 py-2.5 font-mono text-[15px] font-medium uppercase shadow-[4px_8px_12px_rgba(28,26,23,0.35)] transition-transform hover:-translate-y-0.5"
            >
              Pocket [{count}]
            </button>

            <button
              type="button"
              className="grid size-9 place-items-center border-[3px] border-ink bg-paper md:hidden"
              aria-expanded={open}
              aria-controls="nav-mobile"
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {open && (
          <div id="nav-mobile" className="border-t-[3px] border-ink bg-foil md:hidden">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-line px-5 py-3.5 font-mono text-xs tracking-[0.14em] uppercase ${
                  isActive(l) ? 'bg-chili text-paper' : ''
                }`}
              >
                {l.label} <span aria-hidden="true">→</span>
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-line px-5 py-3.5 font-mono text-xs tracking-[0.14em] uppercase"
            >
              Admin <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/katalog"
              onClick={() => setOpen(false)}
              className="m-4 block border-[3px] border-ink bg-mustard px-5 py-3 text-center font-mono text-xs font-bold tracking-[0.14em] uppercase"
            >
              Pesan Sekarang
            </Link>
          </div>
        )}
      </header>
    </>
  )
}
