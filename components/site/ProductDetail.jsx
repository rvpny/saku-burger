'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Minus, Plus } from 'lucide-react'
import { extras, getProduct, formatRupiah } from '@/lib/data'
import { useShop } from '@/components/ShopProvider'
import BurgerMark from '@/components/site/BurgerMark'

export default function ProductDetail({ id }) {
  const product = getProduct(id)
  const { addToCart, setCartOpen } = useShop()
  const [qty, setQty] = useState(1)
  const [selected, setSelected] = useState([])

  if (!product) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <p className="font-display text-4xl font-extrabold uppercase">Produk tidak ditemukan</p>
        <p className="mt-3 text-smoke">Mungkin sudah habis atau tautannya salah.</p>
        <Link href="/katalog" className="mt-6 inline-block rounded-md border-2 border-char bg-char px-5 py-2.5 text-sm font-bold text-bun">
          Kembali ke katalog
        </Link>
      </section>
    )
  }

  const toggleExtra = (e) => {
    setSelected((s) => (s.find((x) => x.id === e.id) ? s.filter((x) => x.id !== e.id) : [...s, e]))
  }

  const extrasTotal = selected.reduce((s, e) => s + e.price, 0)
  const total = (product.price + extrasTotal) * qty

  const add = () => {
    addToCart(product, qty, selected)
    setCartOpen(true)
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-16">
      <Link href="/katalog" className="inline-flex items-center gap-2 font-mono text-xs tracking-wide text-smoke uppercase hover:text-chili">
        <ArrowLeft className="size-4" /> Kembali ke katalog
      </Link>

      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div>
          <div className="relative grid aspect-[4/3] place-items-center border-2 border-char bg-mustard/25">
            <BurgerMark className="size-32 text-char sm:size-40" />
            <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.2em] text-smoke uppercase">
              No. 05 · {product.category}
            </span>
            <span className="absolute right-4 bottom-4 font-display text-6xl font-extrabold text-char/10 uppercase">
              Saku
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {['Daging segar', 'Besi panas', 'Disusun cepat'].map((t) => (
              <div key={t} className="border-2 border-char bg-paper p-3 text-center font-mono text-[10px] tracking-wide uppercase text-smoke">
                {t}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-char px-2.5 py-1 font-mono text-[9px] font-bold tracking-widest uppercase">{product.tag}</span>
            {product.stock > 0 ? (
              <span className="rounded-full border border-pickle px-2.5 py-1 font-mono text-[9px] font-bold tracking-widest text-pickle uppercase">Stok {product.stock}</span>
            ) : (
              <span className="rounded-full bg-char px-2.5 py-1 font-mono text-[9px] font-bold tracking-widest text-bun uppercase">Habis</span>
            )}
            <span className="font-mono text-[10px] tracking-wide text-smoke uppercase">± {product.kcal} kkal</span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.8rem,6vw,4.6rem)] font-extrabold uppercase leading-none">
            {product.name}
          </h1>
          <p className="mt-2 font-mono text-lg font-medium text-chili">{formatRupiah(product.price)}</p>
          <p className="mt-4 max-w-lg leading-relaxed text-smoke">{product.detail}</p>

          <div className="mt-8">
            <h2 className="mb-3 font-mono text-[11px] tracking-[0.2em] text-smoke uppercase">Tambahan topping</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {extras.map((e) => (
                <label
                  key={e.id}
                  className={`flex cursor-pointer items-center justify-between gap-3 border-2 px-4 py-3 text-sm transition-colors ${
                    selected.find((x) => x.id === e.id)
                      ? 'border-char bg-mustard/30'
                      : 'border-line bg-paper hover:border-char'
                  }`}
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    <input
                      type="checkbox"
                      checked={Boolean(selected.find((x) => x.id === e.id))}
                      onChange={() => toggleExtra(e)}
                      className="size-4 accent-char"
                    />
                    {e.name}
                  </span>
                  <span className="font-mono text-xs text-smoke">+{formatRupiah(e.price)}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t-2 border-char pt-6">
            <div className="inline-flex items-center rounded-md border-2 border-char bg-paper">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Kurangi jumlah" className="grid size-10 place-items-center hover:text-chili">
                <Minus className="size-4" />
              </button>
              <span className="w-8 text-center font-mono font-semibold">{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))} aria-label="Tambah jumlah" className="grid size-10 place-items-center hover:text-chili">
                <Plus className="size-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={add}
              disabled={product.stock === 0}
              className="flex-1 rounded-md border-2 border-char bg-char px-6 py-3.5 text-sm font-bold text-bun shadow-[4px_4px_0_0_var(--color-mustard)] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none sm:min-w-64"
            >
              {product.stock === 0 ? 'Stok habis' : `Tambah ke keranjang · ${formatRupiah(total)}`}
            </button>
          </div>

          <dl className="mt-8 grid gap-2 text-sm">
            <div className="flex justify-between border-b border-line py-2"><dt className="text-smoke">Disajikan</dt><dd className="font-medium">± 8 menit</dd></div>
            <div className="flex justify-between border-b border-line py-2"><dt className="text-smoke">Alergi?</dt><dd className="font-medium">Beri tahu saat pesan</dd></div>
            <div className="flex justify-between py-2"><dt className="text-smoke">Dine-in / bungkus</dt><dd className="font-medium">Tersedia</dd></div>
          </dl>
        </div>
      </div>
    </section>
  )
}
