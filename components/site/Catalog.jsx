'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Search, SlidersHorizontal } from 'lucide-react'
import { categories, products, formatRupiah } from '@/lib/data'
import { useShop } from '@/components/ShopProvider'
import BurgerMark from '@/components/site/BurgerMark'

const swatch = {
  Burger: 'bg-mustard text-ink',
  Sides: 'bg-pickle text-paper',
  Minuman: 'bg-chili text-paper',
  Dessert: 'bg-ink text-paper',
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
    <section className="mx-auto max-w-[1440px] px-6 py-12 md:px-10 md:py-16">
      <header className="mb-8 border-b-[4px] border-ink pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-display text-[clamp(2.8rem,7vw,5.2rem)] uppercase leading-[0.88]">
            Semua dari besi.
          </h1>
          <div className="flex items-center gap-3">
            <span className="stamp stamp-double -rotate-2">{list.length} tersedia</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">Harga sudah pajak</span>
          </div>
        </div>
      </header>

      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={`border-[3px] border-ink px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.06em] transition-colors ${
              category === c ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-mustard'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mb-8 flex flex-col gap-3 border-[3px] border-ink bg-paper px-4 py-3 sm:flex-row sm:items-center">
        <label className="flex flex-1 items-center gap-2.5">
          <Search className="size-4 shrink-0 text-ink-soft" aria-hidden="true" />
          <span className="sr-only">Cari produk</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari burger, sides, minuman…"
            className="w-full bg-transparent py-1.5 font-mono text-sm uppercase outline-none placeholder:text-ink-soft/60"
          />
        </label>
        <label className="flex items-center gap-2 border-t-2 border-dashed border-line pt-2.5 text-sm text-ink-soft sm:border-t-0 sm:border-l-2 sm:pt-0 sm:pl-4">
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          <span className="sr-only">Urutkan</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-transparent py-1.5 font-mono text-xs uppercase text-ink outline-none"
          >
            <option value="populer">Paling populer</option>
            <option value="termurah">Harga terendah</option>
            <option value="termahal">Harga tertinggi</option>
            <option value="nama">Nama A–Z</option>
          </select>
        </label>
      </div>

      {list.length === 0 ? (
        <div className="border-[3px] border-dashed border-ink/40 py-16 text-center">
          <p className="font-display text-[2.2rem] uppercase text-ink-soft">Tidak ada hasil</p>
          <p className="mt-2 text-sm text-ink-soft">Coba kata kunci lain atau reset filter.</p>
          <button
            type="button"
            onClick={() => { setQuery(''); setCategory('Semua') }}
            className="mt-5 border-[3px] border-ink px-5 py-2 text-sm font-bold uppercase hover:bg-mustard"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <article key={p.id} className="sachet crimp group p-5">
              <div className="flex items-start justify-between gap-2 pt-2">
                <span className={`grid size-14 shrink-0 place-items-center border-[3px] border-ink ${swatch[p.category]}`}>
                  <BurgerMark className="size-7" />
                </span>
                <div className="flex flex-col items-end gap-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                    {String(i + 1).padStart(2, '0')} · {p.category}
                  </span>
                  {p.stock === 0 ? (
                    <span className="border-2 border-ink bg-ink px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-paper">Habis</span>
                  ) : p.stock < 10 ? (
                    <span className="border-2 border-chili px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-chili">Sisa {p.stock}</span>
                  ) : (
                    <span className="border-2 border-pickle px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-pickle">Tersedia</span>
                  )}
                </div>
              </div>

              <Link href={`/produk/${p.id}`} className="mt-3 font-display text-[1.9rem] uppercase leading-[0.9] hover:text-chili">
                {p.name}
              </Link>
              <p className="mt-2 flex-1 font-mono text-[11px] leading-relaxed text-ink-soft">{p.desc}</p>

              <div className="mt-4 flex items-center justify-between gap-3 border-t-2 border-dashed border-line pt-3">
                <span className="font-mono text-sm font-bold">{formatRupiah(p.price)}</span>
                <button
                  type="button"
                  disabled={p.stock === 0}
                  onClick={() => addToCart(p)}
                  className="border-[3px] border-ink bg-mustard px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase transition-colors hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {p.stock === 0 ? 'Habis' : '+ Keranjang'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-[3px] border-ink bg-ink px-6 py-5 text-paper">
        <p className="text-sm">
          <span className="font-bold text-mustard">Semua ini UI demo.</span>{' '}
          <span className="text-paper/60">Data produk contoh, tanpa transaksi asli.</span>
        </p>
        <Link href="/checkout" className="border-2 border-paper/30 px-5 py-2.5 font-mono text-[11px] font-bold uppercase hover:border-mustard hover:text-mustard">
          Coba halaman checkout
        </Link>
      </div>
    </section>
  )
}
