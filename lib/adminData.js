export const adminStats = [
  { label: 'Penjualan hari ini', value: 'Rp 6.120.000', delta: '+9,8%', up: true },
  { label: 'Pesanan baru', value: '31', delta: '+7', up: true },
  { label: 'Pelanggan', value: '2.046', delta: '+24', up: true },
  { label: 'Produk aktif', value: '16', delta: '3 stok tipis', up: false },
]

export const salesChart = [
  { label: 'Sen', value: 42, total: '1,4 jt' },
  { label: 'Sel', value: 51, total: '1,7 jt' },
  { label: 'Rab', value: 38, total: '1,3 jt' },
  { label: 'Kam', value: 64, total: '2,2 jt' },
  { label: 'Jum', value: 78, total: '2,7 jt' },
  { label: 'Sab', value: 96, total: '3,4 jt' },
  { label: 'Min', value: 69, total: '2,4 jt' },
]

export const orders = [
  { id: 'SB-2041', customer: 'Dewi Lestari', items: 'Saku Smash × 2, Cheese Fries', total: 134000, status: 'Baru', time: '12:18', channel: 'Dine-in' },
  { id: 'SB-2040', customer: 'Budi Hartono', items: 'Bacon Jam × 1, Vanilla Shake', total: 71000, status: 'Diproses', time: '12:05', channel: 'Delivery' },
  { id: 'SB-2039', customer: 'Sari Wulandari', items: 'Chili Crunch × 1, Onion Rings', total: 66000, status: 'Dikirim', time: '11:47', channel: 'Delivery' },
  { id: 'SB-2038', customer: 'Andi Pratama', items: 'Saku Chicken × 2, Lemonade × 2', total: 112000, status: 'Selesai', time: '11:12', channel: 'Dine-in' },
  { id: 'SB-2037', customer: 'Maya Kusuma', items: 'Mushroom Melt × 1', total: 44000, status: 'Selesai', time: '10:40', channel: 'Takeaway' },
  { id: 'SB-2036', customer: 'Rizky Saputra', items: 'Veggie Smash × 2, Soft Serve', total: 90000, status: 'Selesai', time: '10:08', channel: 'Dine-in' },
]

export const customers = [
  { name: 'Dewi Lestari', email: 'dewi.l@mail.com', orders: 18, spent: 1640000, tier: 'Gold', joined: 'Jan 2025' },
  { name: 'Budi Hartono', email: 'budi.h@mail.com', orders: 11, spent: 890000, tier: 'Silver', joined: 'Mar 2025' },
  { name: 'Sari Wulandari', email: 'sari.w@mail.com', orders: 26, spent: 2480000, tier: 'Gold', joined: 'Nov 2024' },
  { name: 'Andi Pratama', email: 'andi.p@mail.com', orders: 5, spent: 380000, tier: 'Bronze', joined: 'Ags 2026' },
  { name: 'Maya Kusuma', email: 'maya.k@mail.com', orders: 8, spent: 610000, tier: 'Silver', joined: 'Feb 2026' },
  { name: 'Rizky Saputra', email: 'rizky.s@mail.com', orders: 13, spent: 1040000, tier: 'Silver', joined: 'Des 2025' },
]

export const initialNotifications = [
  { id: 1, title: 'Pesanan baru SB-2041', message: 'Dewi Lestari · 3 item · Rp 134.000', time: '2 mnt lalu', read: false },
  { id: 2, title: 'Stok menipis', message: 'Veggie Smash tersisa 8 porsi', time: '16 mnt lalu', read: false },
  { id: 3, title: 'Pembayaran diterima', message: 'SB-2040 · Virtual Account BCA', time: '31 mnt lalu', read: true },
  { id: 4, title: 'Ulasan baru', message: 'Sari W. memberi 5★ untuk Chili Crunch', time: '1 jam lalu', read: true },
]
