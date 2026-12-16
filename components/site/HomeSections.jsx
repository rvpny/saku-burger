'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, MapPin, Phone, Clock } from 'lucide-react'
import { products, hours, formatRupiah } from '@/lib/data'
import SmashArt from '@/components/site/SmashArt'

const smash = products.find((p) => p.id === 'saku-smash')
const rack = ['bacon-jam', 'chili-crunch', 'fries', 'vanilla-shake']
  .map((id) => products.find((p) => p.id === id))
  .filter(Boolean)

const at = (x, y, w, h) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` })

function Hero() {
  return (
    <section id="main" aria-label="Saku Smash, paket pembuka" className="hero-section relative overflow-hidden">
      {/* mobile: paket bertumpuk, alur normal */}
      <div className="px-5 py-6 md:hidden">
        <div className="packet crimp relative p-6 pt-9 pb-9">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
            Batch 051226 · Saku Smash · 640 kkal
          </p>
          <h1 className="mt-2 font-display text-[clamp(3rem,16vw,5rem)] uppercase leading-[0.8]">
            Saku
            <br />
            Smash
            <small className="mt-2 block text-[0.42em] leading-none tracking-[0.01em]">Double. Keju. Acar.</small>
          </h1>
          <SmashArt className="my-3 w-full" />
          <p className="inline-flex border-[3px] border-ink bg-paper px-3 py-1 font-mono text-[1.6rem] font-bold leading-none shadow-[4px_8px_12px_rgba(28,26,23,0.35)]">
            {formatRupiah(smash.price)}
          </p>
          <p className="mt-3 text-[13px] leading-[1.55]" style={{ fontFamily: "'Courier New', monospace" }}>
            Dua patty sapi 45 gram, keju Amerika dilelehkan di atas patty, saku sauce, acar. Roti dipanggang mentega.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <Link href="/katalog" className="packet-cta flex-1 justify-center">Pesan</Link>
            <span className="stamp rotate-0">Buka 11–23</span>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {rack.map((p, i) => (
              <li key={p.id} className={`mini-tab ${i === 1 ? 'bg-mustard' : i === 2 ? 'sachet-pickle' : i === 3 ? 'sachet-red' : ''}`}>
                <span>{p.name}</span>
                <span>{p.price.toLocaleString('id-ID')}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* desktop/tablet: komposisi comp */}
      <div className="hero-frame absolute inset-x-0 hidden md:block" style={{ top: '-124px', height: '100svh' }}>
        <div className="packet absolute" style={at(2.36, 14.22, 95.28, 75.11)} aria-hidden="true" />
        <div className="packet-label absolute" style={at(2.36, 17.56, 95.28, 36.67)} aria-hidden="true" />

        <p
          className="absolute whitespace-nowrap font-mono text-[clamp(11px,1.11vw,16px)] uppercase tracking-[0.2em] text-paper"
          style={at(5.42, 20.89, 36.11, 2.44)}
        >
          Batch 051226 · Saku Smash · 640 kkal · Isi 1 burger
        </p>

        <h1
          className="absolute font-display text-[clamp(4rem,11.94vw,10.75rem)] uppercase leading-[0.76] text-paper"
          style={at(5.42, 24.22, 52.78, 30)}
        >
          Saku
          <br />
          Smash
          <small className="mt-[0.35em] block text-[0.43em] leading-none tracking-[0.01em]">
            Double. Keju. Acar.
          </small>
        </h1>

        <p
          className="absolute text-right font-mono text-[clamp(10px,1.04vw,15px)] font-normal uppercase leading-[1.5] text-[#f8dcd6]"
          style={at(77.92, 21.33, 16.67, 12.22)}
        >
          Dipanggang di besi 250°C
          <br />
          Pinggir renyah, tengah masih berair.
          <br />
          Tanpa freezer.
        </p>

        <div className="tear-strip absolute items-center" style={at(1.94, 53.33, 96.11, 2.89)}>
          <span className="font-mono text-[clamp(8px,0.76vw,11px)] font-bold uppercase tracking-[0.28em] text-ink">
            Sobek di sini
          </span>
        </div>

        <Link
          href="/katalog"
          className="tear-notch absolute uppercase"
          style={at(91.94, 54.22, 3.89, 6.22)}
          aria-label="Tarik untuk pesan, buka katalog"
        >
          Tarik
          <br />
          untuk
          <br />
          pesan
        </Link>

        <SmashArt className="absolute" style={at(7.22, 58.44, 44.44, 29.33)} />

        <p
          className="absolute inline-flex items-center border-[5px] border-ink bg-paper px-5 py-[6px] font-mono text-[clamp(26px,3.06vw,44px)] font-normal leading-none shadow-[6px_9px_14px_rgba(28,26,23,0.35)]"
          style={{ left: '61.25%', top: '62%', fontFamily: "'Courier New', monospace", transform: 'rotate(2.5deg)' }}
        >
          {formatRupiah(smash.price)}
        </p>

        <p
          className="absolute pt-[9px] text-[15px] leading-[1.6]"
          style={{ ...at(61.25, 71.11, 23.61, 12.22), fontFamily: "'Courier New', monospace" }}
        >
          Dua patty sapi 45 gram, keju Amerika dilelehkan di atas patty, saku sauce, acar. Roti dipanggang mentega.
        </p>

        <Link
          href="/katalog"
          className="packet-cta absolute"
          style={{ left: '61.25%', top: '84.22%', height: '4.67%', fontSize: '34px', lineHeight: 1, padding: '4px 30px 4px 52px' }}
        >
          Pesan
        </Link>

        <ul className="absolute flex items-center gap-[0.7%]" style={at(5.42, 81.11, 89.17, 3.33)}>
          {rack.map((p, i) => (
            <li key={p.id} className={`mini-tab ${i === 1 ? 'bg-mustard' : i === 2 ? 'sachet-pickle' : i === 3 ? 'sachet-red' : ''}`}>
              <span>{p.name}</span>
              <span>{p.price.toLocaleString('id-ID')}</span>
            </li>
          ))}
        </ul>

        <div
          className="absolute flex items-end justify-between gap-4 px-[34px] pb-6 font-mono text-[14px] uppercase tracking-[0.08em]"
          style={at(0, 90, 100, 10)}
        >
          <span>Jl. Kemang Raya No. 8 · Jakarta Selatan 12730</span>
          <span className="hidden md:inline">(+62) 812-3456-7890</span>
          <span className="hidden lg:inline">UI demo · Tanpa transaksi asli</span>
        </div>
      </div>
    </section>
  )
}

function Sachet({ p, tone }) {
  return (
    <Link
      href={`/produk/${p.id}`}
      className={`sachet crimp group ${tone} text-ink`}
      style={{ minHeight: '13.5rem' }}
    >
      <div className="flex items-start justify-between gap-2 pt-3">
        <h3 className="font-display text-[2rem] uppercase leading-[0.86]">{p.name}</h3>
        <span className="stamp shrink-0 rotate-2 bg-paper/80 text-ink">{p.tag}</span>
      </div>
      <p className="mt-2 font-mono text-[11px] leading-[1.45] opacity-80">{p.desc}</p>
      <div className="mt-auto flex items-center justify-between border-t-2 border-dashed border-current pt-2 font-mono text-[12px]">
        <span className="font-bold">{formatRupiah(p.price)}</span>
        <span className="opacity-70">SISA {p.stock}</span>
      </div>
    </Link>
  )
}

function MenuRack() {
  const board = products.slice(0, 8)
  const tones = ['', 'sachet-mustard', 'sachet-pickle text-paper', 'sachet-red text-paper', '', 'sachet-mustard', 'sachet-red text-paper', 'sachet-pickle text-paper']
  return (
    <section id="menu" className="border-t-[5px] border-ink bg-foil">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div className="reveal-scroll">
            <h2 className="font-display text-[clamp(2.6rem,6vw,4.8rem)] uppercase leading-[0.9]">
              Isi saku.
              <br />
              Pilih, sobek, gigit.
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="stamp stamp-double -rotate-2 text-ink">16 produk</span>
            <Link href="/katalog" className="group inline-flex items-center gap-2 border-b-[3px] border-ink pb-1 text-sm font-bold uppercase">
              Menu lengkap
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {board.map((p, i) => (
            <Sachet key={p.id} p={p} tone={tones[i]} />
          ))}
        </div>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
          Semua burger datang dengan acar &amp; saku sauce · Tambahan topping di katalog · Harga sudah pajak
        </p>
      </div>
    </section>
  )
}

const steps = [
  ['01', 'Giling', 'Daging chuck sapi digiling tiap pagi. Bumbunya cuma garam, ditabur saat di besi.'],
  ['02', 'Smash', 'Bola 90 gram ditekan tipis di besi 250°C. Pinggir renyah, tengah masih berair.'],
  ['03', 'Susun', 'Roti dipanggang mentega, keju dilelehkan di atas patty, langsung disajikan.'],
]

function Story() {
  return (
    <section id="cerita" className="crimp relative border-t-[5px] border-ink bg-ink py-4 text-paper">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 pb-16 pt-12 md:grid-cols-[.9fr_1.1fr] md:px-10 md:pb-24">
        <div className="reveal-scroll">
          <h2 className="font-display text-[clamp(2.6rem,6vw,4.8rem)] uppercase leading-[0.9]">
            Tiga langkah.
            <br />
            Tidak ada yang
            <br />
            <span className="text-mustard">disimpan semalam.</span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/60">
            Kami tidak punya freezer besar, karena tidak butuh. Yang habis, ya habis.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <span className="stamp stamp-double border-paper text-paper">Batch 051226</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/50">Digiling 05.30 · Besi 250°C</span>
          </div>
          <SmashArt className="mt-8 w-full max-w-[26rem]" />
        </div>
        <ol className="border-t-2 border-paper/15">
          {steps.map(([num, title, desc]) => (
            <li key={num} className="grid grid-cols-[64px_1fr] gap-4 border-b-2 border-paper/15 py-6">
              <span className="font-display text-[2.6rem] leading-none text-mustard">{num}</span>
              <div>
                <h3 className="font-display text-[1.8rem] uppercase leading-none">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">{desc}</p>
              </div>
            </li>
          ))}
          <li className="flex items-center justify-between py-5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/45">
            <span>Tanpa freezer · Tanpa jalan pintas</span>
            <span>05</span>
          </li>
        </ol>
      </div>
    </section>
  )
}

function Location() {
  return (
    <section id="lokasi" className="border-t-[5px] border-ink bg-foil">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-10 md:py-20">
        <div className="reveal-scroll">
          <h2 className="font-display text-[clamp(2.6rem,6vw,4.8rem)] uppercase leading-[0.9]">
            Duduk.
            <br />
            Gigit.
            <br />
            Ulang.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
            Dua puluh kursi, satu bar, satu besi. Reservasi disarankan untuk akhir pekan, walk-in selalu diusahakan.
          </p>
          <div className="mt-7 space-y-2.5 text-sm">
            <p className="flex items-center gap-2.5">
              <MapPin className="size-4 text-chili" aria-hidden="true" />
              Jl. Kemang Raya No. 8, Jakarta Selatan
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="size-4 text-chili" aria-hidden="true" />
              <a href="tel:+6281234567890" className="font-semibold underline decoration-mustard decoration-2 underline-offset-4">
                (+62) 812-3456-7890
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="size-4 text-chili" aria-hidden="true" />
              Dapur tutup 30 menit sebelum tutup.
            </p>
          </div>
        </div>

        <div className="relative rotate-[-0.5deg] border-[3px] border-ink bg-paper p-6 shadow-[8px_14px_22px_rgba(28,26,23,0.32)] sm:p-8">
          <div className="mb-5 flex items-start justify-between border-b-2 border-dashed border-line pb-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink-soft">Tiket · No. 05</p>
              <p className="font-display text-[2rem] uppercase leading-none">Jam buka</p>
            </div>
            <span className="rotate-[-6deg] border-[3px] border-chili px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-chili">
              Buka
            </span>
          </div>

          <dl className="space-y-2.5">
            {hours.map((h) => (
              <div key={h.day} className="flex items-baseline">
                <dt className="text-sm font-medium">{h.day}</dt>
                <span className="leader" aria-hidden="true" />
                <dd className="font-mono text-sm">{h.time}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex items-end justify-between border-t-2 border-dashed border-line pt-5">
            <div className="font-mono text-[10px] uppercase leading-relaxed tracking-wide text-ink-soft">
              Saku Burger · Kemang
              <br />
              Jakarta Selatan 12730
            </div>
            <div className="barcode h-10 w-28 text-ink" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}

const initial = { nama: '', tanggal: '', jam: '19:00', orang: '2', telepon: '' }
const inputCls =
  'w-full border-[3px] border-ink bg-paper px-3.5 py-2.5 font-mono text-sm outline-none transition-colors focus:border-chili'

function Reserve() {
  const [form, setForm] = useState(initial)
  const [sent, setSent] = useState(false)

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="reservasi" className="crimp relative border-t-[5px] border-ink bg-mustard py-4">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 pb-16 pt-12 md:grid-cols-2 md:items-center md:px-10 md:pb-20">
        <div className="reveal-scroll">
          <h2 className="font-display text-[clamp(2.8rem,6.4vw,5rem)] uppercase leading-[0.86]">
            Pesan
            <br />
            meja.
          </h2>
          <p className="mt-5 max-w-md text-ink/75">
            Konfirmasi lewat WhatsApp dalam beberapa menit. Tanpa biaya reservasi, cukup datang tepat waktu.
          </p>
          <p className="mt-6 text-sm text-ink/70">
            Lebih suka telepon?{' '}
            <a href="tel:+6281234567890" className="font-bold underline underline-offset-4">
              (+62) 812-3456-7890
            </a>
          </p>
        </div>

        {sent ? (
          <div className="border-[3px] border-ink bg-paper p-8 shadow-[8px_14px_22px_rgba(28,26,23,0.32)]">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-pickle">Terkirim</p>
            <h3 className="mt-2 font-display text-[2.4rem] uppercase leading-none">Sampai jumpa, {form.nama || 'tamu'}.</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Permintaan untuk {form.orang} orang pada {form.tanggal || 'tanggal yang dipilih'} pukul {form.jam} sudah kami terima. Kami konfirmasi lewat WhatsApp sebentar lagi.
            </p>
            <button
              type="button"
              onClick={() => { setForm(initial); setSent(false) }}
              className="mt-6 border-[3px] border-ink px-5 py-2.5 text-sm font-bold uppercase transition-colors hover:bg-mustard"
            >
              Pesan lagi
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-4 border-[3px] border-ink bg-paper p-6 shadow-[8px_14px_22px_rgba(28,26,23,0.32)] md:p-8">
            <label className="grid gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em]">
              Nama
              <input required name="nama" value={form.nama} onChange={update} placeholder="Nama kamu" className={inputCls} />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em]">
                Tanggal
                <input required type="date" name="tanggal" value={form.tanggal} onChange={update} className={inputCls} />
              </label>
              <label className="grid gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em]">
                Jam
                <select name="jam" value={form.jam} onChange={update} className={inputCls}>
                  {['11:30', '12:30', '17:30', '18:30', '19:00', '19:30', '20:30'].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em]">
                Jumlah orang
                <select name="orang" value={form.orang} onChange={update} className={inputCls}>
                  {['1', '2', '3', '4', '5', '6+'].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em]">
                WhatsApp
                <input required type="tel" name="telepon" value={form.telepon} onChange={update} placeholder="+62..." className={inputCls} />
              </label>
            </div>
            <button
              type="submit"
              className="packet-cta mt-1 justify-center"
            >
              Kirim permintaan
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export default function HomeSections() {
  return (
    <>
      <Hero />
      <MenuRack />
      <Story />
      <Location />
      <Reserve />
    </>
  )
}
