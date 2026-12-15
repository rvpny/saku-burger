import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import BurgerMark from '@/components/site/BurgerMark'

export default function Footer() {
  return (
    <footer className="border-t-2 border-char bg-char text-bun">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.3fr_.7fr_.7fr_1.1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-md bg-mustard text-char">
                <BurgerMark className="size-5" />
              </span>
              <span className="font-display text-2xl font-bold tracking-wide uppercase">Saku Burger</span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-bun/60">
              Smash burger jujur di Kemang. Daging digiling sendiri, besi selalu panas.
            </p>
            <address className="mt-4 text-sm not-italic leading-relaxed text-bun/60">
              Jl. Kemang Raya No. 8
              <br />
              Jakarta Selatan 12730
            </address>
            <div className="mt-4 flex gap-2">
              {['Instagram', 'TikTok', 'WhatsApp'].map((s) => (
                <a
                  key={s}
                  href={s === 'WhatsApp' ? 'https://wa.me/6281234567890' : 'https://instagram.com'}
                  className="rounded-md border border-bun/20 px-3 py-1.5 text-xs font-medium text-bun/70 transition-colors hover:border-mustard hover:text-mustard"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Jelajah">
            <h3 className="mb-3 font-mono text-[11px] tracking-[0.22em] text-mustard uppercase">Jelajah</h3>
            <ul className="space-y-2 text-sm text-bun/70">
              <li><Link href="/#menu" className="hover:text-mustard">Menu</Link></li>
              <li><Link href="/katalog" className="hover:text-mustard">Katalog</Link></li>
              <li><Link href="/#cerita" className="hover:text-mustard">Cerita</Link></li>
              <li><Link href="/#reservasi" className="hover:text-mustard">Reservasi</Link></li>
            </ul>
          </nav>

          <nav aria-label="Kunjungi">
            <h3 className="mb-3 font-mono text-[11px] tracking-[0.22em] text-mustard uppercase">Kunjungi</h3>
            <ul className="space-y-2 text-sm text-bun/70">
              <li><Link href="/#lokasi" className="hover:text-mustard">Jam buka</Link></li>
              <li><a href="tel:+6281234567890" className="hover:text-mustard">(+62) 812-3456-7890</a></li>
              <li><Link href="/admin" className="hover:text-mustard">Admin panel</Link></li>
              <li><Link href="/checkout" className="hover:text-mustard">Keranjang</Link></li>
            </ul>
          </nav>

          <div>
            <h3 className="mb-3 font-mono text-[11px] tracking-[0.22em] text-mustard uppercase">Surat dari dapur</h3>
            <p className="mb-3 text-sm text-bun/60">Menu baru dan acara panggang, sebulan sekali.</p>
            <form className="flex border-b border-bun/30">
              <label htmlFor="newsletter" className="sr-only">Email</label>
              <input
                id="newsletter"
                type="email"
                required
                placeholder="Email kamu"
                className="min-w-0 flex-1 bg-transparent py-2 text-sm text-bun outline-none placeholder:text-bun/40"
              />
              <button type="submit" aria-label="Kirim" className="px-1 text-mustard hover:text-bun">
                <ArrowRight className="size-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-bun/15 pt-5 font-mono text-[11px] tracking-wide text-bun/40 uppercase">
          <span>© 2026 Saku Burger. Semua hak dilindungi.</span>
          <span>Jakarta, Indonesia · Besi panas, tanpa jalan pintas</span>
        </div>
      </div>
    </footer>
  )
}
