'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ShoppingBag, ArrowUpRight } from 'lucide-react'
import { useShop } from '@/components/ShopProvider'
import BurgerMark from '@/components/site/BurgerMark'

const links = [
  { href: '/#menu', label: 'Menu', id: 'menu' },
  { href: '/katalog', label: 'Katalog' },
  { href: '/#cerita', label: 'Cerita', id: 'cerita' },
  { href: '/#lokasi', label: 'Lokasi', id: 'lokasi' },
]

const ticker = [
  'BUKA SETIAP HARI 11.00–23.00',
  'JL. KEMANG RAYA NO. 8, JAKARTA',
  'SMASH BURGER · FRIES · SHAKES',
  'DIGILING SENDIRI TIAP PAGI',
]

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
      <div className="overflow-hidden bg-char py-1.5 text-mustard">
        <div className="marquee-track font-mono text-[11px] tracking-[0.18em] uppercase">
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

      <header className="sticky top-0 z-40 border-b-2 border-char bg-bun/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/#main" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <span className="grid size-10 rotate-[-2deg] place-items-center rounded-md border-2 border-char bg-mustard text-char shadow-[3px_3px_0_0_var(--color-char)]">
              <BurgerMark className="size-6" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-2xl font-extrabold tracking-wide uppercase">Saku</span>
              <span className="block font-mono text-[10px] tracking-[0.28em] text-smoke uppercase">Burger · JKT</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 md:flex" aria-label="Navigasi utama">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l) ? 'true' : undefined}
                className={`px-2 py-1 text-sm font-semibold transition-colors ${
                  isActive(l) ? 'bg-mustard text-char' : 'text-char hover:bg-mustard/40'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/admin"
              className="border-2 border-char px-3 py-1.5 font-mono text-[10px] font-bold tracking-widest uppercase transition-colors hover:bg-char hover:text-bun"
            >
              Admin
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Buka keranjang, ${count} item`}
              className="relative grid size-10 place-items-center rounded-md border-2 border-char bg-paper transition-transform hover:-translate-y-0.5"
            >
              <ShoppingBag className="size-4" />
              {count > 0 && (
                <span className="absolute -top-2 -right-2 grid min-w-[20px] place-items-center rounded-full border-2 border-char bg-mustard px-1 font-mono text-[10px] font-bold text-char">
                  {count}
                </span>
              )}
            </button>
            <Link
              href="/katalog"
              className="hidden items-center gap-1.5 rounded-md border-2 border-char bg-char px-4 py-2.5 text-sm font-bold text-bun shadow-[3px_3px_0_0_var(--color-mustard)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              Pesan <ArrowUpRight className="size-4" />
            </Link>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-md border-2 border-char bg-paper md:hidden"
              aria-expanded={open}
              aria-controls="nav-mobile"
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div id="nav-mobile" className="border-t-2 border-char bg-bun md:hidden">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-line px-5 py-3.5 font-semibold ${
                  isActive(l) ? 'bg-mustard text-char' : ''
                }`}
              >
                {l.label} <span aria-hidden="true" className="font-mono text-xs text-smoke">→</span>
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-line px-5 py-3.5 font-semibold"
            >
              Admin <span aria-hidden="true" className="font-mono text-xs text-smoke">→</span>
            </Link>
            <Link
              href="/katalog"
              onClick={() => setOpen(false)}
              className="m-4 block rounded-md border-2 border-char bg-mustard px-5 py-3 text-center font-bold text-char"
            >
              Pesan Sekarang
            </Link>
          </div>
        )}
      </header>
    </>
  )
}
