'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Check, CreditCard, QrCode, Wallet, Banknote, ArrowLeft } from 'lucide-react'
import { paymentMethods, formatRupiah } from '@/lib/data'
import { useShop } from '@/components/ShopProvider'

const icons = { qris: QrCode, va: CreditCard, wallet: Wallet, cash: Banknote }
const inputCls = 'border-[3px] border-ink bg-paper px-3.5 py-2.5 font-mono text-sm outline-none transition-colors focus:border-chili'

export default function Checkout() {
  const { cart, subtotal, clearCart, pushNotif } = useShop()
  const router = useRouter()
  const [method, setMethod] = useState('qris')
  const [step, setStep] = useState('form')
  const [paid, setPaid] = useState(null)
  const [orderCode] = useState(() => 'SB-' + Math.floor(2100 + Math.random() * 400))
  const [form, setForm] = useState({ nama: '', telepon: '', alamat: '', catatan: '' })

  const tax = Math.round(subtotal * 0.1)
  const service = cart.length ? 5000 : 0
  const total = subtotal + tax + service

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const pay = (e) => {
    e.preventDefault()
    setPaid({ total, method, name: form.nama })
    setStep('success')
    pushNotif('Pembayaran demo berhasil', `${orderCode} · ${formatRupiah(total)}`)
    clearCart()
  }

  if (cart.length === 0 && step !== 'success') {
    return (
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="font-display text-[3rem] uppercase leading-none">Keranjang kosong</p>
        <p className="mt-3 text-ink-soft">Tambahkan sesuatu dulu dari katalog.</p>
        <button type="button" onClick={() => router.push('/katalog')} className="mt-6 border-[3px] border-ink bg-ink px-5 py-2.5 text-sm font-bold uppercase text-paper hover:bg-chili">
          Buka katalog
        </button>
      </section>
    )
  }

  if (step === 'success') {
    return (
      <section className="mx-auto max-w-2xl px-6 py-20 text-center">
        <div className="mx-auto grid size-16 place-items-center border-[3px] border-ink bg-pickle text-paper shadow-[5px_10px_16px_rgba(28,26,23,0.35)]">
          <Check className="size-8" />
        </div>
        <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,4.4rem)] uppercase leading-[0.86]">Pesanan diterima.</h1>
        <p className="mt-3 text-ink-soft">
          Terima kasih{paid?.name ? `, ${paid.name}` : ''}! Kode pesanan <span className="font-mono font-semibold text-ink">{orderCode}</span>. Ini demo UI — tidak ada pembayaran asli yang diproses.
        </p>
        <div className="mx-auto mt-8 max-w-sm border-[3px] border-ink bg-paper p-6 text-left text-sm shadow-[5px_10px_16px_rgba(28,26,23,0.35)]">
          <div className="flex justify-between border-b border-dashed border-line pb-2"><span className="text-ink-soft">Total</span><span className="font-mono font-semibold">{formatRupiah(paid?.total ?? 0)}</span></div>
          <div className="flex justify-between border-b border-dashed border-line py-2"><span className="text-ink-soft">Metode</span><span className="font-medium">{paymentMethods.find((m) => m.id === paid?.method)?.name}</span></div>
          <div className="flex justify-between pt-2"><span className="text-ink-soft">Estimasi</span><span className="font-medium">± 20 menit</span></div>
        </div>
        <button type="button" onClick={() => { setStep('form'); router.push('/katalog') }} className="mt-8 border-[3px] border-ink bg-ink px-6 py-3 text-sm font-bold uppercase text-paper hover:bg-chili">
          Kembali ke katalog
        </button>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-10 md:px-10 md:py-16">
      <Link href="/katalog" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft hover:text-chili">
        <ArrowLeft className="size-4" /> Lanjut belanja
      </Link>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-[clamp(2.8rem,7vw,5rem)] uppercase leading-[0.86]">Checkout</h1>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">No. 05 · Meja kasir</span>
      </div>

      <form onSubmit={pay} className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
        <div className="space-y-8">
          <fieldset>
            <legend className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">1 · Data pengiriman</legend>
            <div className="grid gap-4 border-[3px] border-ink bg-paper p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em]">Nama
                  <input required name="nama" value={form.nama} onChange={update} placeholder="Nama penerima" className={inputCls} />
                </label>
                <label className="grid gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em]">WhatsApp
                  <input required name="telepon" value={form.telepon} onChange={update} placeholder="+62..." className={inputCls} />
                </label>
              </div>
              <label className="grid gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em]">Alamat
                <textarea required name="alamat" value={form.alamat} onChange={update} rows="2" placeholder="Jalan, nomor, kota" className={`resize-none ${inputCls}`} />
              </label>
              <label className="grid gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em]">Catatan (opsional)
                <input name="catatan" value={form.catatan} onChange={update} placeholder="Tanpa acar, extra sauce, dll." className={inputCls} />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">2 · Metode pembayaran</legend>
            <div className="grid gap-2">
              {paymentMethods.map((m) => {
                const Icon = icons[m.icon] || CreditCard
                return (
                  <label key={m.id} className={`flex cursor-pointer items-center gap-3 border-[3px] px-4 py-3.5 text-sm transition-colors ${method === m.id ? 'border-ink bg-mustard/40' : 'border-line bg-paper hover:border-ink'}`}>
                    <input type="radio" name="method" value={m.id} checked={method === m.id} onChange={() => setMethod(m.id)} className="accent-ink" />
                    <Icon className="size-4 text-ink-soft" aria-hidden="true" />
                    <span className="flex-1">
                      <span className="block font-bold">{m.name}</span>
                      <span className="block text-xs text-ink-soft">{m.desc}</span>
                    </span>
                    {method === m.id && <Check className="size-4 text-chili" />}
                  </label>
                )
              })}
            </div>
            <p className="mt-2 text-xs text-ink-soft">Demo UI: tidak ada transaksi asli, tidak ada data pembayaran yang dikirim.</p>
          </fieldset>
        </div>

        <aside className="h-fit border-[3px] border-ink bg-paper p-6 shadow-[6px_12px_20px_rgba(28,26,23,0.35)]">
          <div className="mb-4 flex items-center justify-between border-b-[3px] border-ink pb-3">
            <h2 className="font-display text-[1.8rem] uppercase leading-none">Ringkasan</h2>
            <span className="stamp rotate-0">SB-05</span>
          </div>
          <ul className="mb-4 space-y-2 border-b-2 border-dashed border-line pb-4 text-sm">
            {cart.map((l) => (
              <li key={l.key} className="flex justify-between gap-3">
                <span className="text-ink-soft">{l.name} <span className="font-mono text-xs">× {l.qty}</span></span>
                <span className="shrink-0 font-mono">{formatRupiah(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between"><dt className="text-ink-soft">Subtotal</dt><dd className="font-mono">{formatRupiah(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-soft">Pajak 10%</dt><dd className="font-mono">{formatRupiah(tax)}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-soft">Biaya layanan</dt><dd className="font-mono">{formatRupiah(service)}</dd></div>
            <div className="flex justify-between border-t-[3px] border-ink pt-2 text-base font-bold"><dt>Total</dt><dd className="font-mono">{formatRupiah(total)}</dd></div>
          </dl>
          <button type="submit" className="packet-cta mt-5 w-full justify-center">
            Bayar {formatRupiah(total)}
          </button>
          <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft">Simulasi pembayaran · aman &amp; tanpa biaya</p>
        </aside>
      </form>
    </section>
  )
}
