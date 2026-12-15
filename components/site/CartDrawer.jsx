'use client'

import { useRouter } from 'next/navigation'
import { Minus, Plus, Trash2, X } from 'lucide-react'
import { useShop } from '@/components/ShopProvider'
import { formatRupiah } from '@/lib/data'

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeLine, subtotal } = useShop()
  const router = useRouter()
  if (!cartOpen) return null

  const goCheckout = () => {
    setCartOpen(false)
    router.push('/checkout')
  }

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        className="absolute inset-0 bg-char/50 backdrop-blur-[2px]"
        onClick={() => setCartOpen(false)}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Keranjang belanja"
        className="absolute top-0 right-0 flex h-full w-[min(92vw,420px)] flex-col border-l-2 border-char bg-bun"
      >
        <div className="flex items-center justify-between border-b-2 border-char bg-paper px-5 py-4">
          <h2 className="font-display text-2xl font-bold uppercase">Keranjang</h2>
          <button type="button" onClick={() => setCartOpen(false)} aria-label="Tutup keranjang" className="grid size-9 place-items-center rounded-md border-2 border-char hover:bg-mustard">
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {cart.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="font-display text-3xl font-bold uppercase text-smoke">Masih kosong</p>
                <p className="mt-2 mb-5 text-sm text-smoke">Burger pertamamu menunggu.</p>
                <button
                  type="button"
                  onClick={() => { setCartOpen(false); router.push('/katalog') }}
                  className="rounded-md border-2 border-char bg-char px-5 py-2.5 text-sm font-bold text-bun hover:bg-chili"
                >
                  Lihat katalog
                </button>
              </div>
            </div>
          ) : (
            <ul className="divide-y-2 divide-dashed divide-line">
              {cart.map((l) => (
                <li key={l.key} className="flex gap-3 py-4">
                  <div className="grid size-14 shrink-0 place-items-center rounded-md border-2 border-char bg-mustard font-display text-xl font-bold">
                    {l.name[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-lg font-semibold uppercase leading-none">{l.name}</p>
                      <button type="button" onClick={() => removeLine(l.key)} aria-label={`Hapus ${l.name}`} className="text-smoke hover:text-chili">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    {l.extras.length > 0 && (
                      <p className="mt-1 font-mono text-[10px] tracking-wide text-smoke uppercase">+ {l.extras.map((e) => e.name).join(', ')}</p>
                    )}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border-2 border-char bg-paper">
                        <button type="button" onClick={() => updateQty(l.key, -1)} aria-label="Kurangi" className="grid size-7 place-items-center hover:text-chili"><Minus className="size-3" /></button>
                        <span className="w-6 text-center font-mono text-sm font-semibold">{l.qty}</span>
                        <button type="button" onClick={() => updateQty(l.key, 1)} aria-label="Tambah" className="grid size-7 place-items-center hover:text-chili"><Plus className="size-3" /></button>
                      </div>
                      <span className="font-mono text-sm">{formatRupiah(l.price * l.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t-2 border-char bg-paper p-5">
            <div className="mb-1 flex justify-between font-mono text-sm">
              <span className="text-smoke uppercase">Subtotal</span>
              <span className="font-medium">{formatRupiah(subtotal)}</span>
            </div>
            <p className="mb-4 text-xs text-smoke">Pajak dan service dihitung di checkout.</p>
            <button
              type="button"
              onClick={goCheckout}
              className="w-full rounded-md border-2 border-char bg-char py-3.5 text-sm font-bold text-bun transition-colors hover:bg-chili"
            >
              Lanjut ke pembayaran
            </button>
            <button type="button" onClick={() => setCartOpen(false)} className="mt-2 w-full py-2 text-xs font-medium text-smoke hover:text-char">
              Lanjut belanja
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
