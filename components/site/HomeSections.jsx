'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, MapPin, Clock, Phone } from 'lucide-react'
import { hours, products, formatRupiah } from '@/lib/data'

function BurgerArt({ className = '' }) {
  return (
    <svg viewBox="0 0 420 360" className={className} role="img" aria-label="Ilustrasi smash burger bertumpuk" fill="none">
      <ellipse cx="210" cy="322" rx="130" ry="14" fill="#1A1A18" opacity=".12" />

      {/* bottom bun */}
      <path d="M78 272h264c0 28-22 46-50 46H128c-28 0-50-18-50-46Z" fill="#E0A458" stroke="#1A1A18" strokeWidth="4" />
      {/* patty */}
      <path d="M68 236h284v28c0 10-8 18-18 18H86c-10 0-18-8-18-18v-28Z" fill="#5A3A26" stroke="#1A1A18" strokeWidth="4" />
      {/* cheese */}
      <path
        d="M62 208h296l-10 22c-10 7-18-6-30 0s-16-6-28 0-16-6-28 0-16-6-28 0-18-6-28 0-16-6-28 0-16-6-28 0-18-6-28 0l-10-22Z"
        fill="#E2A100"
        stroke="#1A1A18"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* tomato */}
      <ellipse cx="150" cy="202" rx="34" ry="10" fill="#D94A2B" stroke="#1A1A18" strokeWidth="4" />
      <ellipse cx="270" cy="202" rx="34" ry="10" fill="#D94A2B" stroke="#1A1A18" strokeWidth="4" />
      {/* lettuce */}
      <path
        d="M70 188c10-14 24 6 36-6s22 8 36-4 24 10 38-2 22 10 36-2 24 8 36-4 20 10 32 0 18 4 28-6"
        stroke="#5C6B3C"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* top bun */}
      <path d="M78 176c0-62 58-102 132-102s132 40 132 102H78Z" fill="#E8B45F" stroke="#1A1A18" strokeWidth="4" />
      {/* seeds */}
      <g fill="#FFFBF0">
        <ellipse cx="150" cy="120" rx="5" ry="3" transform="rotate(-18 150 120)" />
        <ellipse cx="210" cy="104" rx="5" ry="3" transform="rotate(8 210 104)" />
        <ellipse cx="270" cy="122" rx="5" ry="3" transform="rotate(20 270 122)" />
        <ellipse cx="180" cy="146" rx="5" ry="3" transform="rotate(-6 180 146)" />
        <ellipse cx="242" cy="144" rx="5" ry="3" transform="rotate(12 242 144)" />
      </g>
      {/* shine */}
      <path d="M120 132c14-24 38-38 64-44" stroke="#FFFBF0" strokeWidth="6" strokeLinecap="round" opacity=".5" />
    </svg>
  )
}

function Starburst() {
  return (
    <svg viewBox="0 0 120 120" className="badge-spin size-full" aria-hidden="true">
      <defs>
        <path id="saku-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="#E2A100" stroke="#1A1A18" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="33" fill="none" stroke="#1A1A18" strokeWidth="1.5" strokeDasharray="3 4" />
      <text className="font-mono" fontSize="8.6" letterSpacing="2.6" fill="#1A1A18" fontWeight="600">
        <textPath href="#saku-circle">DIGILING SENDIRI · BESI PANAS · 100% SAPI · </textPath>
      </text>
      <text x="60" y="66" textAnchor="middle" className="font-display" fontSize="22" fontWeight="800" fill="#1A1A18">05</text>
    </svg>
  )
}

function Hero() {
  return (
    <section id="main" className="relative overflow-hidden border-b-2 border-char">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-10 sm:px-8 md:grid-cols-[1.1fr_.9fr] md:pb-20 md:pt-14">
        <div>
          <div className="reveal mb-6 flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-smoke uppercase">
            <span className="rounded-full border border-char px-2.5 py-1 text-char">No. 05</span>
            <span>Jakarta, ID</span>
            <span className="h-px w-8 bg-char/30" aria-hidden="true" />
            <span>Est. 2019</span>
          </div>

          <h1 className="reveal-late font-display text-[clamp(3.8rem,11vw,8.4rem)] font-extrabold uppercase leading-[0.82] tracking-tight">
            Smash.
            <br />
            Stack.
            <br />
            <span className="bg-mustard px-2 [box-decoration-break:clone]">Repeat.</span>
          </h1>

          <p className="reveal-latest mt-6 max-w-md text-base leading-relaxed text-smoke md:text-lg">
            Patty digiling sendiri tiap pagi, dipanggang di besi panas sampai pinggirnya
            renyah. Roti, keju, acar. Selesai.
          </p>

          <div className="reveal-latest mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/katalog"
              className="inline-flex items-center gap-2 rounded-md border-2 border-char bg-char px-6 py-3.5 text-sm font-bold text-bun shadow-[4px_4px_0_0_var(--color-mustard)] transition-transform hover:-translate-y-0.5"
            >
              Pesan Sekarang <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/#menu"
              className="rounded-md border-2 border-char px-6 py-3.5 text-sm font-bold transition-colors hover:bg-mustard"
            >
              Lihat Menu
            </Link>
          </div>

          <dl className="reveal-latest mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t-2 border-char pt-5">
            {[
              ['45g', 'Patty per smash'],
              ['2 mnt', 'Per sisi'],
              ['11–23', 'Buka tiap hari'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-3xl font-bold uppercase leading-none">{value}</dt>
                <dd className="mt-1 font-mono text-[10px] tracking-[0.16em] text-smoke uppercase">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-x-8 bottom-6 h-3/4 rounded-full bg-mustard/40 blur-2xl" aria-hidden="true" />
          <BurgerArt className="relative w-full" />
          <div className="absolute -right-2 top-2 size-24 sm:size-28">
            <Starburst />
          </div>
        </div>
      </div>
    </section>
  )
}

const board = [
  products.find((p) => p.id === 'saku-smash'),
  products.find((p) => p.id === 'bacon-jam'),
  products.find((p) => p.id === 'chili-crunch'),
  products.find((p) => p.id === 'mushroom-melt'),
  products.find((p) => p.id === 'fries'),
  products.find((p) => p.id === 'cheese-fries'),
  products.find((p) => p.id === 'vanilla-shake'),
  products.find((p) => p.id === 'root-beer-float'),
]

function MenuBoard() {
  return (
    <section id="menu" className="border-b-2 border-char">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 font-mono text-[11px] tracking-[0.22em] text-chili uppercase">Papan menu</p>
            <h2 className="font-display text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold uppercase leading-none">
              Enak, bukan drama.
            </h2>
          </div>
          <Link href="/katalog" className="group inline-flex items-center gap-2 border-b-2 border-char pb-1 text-sm font-bold">
            Menu lengkap
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-x-14 gap-y-3 border-y-2 border-char py-7 md:grid-cols-2">
          {board.map((p) => (
            <div key={p.id} className="flex items-baseline">
              <span className="font-display text-xl font-semibold uppercase leading-none">{p.name}</span>
              <span className="leader" aria-hidden="true" />
              <span className="font-mono text-sm">{formatRupiah(p.price)}</span>
            </div>
          ))}
        </div>

        <p className="mt-5 font-mono text-[11px] tracking-wide text-smoke uppercase">
          Semua burger datang dengan acar &amp; saku sauce · Tambahan topping di katalog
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
    <section id="cerita" className="border-b-2 border-char bg-char text-bun">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[.9fr_1.1fr] md:py-24">
        <div>
          <p className="mb-3 font-mono text-[11px] tracking-[0.22em] text-mustard uppercase">Dapur terbuka</p>
          <h2 className="font-display text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold uppercase leading-[0.9]">
            Tiga langkah.
            <br />
            Tidak ada yang
            <br />
            <span className="text-mustard">disimpan semalam.</span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-bun/55">
            Kami tidak punya freezer besar, karena tidak butuh. Yang habis, ya habis.
          </p>
        </div>
        <ol className="space-y-0 border-t border-bun/15">
          {steps.map(([num, title, desc]) => (
            <li key={num} className="grid grid-cols-[52px_1fr] gap-4 border-b border-bun/15 py-6">
              <span className="font-display text-3xl font-bold text-mustard">{num}</span>
              <div>
                <h3 className="font-display text-2xl font-semibold uppercase leading-none">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bun/60">{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Barcode() {
  const widths = [2, 4, 1, 3, 1, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3, 2, 4, 1, 2, 1]
  return (
    <div className="flex h-10 items-stretch gap-[3px]" aria-hidden="true">
      {widths.map((w, i) => (
        <span key={i} className="bg-char" style={{ width: w }} />
      ))}
    </div>
  )
}

function Location() {
  return (
    <section id="lokasi" className="border-b-2 border-char">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:items-center md:py-20">
        <div>
          <p className="mb-3 font-mono text-[11px] tracking-[0.22em] text-chili uppercase">Mampir</p>
          <h2 className="font-display text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold uppercase leading-[0.9]">
            Duduk.
            <br />
            Gigit.
            <br />
            Ulang.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-smoke">
            Dua puluh kursi, satu bar, satu besi. Reservasi disarankan untuk akhir pekan,
            walk-in selalu diusahakan.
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

        <div className="relative border-2 border-char bg-paper p-6 shadow-[6px_6px_0_0_var(--color-char)] sm:p-8">
          <div className="mb-5 flex items-start justify-between border-b-2 border-dashed border-line pb-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.24em] text-smoke uppercase">Tiket · No. 05</p>
              <p className="font-display text-2xl font-bold uppercase leading-none">Jam buka</p>
            </div>
            <span className="rotate-[-6deg] border-2 border-chili px-2 py-1 font-mono text-[10px] font-bold tracking-widest text-chili uppercase">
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
            <div className="font-mono text-[10px] leading-relaxed tracking-wide text-smoke uppercase">
              Saku Burger · Kemang
              <br />
              Jakarta Selatan 12730
            </div>
            <Barcode />
          </div>
        </div>
      </div>
    </section>
  )
}

const initial = { nama: '', tanggal: '', jam: '19:00', orang: '2', telepon: '' }
const inputCls =
  'rounded-md border-2 border-char bg-paper px-3.5 py-2.5 font-normal outline-none transition-colors focus:border-chili'

function Reserve() {
  const [form, setForm] = useState(initial)
  const [sent, setSent] = useState(false)

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="reservasi" className="bg-mustard">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:items-center md:py-20">
        <div>
          <p className="mb-3 font-mono text-[11px] tracking-[0.22em] text-char/70 uppercase">Reservasi</p>
          <h2 className="font-display text-[clamp(2.6rem,6vw,4.6rem)] font-extrabold uppercase leading-[0.86]">
            Pesan
            <br />
            meja.
          </h2>
          <p className="mt-5 max-w-md text-char/75">
            Konfirmasi lewat WhatsApp dalam beberapa menit. Tanpa biaya reservasi,
            cukup datang tepat waktu.
          </p>
          <p className="mt-6 text-sm text-char/70">
            Lebih suka telepon?{' '}
            <a href="tel:+6281234567890" className="font-bold text-char underline underline-offset-4">
              (+62) 812-3456-7890
            </a>
          </p>
        </div>

        {sent ? (
          <div className="border-2 border-char bg-paper p-8 shadow-[6px_6px_0_0_var(--color-char)]">
            <p className="font-mono text-[11px] tracking-[0.22em] text-pickle uppercase">Terkirim</p>
            <h3 className="mt-2 font-display text-3xl font-bold uppercase">Sampai jumpa, {form.nama || 'tamu'}.</h3>
            <p className="mt-3 text-sm leading-relaxed text-smoke">
              Permintaan untuk {form.orang} orang pada {form.tanggal || 'tanggal yang dipilih'} pukul {form.jam} sudah kami terima.
              Kami konfirmasi lewat WhatsApp sebentar lagi.
            </p>
            <button
              type="button"
              onClick={() => { setForm(initial); setSent(false) }}
              className="mt-6 rounded-md border-2 border-char px-5 py-2.5 text-sm font-bold transition-colors hover:bg-mustard"
            >
              Pesan lagi
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-4 border-2 border-char bg-paper p-6 shadow-[6px_6px_0_0_var(--color-char)] md:p-8">
            <label className="grid gap-1.5 text-sm font-bold">
              Nama
              <input required name="nama" value={form.nama} onChange={update} placeholder="Nama kamu" className={inputCls} />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-bold">
                Tanggal
                <input required type="date" name="tanggal" value={form.tanggal} onChange={update} className={inputCls} />
              </label>
              <label className="grid gap-1.5 text-sm font-bold">
                Jam
                <select name="jam" value={form.jam} onChange={update} className={inputCls}>
                  {['11:30', '12:30', '17:30', '18:30', '19:00', '19:30', '20:30'].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-bold">
                Jumlah orang
                <select name="orang" value={form.orang} onChange={update} className={inputCls}>
                  {['1', '2', '3', '4', '5', '6+'].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 text-sm font-bold">
                WhatsApp
                <input required type="tel" name="telepon" value={form.telepon} onChange={update} placeholder="+62..." className={inputCls} />
              </label>
            </div>
            <button
              type="submit"
              className="mt-1 rounded-md border-2 border-char bg-char py-3.5 text-sm font-bold text-bun transition-transform hover:-translate-y-0.5 hover:bg-chili"
            >
              Kirim Permintaan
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
      <MenuBoard />
      <Story />
      <Location />
      <Reserve />
    </>
  )
}
