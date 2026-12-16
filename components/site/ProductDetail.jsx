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
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="font-display text-[2.6rem] uppercase leading-none">Produk tidak ditemukan</p>
        <p className="mt-3 text-ink-soft">Mungkin sudah habis atau tautannya salah.</p>
        <Link href="/katalog" className="mt-6 inline-block border-[3px] border-ink bg-ink px-5 py-2.5 text-sm font-bold uppercase text-paper">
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
    <section className="mx-auto max-w-[1440px] px-6 py-10 md:px-10 md:py-16">
      <Link href="/katalog" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft hover:text-chili">
        <ArrowLeft className="size-4" /> Kembali ke katalog
      </Link>

      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div>
          <div className="packet crimp relative grid aspect-[4/3] place-items-center p-8">
            <div className="absolute inset-x-6 top-8 flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
              <span>No. 05 · {product.category}</span>
              <span>Batch 051226</span>
            </div>
            <BurgerMark className="size-32 text-ink sm:size-40" />
            <p className="absolute right-6 bottom-10 font-display text-[3.6rem] uppercase leading-none text-ink/10">Saku</p>
            <span className="stamp stamp-double absolute bottom-8 left-6 bg-paper">{product.tag}</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {['Daging segar', 'Besi panas', 'Disusun cepat'].map((t) => (
              <div key={t} className="border-[3px] border-ink bg-paper p-3 text-center font-mono text-[10px] uppercase tracking-wide text-ink-soft">
                {t}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="stamp">{product.tag}</span>
            {product.stock > 0 ? (
              <span className="border-2 border-pickle px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-widest text-pickle">Stok {product.stock}</span>
            ) : (
              <span className="border-2 border-ink bg-ink px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-widest text-paper">Habis</span>
            )}
            <span className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">± {product.kcal} kkal</span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.8rem,6vw,4.8rem)] uppercase leading-[0.86]">
            {product.name}
          </h1>
          <p className="mt-2 inline-block border-[3px] border-ink bg-paper px-3 py-1 font-mono text-lg font-bold text-chili">{formatRupiah(product.price)}</p>
          <p className="mt-4 max-w-lg leading-relaxed text-ink-soft">{product.detail}</p>

          <div className="mt-8">
            <h2 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">Tambahan topping</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {extras.map((e) => (
                <label
                  key={e.id}
                  className={`flex cursor-pointer items-center justify-between gap-3 border-[3px] px-4 py-3 text-sm transition-colors ${
                    selected.find((x) => x.id === e.id)
                      ? 'border-ink bg-mustard/40'
                      : 'border-line bg-paper hover:border-ink'
                  }`}
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    <input
                      type="checkbox"
                      checked={Boolean(selected.find((x) => x.id === e.id))}
                      onChange={() => toggleExtra(e)}
                      className="size-4 accent-ink"
                    />
                    {e.name}
                  </span>
                  <span className="font-mono text-xs text-ink-soft">+{formatRupiah(e.price)}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t-[3px] border-ink pt-6">
            <div className="inline-flex items-center border-[3px] border-ink bg-paper">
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
              className="packet-cta flex-1 justify-center disabled:cursor-not-allowed disabled:opacity-40 sm:min-w-64 sm:flex-none"
            >
              {product.stock === 0 ? 'Stok habis' : `Tambah · ${formatRupiah(total)}`}
            </button>
          </div>

          <dl className="mt-8 grid gap-2 text-sm">
            <div className="flex justify-between border-b border-line py-2"><dt className="text-ink-soft">Disajikan</dt><dd className="font-medium">± 8 menit</dd></div>
            <div className="flex justify-between border-b border-line py-2"><dt className="text-ink-soft">Alergi?</dt><dd className="font-medium">Beri tahu saat pesan</dd></div>
            <div className="flex justify-between py-2"><dt className="text-ink-soft">Dine-in / bungkus</dt><dd className="font-medium">Tersedia</dd></div>
          </dl>
        </div>
      </div>
    </section>
  )
}
