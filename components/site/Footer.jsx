import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="crimp relative border-t-[5px] border-ink bg-foil pt-8">
      <div className="mx-auto max-w-[1440px] px-6 pb-10 md:px-10">
        <div className="grid gap-10 border-b-[3px] border-ink pb-10 md:grid-cols-[1.3fr_.7fr_.7fr_1.1fr]">
          <div>
            <p className="font-display text-[clamp(2.6rem,4vw,3.6rem)] uppercase leading-[0.82]">
              Saku
              <br />
              Burger
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.28em] text-ink-soft">Smash burger · Kemang · No. 05</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              Smash burger jujur di Kemang. Daging digiling sendiri, besi selalu panas.
            </p>
            <address className="mt-4 font-mono text-[11px] not-italic leading-relaxed uppercase tracking-[0.06em] text-ink-soft">
              Jl. Kemang Raya No. 8
              <br />
              Jakarta Selatan 12730
            </address>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Instagram', 'TikTok', 'WhatsApp'].map((s) => (
                <a
                  key={s}
                  href={s === 'WhatsApp' ? 'https://wa.me/6281234567890' : 'https://instagram.com'}
                  className="border-2 border-ink px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] transition-colors hover:bg-mustard"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Jelajah">
            <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-chili">Jelajah</h3>
            <ul className="space-y-2 text-sm text-ink-soft">
              <li><Link href="/#menu" className="hover:text-ink">Menu</Link></li>
              <li><Link href="/katalog" className="hover:text-ink">Katalog</Link></li>
              <li><Link href="/#cerita" className="hover:text-ink">Cerita</Link></li>
              <li><Link href="/#reservasi" className="hover:text-ink">Reservasi</Link></li>
            </ul>
          </nav>

          <nav aria-label="Kunjungi">
            <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-chili">Kunjungi</h3>
            <ul className="space-y-2 text-sm text-ink-soft">
              <li><Link href="/#lokasi" className="hover:text-ink">Jam buka</Link></li>
              <li><a href="tel:+6281234567890" className="hover:text-ink">(+62) 812-3456-7890</a></li>
              <li><Link href="/admin" className="hover:text-ink">Admin panel</Link></li>
              <li><Link href="/checkout" className="hover:text-ink">Keranjang</Link></li>
            </ul>
          </nav>

          <div>
            <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-chili">Surat dari dapur</h3>
            <p className="mb-3 text-sm text-ink-soft">Menu baru dan acara panggang, sebulan sekali.</p>
            <form className="flex items-center gap-2 border-[3px] border-ink bg-paper px-3 py-2">
              <label htmlFor="newsletter" className="sr-only">Email</label>
              <input
                id="newsletter"
                type="email"
                required
                placeholder="Email kamu"
                className="min-w-0 flex-1 bg-transparent font-mono text-xs uppercase outline-none placeholder:text-ink-soft/60"
              />
              <button type="submit" aria-label="Kirim" className="grid size-7 place-items-center border-2 border-ink bg-mustard transition-colors hover:bg-chili hover:text-paper">
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </button>
            </form>
            <div className="barcode mt-6 h-12 text-ink" aria-hidden="true" />
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-ink-soft">05 · 051226 · JKT</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft">
          <span>© 2026 Saku Burger. Semua hak dilindungi.</span>
          <span className="flex items-center gap-3">
            <span>Jakarta, Indonesia</span>
            <span className="stamp rotate-0 border-ink text-ink">UI Demo</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
