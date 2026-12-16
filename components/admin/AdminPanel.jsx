'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  LayoutDashboard, Package, ShoppingBag, Users, Settings, Bell, Store,
  Plus, Pencil, Trash2, X, TrendingUp,
} from 'lucide-react'
import { adminStats, salesChart, orders as seedOrders, customers } from '@/lib/adminData'
import { products as seedProducts, formatRupiah } from '@/lib/data'
import { useShop } from '@/components/ShopProvider'
import BurgerMark from '@/components/site/BurgerMark'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'produk', label: 'Produk', icon: Package },
  { id: 'pesanan', label: 'Pesanan', icon: ShoppingBag },
  { id: 'pelanggan', label: 'Pelanggan', icon: Users },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
]

const statusStyle = {
  Baru: 'border-chili text-chili',
  Diproses: 'border-mustard-dark text-mustard-dark',
  Dikirim: 'border-char text-char',
  Selesai: 'border-pickle text-pickle',
}

function StatCards() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {adminStats.map((s) => (
        <div key={s.label} className="border-[3px] border-ink bg-paper p-4">
          <p className="font-mono text-[10px] tracking-[0.16em] text-smoke uppercase">{s.label}</p>
          <div className="mt-1.5 flex items-end justify-between gap-2">
            <p className="font-display text-2xl font-bold leading-none">{s.value}</p>
            <span className={`inline-flex items-center gap-1 rounded-none border px-2 py-0.5 font-mono text-[9px] font-bold uppercase ${s.up ? 'border-pickle text-pickle' : 'border-chili text-chili'}`}>
              {s.up && <TrendingUp className="size-3" />}{s.delta}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

function SalesChart() {
  const max = Math.max(...salesChart.map((d) => d.value))
  return (
    <div className="border-[3px] border-ink bg-paper p-5">
      <div className="mb-5 flex items-baseline justify-between">
        <div>
          <h2 className="font-display text-xl font-bold uppercase">Penjualan minggu ini</h2>
          <p className="font-mono text-[10px] tracking-wide text-smoke uppercase">Total {formatRupiah(14_500_000)} · mock data</p>
        </div>
        <span className="rounded-none border border-char px-2.5 py-1 font-mono text-[9px] font-bold tracking-widest uppercase">7 hari</span>
      </div>
      <div className="flex h-40 items-end gap-2 sm:gap-3" role="img" aria-label="Grafik penjualan mingguan (data contoh)">
        {salesChart.map((d) => (
          <div key={d.label} className="group flex flex-1 flex-col items-center gap-2">
            <span className="font-mono text-[9px] text-smoke opacity-0 transition-opacity group-hover:opacity-100">{d.total}</span>
            <div
              className="w-full border-t-2 border-x-2 border-char bg-mustard transition-colors group-hover:bg-chili"
              style={{ height: `${(d.value / max) * 100}%` }}
            />
            <span className="font-mono text-[9px] uppercase text-smoke">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DashboardView({ orders }) {
  return (
    <div className="space-y-4">
      <StatCards />
      <div className="grid gap-4 xl:grid-cols-[1.2fr_.8fr]">
        <SalesChart />
        <div className="border-[3px] border-ink bg-paper p-5">
          <h2 className="mb-3 font-display text-xl font-bold uppercase">Pesanan terbaru</h2>
          <ul className="divide-y divide-line text-sm">
            {orders.slice(0, 5).map((o) => (
              <li key={o.id} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{o.id} · {o.customer}</p>
                  <p className="truncate text-xs text-smoke">{o.items}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-mono text-xs">{formatRupiah(o.total)}</p>
                  <span className={`mt-0.5 inline-block rounded-none border px-2 py-0.5 font-mono text-[9px] font-bold uppercase ${statusStyle[o.status]}`}>{o.status}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function ProductsView({ notify }) {
  const [items, setItems] = useState(seedProducts)
  const [editing, setEditing] = useState(null)
  const [draft, setDraft] = useState(null)

  const openEdit = (p) => { setEditing(p.id); setDraft({ ...p }) }
  const openNew = () => {
    setEditing('new')
    setDraft({ id: 'new-' + Date.now(), name: '', category: 'Burger', price: 0, stock: 0, tag: 'Baru', desc: '' })
  }
  const close = () => { setEditing(null); setDraft(null) }
  const save = (e) => {
    e.preventDefault()
    if (editing === 'new') setItems((s) => [draft, ...s])
    else setItems((s) => s.map((p) => (p.id === draft.id ? draft : p)))
    notify(editing === 'new' ? 'Produk ditambahkan' : 'Produk diperbarui', draft.name, 'success')
    close()
  }
  const remove = (p) => {
    setItems((s) => s.filter((x) => x.id !== p.id))
    notify('Produk dihapus', p.name, 'error')
  }
  const toggleStock = (p) => {
    setItems((s) => s.map((x) => (x.id === p.id ? { ...x, stock: x.stock > 0 ? 0 : 12 } : x)))
  }

  return (
    <div className="border-[3px] border-ink bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-char p-4">
        <div>
          <h2 className="font-display text-xl font-bold uppercase">Manajemen produk</h2>
          <p className="font-mono text-[10px] tracking-wide text-smoke uppercase">{items.length} produk · perubahan hanya di sesi ini (mock)</p>
        </div>
        <button type="button" onClick={openNew} className="inline-flex items-center gap-1.5 rounded-none border-[3px] border-ink bg-char px-4 py-2 text-xs font-bold text-bun hover:bg-chili">
          <Plus className="size-3.5" /> Tambah produk
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="font-mono text-[9px] tracking-widest text-smoke uppercase">
            <tr className="border-b-2 border-char">
              <th className="px-4 py-2.5 font-semibold">Produk</th>
              <th className="px-4 py-2.5 font-semibold">Kategori</th>
              <th className="px-4 py-2.5 font-semibold">Harga</th>
              <th className="px-4 py-2.5 font-semibold">Stok</th>
              <th className="px-4 py-2.5 text-right font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.map((p) => (
              <tr key={p.id} className="hover:bg-foil/60">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded border border-char bg-mustard">
                      <BurgerMark className="size-5" />
                    </span>
                    <span className="font-medium">{p.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-smoke">{p.category}</td>
                <td className="px-4 py-3 font-mono text-xs">{formatRupiah(p.price)}</td>
                <td className="px-4 py-3">
                  <button type="button" onClick={() => toggleStock(p)} className={`rounded-none border px-2.5 py-1 font-mono text-[9px] font-bold uppercase ${p.stock === 0 ? 'border-char bg-char text-bun' : p.stock < 10 ? 'border-chili text-chili' : 'border-pickle text-pickle'}`}>
                    {p.stock === 0 ? 'Habis' : `${p.stock} porsi`}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button type="button" onClick={() => openEdit(p)} aria-label={`Edit ${p.name}`} className="grid size-8 place-items-center rounded border-[3px] border-ink hover:bg-mustard"><Pencil className="size-3.5" /></button>
                    <button type="button" onClick={() => remove(p)} aria-label={`Hapus ${p.name}`} className="grid size-8 place-items-center rounded border-[3px] border-ink hover:bg-chili hover:text-bun"><Trash2 className="size-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {draft && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-char/50 p-4">
          <form onSubmit={save} className="w-full max-w-md border-[3px] border-ink bg-foil p-6 shadow-[6px_12px_20px_rgba(28,26,23,0.32)]">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold uppercase">{editing === 'new' ? 'Tambah produk' : 'Edit produk'}</h3>
              <button type="button" onClick={close} aria-label="Tutup" className="text-smoke hover:text-char"><X className="size-4" /></button>
            </div>
            <div className="grid gap-3">
              <label className="grid gap-1 text-sm font-bold">Nama
                <input required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className="rounded-none border-[3px] border-ink bg-paper px-3 py-2 font-normal outline-none focus:border-chili" />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="grid gap-1 text-sm font-bold">Kategori
                  <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} className="rounded-none border-[3px] border-ink bg-paper px-3 py-2 font-normal outline-none focus:border-chili">
                    {['Burger', 'Sides', 'Minuman', 'Dessert'].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </label>
                <label className="grid gap-1 text-sm font-bold">Harga
                  <input required type="number" min="0" value={draft.price} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })} className="rounded-none border-[3px] border-ink bg-paper px-3 py-2 font-normal outline-none focus:border-chili" />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="grid gap-1 text-sm font-bold">Stok
                  <input required type="number" min="0" value={draft.stock} onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) })} className="rounded-none border-[3px] border-ink bg-paper px-3 py-2 font-normal outline-none focus:border-chili" />
                </label>
                <label className="grid gap-1 text-sm font-bold">Label
                  <input value={draft.tag} onChange={(e) => setDraft({ ...draft, tag: e.target.value })} className="rounded-none border-[3px] border-ink bg-paper px-3 py-2 font-normal outline-none focus:border-chili" />
                </label>
              </div>
              <label className="grid gap-1 text-sm font-bold">Deskripsi
                <textarea rows="2" value={draft.desc} onChange={(e) => setDraft({ ...draft, desc: e.target.value })} className="resize-none rounded-none border-[3px] border-ink bg-paper px-3 py-2 font-normal outline-none focus:border-chili" />
              </label>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={close} className="rounded-none border-[3px] border-ink px-4 py-2 text-xs font-bold hover:bg-paper">Batal</button>
              <button type="submit" className="rounded-none border-[3px] border-ink bg-mustard px-5 py-2 text-xs font-bold hover:bg-char hover:text-bun">Simpan</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

function OrdersView({ orders, setOrders, notify }) {
  const [filter, setFilter] = useState('Semua')
  const tabs = ['Semua', 'Baru', 'Diproses', 'Dikirim', 'Selesai']
  const list = filter === 'Semua' ? orders : orders.filter((o) => o.status === filter)

  const advance = (o) => {
    const next = { Baru: 'Diproses', Diproses: 'Dikirim', Dikirim: 'Selesai', Selesai: 'Selesai' }[o.status]
    setOrders((s) => s.map((x) => (x.id === o.id ? { ...x, status: next } : x)))
    notify('Status pesanan diperbarui', `${o.id} → ${next}`, 'info')
  }

  return (
    <div className="border-[3px] border-ink bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-char p-4">
        <div>
          <h2 className="font-display text-xl font-bold uppercase">Pesanan</h2>
          <p className="font-mono text-[10px] tracking-wide text-smoke uppercase">Klik status untuk memajukan alur (mock)</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((t) => (
            <button key={t} type="button" onClick={() => setFilter(t)} aria-pressed={filter === t} className={`rounded-none border-2 px-3 py-1 font-mono text-[10px] font-bold uppercase ${filter === t ? 'border-char bg-char text-bun' : 'border-line text-smoke hover:border-char'}`}>{t}</button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="font-mono text-[9px] tracking-widest text-smoke uppercase">
            <tr className="border-b-2 border-char">
              <th className="px-4 py-2.5 font-semibold">ID</th>
              <th className="px-4 py-2.5 font-semibold">Pelanggan</th>
              <th className="px-4 py-2.5 font-semibold">Item</th>
              <th className="px-4 py-2.5 font-semibold">Total</th>
              <th className="px-4 py-2.5 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {list.map((o) => (
              <tr key={o.id} className="hover:bg-foil/60">
                <td className="px-4 py-3 font-mono text-xs font-semibold">{o.id}</td>
                <td className="px-4 py-3">
                  <p>{o.customer}</p>
                  <p className="font-mono text-[10px] text-smoke uppercase">{o.channel} · {o.time}</p>
                </td>
                <td className="max-w-40 truncate px-4 py-3 text-smoke">{o.items}</td>
                <td className="px-4 py-3 font-mono text-xs">{formatRupiah(o.total)}</td>
                <td className="px-4 py-3">
                  <button type="button" onClick={() => advance(o)} className={`rounded-none border px-2.5 py-1 font-mono text-[9px] font-bold uppercase ${statusStyle[o.status]}`}>{o.status}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function CustomersView() {
  return (
    <div className="border-[3px] border-ink bg-paper">
      <div className="border-b-2 border-char p-4">
        <h2 className="font-display text-xl font-bold uppercase">Pelanggan</h2>
        <p className="font-mono text-[10px] tracking-wide text-smoke uppercase">{customers.length} data contoh</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="font-mono text-[9px] tracking-widest text-smoke uppercase">
            <tr className="border-b-2 border-char">
              <th className="px-4 py-2.5 font-semibold">Nama</th>
              <th className="px-4 py-2.5 font-semibold">Email</th>
              <th className="px-4 py-2.5 font-semibold">Pesanan</th>
              <th className="px-4 py-2.5 font-semibold">Belanja</th>
              <th className="px-4 py-2.5 font-semibold">Tier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {customers.map((c) => (
              <tr key={c.email} className="hover:bg-foil/60">
                <td className="px-4 py-3">
                  <p className="font-medium">{c.name}</p>
                  <p className="font-mono text-[10px] text-smoke uppercase">Sejak {c.joined}</p>
                </td>
                <td className="px-4 py-3 text-smoke">{c.email}</td>
                <td className="px-4 py-3 font-mono text-xs">{c.orders}</td>
                <td className="px-4 py-3 font-mono text-xs">{formatRupiah(c.spent)}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-none border px-2.5 py-1 font-mono text-[9px] font-bold uppercase ${c.tier === 'Gold' ? 'border-mustard-dark text-mustard-dark' : c.tier === 'Silver' ? 'border-smoke text-smoke' : 'border-chili text-chili'}`}>{c.tier}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function SettingsView({ notify }) {
  const [saved, setSaved] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    setSaved(true)
    notify('Pengaturan disimpan', 'Perubahan hanya berlaku di sesi ini', 'success')
  }
  return (
    <form onSubmit={submit} className="grid max-w-2xl gap-4 border-[3px] border-ink bg-paper p-5">
      <div>
        <h2 className="font-display text-xl font-bold uppercase">Pengaturan toko</h2>
        <p className="font-mono text-[10px] tracking-wide text-smoke uppercase">Mock form · tidak ada yang disimpan ke server</p>
      </div>
      <label className="grid gap-1 text-sm font-bold">Nama toko
        <input defaultValue="Saku Burger" className="rounded-none border-[3px] border-ink bg-foil px-3 py-2 font-normal outline-none focus:border-chili" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-bold">Jam buka
          <input defaultValue="11.00" className="rounded-none border-[3px] border-ink bg-foil px-3 py-2 font-normal outline-none focus:border-chili" />
        </label>
        <label className="grid gap-1 text-sm font-bold">Jam tutup
          <input defaultValue="23.00" className="rounded-none border-[3px] border-ink bg-foil px-3 py-2 font-normal outline-none focus:border-chili" />
        </label>
      </div>
      <label className="grid gap-1 text-sm font-bold">Alamat
        <textarea rows="2" defaultValue="Jl. Kemang Raya No. 8, Jakarta Selatan 12730" className="resize-none rounded-none border-[3px] border-ink bg-foil px-3 py-2 font-normal outline-none focus:border-chili" />
      </label>
      <div className="flex items-center gap-3">
        <button type="submit" className="rounded-none border-[3px] border-ink bg-mustard px-5 py-2.5 text-xs font-bold hover:bg-char hover:text-bun">Simpan perubahan</button>
        {saved && <span className="font-mono text-[10px] font-medium text-pickle uppercase">Tersimpan (mock)</span>}
      </div>
    </form>
  )
}

export default function AdminPanel() {
  const [view, setView] = useState('dashboard')
  const [orders, setOrders] = useState(seedOrders)
  const [bellOpen, setBellOpen] = useState(false)
  const { notify, notifs, unread, markAllRead } = useShop()

  const title = useMemo(() => navItems.find((n) => n.id === view)?.label, [view])

  return (
    <div className="min-h-dvh bg-foil text-char lg:flex">
      <aside className="border-b-2 border-char bg-char text-bun lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r-2">
        <div className="flex items-center justify-between gap-3 px-5 py-4 lg:block lg:py-6">
          <Link href="/#main" className="inline-flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-none border-2 border-mustard bg-mustard text-char">
              <BurgerMark className="size-5" />
            </span>
            <span className="font-display text-xl font-bold tracking-wide uppercase">Saku Admin</span>
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 rounded-none border border-bun/25 px-3 py-1.5 font-mono text-[10px] tracking-wide text-bun/60 uppercase hover:border-mustard hover:text-mustard lg:mt-4">
            <Store className="size-3.5" /> Lihat toko
          </Link>
        </div>
        <nav className="flex gap-1 overflow-x-auto border-t border-bun/10 p-2 lg:mt-4 lg:flex-col lg:gap-0.5 lg:border-0 lg:p-3" aria-label="Admin">
          {navItems.map((n) => {
            const Icon = n.icon
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => setView(n.id)}
                aria-current={view === n.id ? 'page' : undefined}
                className={`flex shrink-0 items-center gap-2.5 rounded-none px-3.5 py-2.5 text-sm font-semibold transition-colors ${view === n.id ? 'bg-mustard text-char' : 'text-bun/55 hover:bg-foil/10 hover:text-bun'}`}
              >
                <Icon className="size-4" /> {n.label}
              </button>
            )
          })}
        </nav>
        <div className="hidden px-5 pb-6 pt-4 lg:block">
          <p className="rounded-none border border-bun/15 bg-foil/5 p-3 font-mono text-[10px] leading-relaxed text-bun/45 uppercase">
            Panel admin ini <strong className="text-mustard">UI demo</strong>. Semua data mock, tanpa backend.
          </p>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b-2 border-char bg-foil/95 px-4 py-3 backdrop-blur sm:px-6">
          <div>
            <p className="font-mono text-[9px] tracking-[0.2em] text-smoke uppercase">Admin · Saku Burger</p>
            <h1 className="font-display text-2xl font-bold uppercase leading-none">{title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => setBellOpen((v) => !v)}
                aria-expanded={bellOpen}
                aria-label={`Notifikasi, ${unread} belum dibaca`}
                className="relative grid size-9 place-items-center rounded-none border-[3px] border-ink bg-paper hover:bg-mustard"
              >
                <Bell className="size-4" />
                {unread > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 grid min-w-[18px] place-items-center rounded-none border-[3px] border-ink bg-chili px-1 font-mono text-[9px] font-bold text-bun">{unread}</span>
                )}
              </button>
              {bellOpen && (
                <div className="absolute right-0 z-40 mt-2 w-[min(88vw,340px)] border-[3px] border-ink bg-paper shadow-[5px_10px_16px_rgba(28,26,23,0.35)]">
                  <div className="flex items-center justify-between border-b-2 border-char px-4 py-3">
                    <p className="font-display text-lg font-bold uppercase">Notifikasi</p>
                    <button type="button" onClick={markAllRead} className="font-mono text-[10px] font-bold text-chili uppercase hover:underline">Tandai semua</button>
                  </div>
                  <ul className="max-h-72 divide-y divide-line overflow-y-auto">
                    {notifs.map((n) => (
                      <li key={n.id} className={`px-4 py-3 text-sm ${n.read ? 'opacity-60' : ''}`}>
                        <div className="flex items-start gap-2">
                          {!n.read && <span className="mt-1.5 size-1.5 shrink-0 rounded-none bg-chili" aria-hidden="true" />}
                          <div>
                            <p className="font-medium leading-snug">{n.title}</p>
                            <p className="mt-0.5 text-xs text-smoke">{n.message}</p>
                            <p className="mt-1 font-mono text-[9px] text-smoke/70 uppercase">{n.time}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <span className="grid size-9 place-items-center rounded-none border-[3px] border-ink bg-char font-mono text-[10px] font-bold text-bun" title="Admin">AD</span>
          </div>
        </header>

        <div className="p-4 sm:p-6">
          {view === 'dashboard' && <DashboardView orders={orders} />}
          {view === 'produk' && <ProductsView notify={notify} />}
          {view === 'pesanan' && <OrdersView orders={orders} setOrders={setOrders} notify={notify} />}
          {view === 'pelanggan' && <CustomersView />}
          {view === 'pengaturan' && <SettingsView notify={notify} />}
        </div>
      </div>
    </div>
  )
}
