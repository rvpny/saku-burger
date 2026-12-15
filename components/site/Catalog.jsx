'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Search, SlidersHorizontal } from 'lucide-react'
import { categories, products, formatRupiah } from '@/lib/data'
import { useShop } from '@/components/ShopProvider'
import BurgerMark from '@/components/site/BurgerMark'

const swatch = {
  Burger: 'bg-mustard text-char',
  Sides: 'bg-pickle text-bun',
  Minuman: 'bg-chili text-bun',
  Dessert: 'bg-char text-bun',
}

export default function Catalog() {
  const [category, setCategory] = useState('Semua')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('populer')
  const { addToCart } = useShop()

  const list = useMemo(() => {
    let out = products.filter((p) =>
      (category === 'Semua' || p.category === category) &&
      (p.name.toLowerCase().includes(query.toLowerCase()) || p.desc.toLowerCase().includes(query.toLowerCase())),
    )
    if (sort === 'termurah') out = [...out].sort((a, b) => a.price - b.price)
    if (sort === 'termahal') out = [...out].sort((a, b) => b.price - a.price)
    if (sort === 'nama') out = [...out].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'populer') out = [...out].sort((a, b) => Number(b.popular) - Number(a.popular))
    return out
  }, [category, query, sort])

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-2 border-char pb-6">
        <div>
          <p className="mb-2 font-mono text-[11px] tracking-[0.22em] text-chili uppercase">Katalog · No. 05</p>
          <h1 className="font-display text-[clamp(2.8rem,7vw,5rem)] font-extrabold uppercase leading-none">
            Semua dari besi.
          </h1>
        </div>
        <p className="font-mono text-xs tracking-wide text-smoke uppercase">{list.length} produk tersedia</p>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={`rounded-md border-2 border-char px-4 py-2 text-sm font-bold transition-colors ${
              category === c ? 'bg-char text-bun' : 'bg-paper text-char hover:bg-mustard'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mb-8 flex flex-col gap-3 border-2 border-char bg-paper px-4 py-3 sm:flex-row sm:items-center">
        <label className="flex flex-1 items-center gap-2.5">
          <Search className="size-4 shrink-0 text-smoke" aria-hidden="true" />
          <span className="sr-only">Cari produk</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari burger, sides, minuman…"
            className="w-full bg-transparent py-1.5 text-sm outline-none placeholder:text-smoke/70"
          />
        </label>
        <label className="flex items-center gap-2 border-t-2 border-dashed border-line pt-2.5 text-sm text-smoke sm:border-t-0 sm:border-l-2 sm:pt-0 sm:pl-4">
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          <span className="sr-only">Urutkan</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-transparent py-1.5 font-mono text-xs uppercase text-char outline-none"
          >
            <option value="populer">Paling populer</option>
            <option value="termurah">Harga terendah</option>
            <option value="termahal">Harga tertinggi</option>
            <option value="nama">Nama A–Z</option>
          </select>
        </label>
      </div>

      {list.length === 0 ? (
        <div className="border-2 border-dashed border-char/40 py-16 text-center">
          <p className="font-display text-3xl font-bold uppercase text-smoke">Tidak ada hasil</p>
          <p className="mt-2 text-sm text-smoke">Coba kata kunci lain atau reset filter.</p>
          <button
            type="button"
            onClick={() => { setQuery(''); setCategory('Semua') }}
            className="mt-5 rounded-md border-2 border-char px-5 py-2 text-sm font-bold hover:bg-mustard"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <article
              key={p.id}
              className="group flex flex-col border-2 border-char bg-paper p-5 transition-all hover:-translate-y-1 hover:shadow-[5px_5px_0_0_var(--color-char)]"
            >
              <div className="mb-4 flex items-start justify-between gap-2">
                <span className={`grid size-14 shrink-0 place-items-center rounded-md border-2 border-char ${swatch[p.category]}`}>
                  <BurgerMark className="size-7" />
                </span>
                <div className="flex flex-col items-end gap-1">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-smoke uppercase">
                    {String(i + 1).padStart(2, '0')} · {p.category}
                  </span>
                  {p.stock === 0 ? (
                    <span className="rounded-full border border-char bg-char px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-bun uppercase">Habis</span>
                  ) : p.stock < 10 ? (
                    <span className="rounded-full border border-chili px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-chili uppercase">Sisa {p.stock}</span>
                  ) : (
                    <span className="rounded-full border border-pickle px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-pickle uppercase">Tersedia</span>
                  )}
                </div>
              </div>

              <Link href={`/produk/${p.id}`} className="font-display text-2xl font-bold uppercase leading-none hover:text-chili">
                {p.name}
              </Link>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-smoke">{p.desc}</p>

              <div className="mt-4 flex items-center justify-between gap-3 border-t-2 border-dashed border-line pt-3">
                <span className="font-mono text-sm">{formatRupiah(p.price)}</span>
                <button
                  type="button"
                  disabled={p.stock === 0}
                  onClick={() => addToCart(p)}
                  className="rounded-md border-2 border-char bg-mustard px-3.5 py-1.5 text-xs font-bold transition-colors hover:bg-char hover:text-bun disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {p.stock === 0 ? 'Habis' : '+ Keranjang'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-2 border-char bg-char px-6 py-5 text-bun">
        <p className="text-sm">
          <span className="font-bold text-mustard">Semua ini UI demo.</span>{' '}
          <span className="text-bun/60">Data produk contoh, tanpa transaksi asli.</span>
        </p>
        <Link href="/checkout" className="rounded-md border-2 border-bun/30 px-5 py-2.5 text-xs font-bold hover:border-mustard hover:text-mustard">
          Coba halaman checkout
        </Link>
      </div>
    </section>
  )
}
