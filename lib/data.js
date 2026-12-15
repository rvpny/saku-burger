export const categories = ['Semua', 'Burger', 'Sides', 'Minuman', 'Dessert']

export const extras = [
  { id: 'patty', name: 'Extra Patty', price: 15000 },
  { id: 'cheese', name: 'Keju Amerika', price: 6000 },
  { id: 'bacon', name: 'Bacon Crispy', price: 8000 },
  { id: 'pickles', name: 'Acar Ekstra', price: 3000 },
  { id: 'sauce', name: 'Saku Sauce', price: 4000 },
]

const burgers = [
  {
    id: 'saku-smash',
    name: 'Saku Smash',
    category: 'Burger',
    price: 39000,
    desc: 'Double smash, keju Amerika, saku sauce, acar.',
    detail:
      'Dua patty sapi 45 gram dipanggang di atas besi panas sampai pinggirnya renyah. Keju dilelehkan di atas patty, bukan di samping. Roti dipanggang mentega.',
    tag: 'Signature',
    stock: 24,
    popular: true,
    kcal: 640,
  },
  {
    id: 'bacon-jam',
    name: 'Bacon Jam',
    category: 'Burger',
    price: 45000,
    desc: 'Smash patty, bacon jam rumahan, cheddar, bawang panggang.',
    detail:
      'Bacon dimasak lambat dengan gula aren dan kopi sampai jadi jam. Manis-asin, lengket, sedikit berasap. Cheddar tua dan bawang panggang menyeimbangkan.',
    tag: 'Favorit',
    stock: 16,
    popular: true,
    kcal: 720,
  },
  {
    id: 'chili-crunch',
    name: 'Chili Crunch',
    category: 'Burger',
    price: 42000,
    desc: 'Patty ganda, chili crunch, keju, mayo limau.',
    detail:
      'Chili crunch cabai rawit kering ditumis bawang putih. Pedasnya datang belakangan, mayo limau meredamnya. Untuk yang berani.',
    tag: 'Pedas',
    stock: 12,
    popular: true,
    kcal: 690,
  },
  {
    id: 'mushroom-melt',
    name: 'Mushroom Melt',
    category: 'Burger',
    price: 44000,
    desc: 'Jamur tumis, keju Swiss, patty smash, aioli.',
    detail:
      'Jamur kancing ditumis mentega sampai airnya habis. Swiss meleleh di antara patty dan jamur, aioli bawang putih di roti bawah.',
    tag: 'Vegetarian friendly',
    stock: 10,
    popular: false,
    kcal: 610,
  },
  {
    id: 'saku-chicken',
    name: 'Saku Chicken',
    category: 'Burger',
    price: 38000,
    desc: 'Ayam crispy, slaw, mayo pedas, acar.',
    detail:
      'Paha ayam dimarinasi buttermilk lalu digoreng dua kali. Slaw segar dan mayo pedas bikin gigitannya tetap ringan.',
    tag: 'Ayam',
    stock: 20,
    popular: false,
    kcal: 580,
  },
  {
    id: 'veggie-smash',
    name: 'Veggie Smash',
    category: 'Burger',
    price: 36000,
    desc: 'Patty tempe-jamur, keju, tomat panggang, aioli.',
    detail:
      'Tempe dan jamur digiling kasar, dipanggang sampai kecoklatan. Tanpa daging, tetap berumami. Bisa tanpa keju.',
    tag: 'Vegetarian',
    stock: 8,
    popular: false,
    kcal: 520,
  },
]

const sides = [
  {
    id: 'fries',
    name: 'Shoestring Fries',
    category: 'Sides',
    price: 22000,
    desc: 'Kentang tipis, garing, garam laut.',
    detail: 'Dipoto ganda: 140°C dulu, 180°C saat dipesan. Garam laut dan sedikit bubuk bawang.',
    tag: 'Wajib',
    stock: 40,
    popular: true,
    kcal: 320,
  },
  {
    id: 'cheese-fries',
    name: 'Cheese Fries',
    category: 'Sides',
    price: 28000,
    desc: 'Fries, saus keju cheddar, jalapeño.',
    detail: 'Saus keju dari cheddar asli, bukan bubuk. Jalapeño irisan menambah asam-pedas.',
    tag: 'Favorit',
    stock: 30,
    popular: true,
    kcal: 410,
  },
  {
    id: 'onion-rings',
    name: 'Onion Rings',
    category: 'Sides',
    price: 24000,
    desc: 'Bawang bombai, tepung ringan, saus ranch.',
    detail: 'Bawang bombai manis dipotong tebal, dicelup adonan ringan, digoreng sekali agar tidak berminyak.',
    tag: 'Garing',
    stock: 22,
    popular: false,
    kcal: 290,
  },
  {
    id: 'slaw',
    name: 'House Slaw',
    category: 'Sides',
    price: 15000,
    desc: 'Kubis, wortel, dressing buttermilk.',
    detail: 'Diproduksi tiap pagi. Asam, segar, sedikit manis. Peredam paling jujur setelah burger.',
    tag: 'Segar',
    stock: 25,
    popular: false,
    kcal: 120,
  },
]

const drinks = [
  {
    id: 'root-beer-float',
    name: 'Root Beer Float',
    category: 'Minuman',
    price: 24000,
    desc: 'Root beer, es krim vanila.',
    detail: 'Root beer dingin dengan satu scoop es krim vanila. Diseduh sendiri, tanpa pemanis berlebih.',
    tag: 'Klasik',
    stock: 18,
    popular: true,
    kcal: 210,
  },
  {
    id: 'lemonade',
    name: 'Lemonade',
    category: 'Minuman',
    price: 18000,
    desc: 'Lemon segar, sedikit madu.',
    detail: 'Perasan lemon asli setiap gelas, bukan sirup. Bisa tanpa madu.',
    tag: 'Segar',
    stock: 30,
    popular: false,
    kcal: 90,
  },
  {
    id: 'vanilla-shake',
    name: 'Vanilla Shake',
    category: 'Minuman',
    price: 26000,
    desc: 'Es krim vanila, susu, whipped cream.',
    detail: 'Diblender tebal saat dipesan. Tambah espresso untuk jadi shake kopi.',
    tag: 'Tebal',
    stock: 15,
    popular: true,
    kcal: 380,
  },
  {
    id: 'es-teh',
    name: 'Es Teh Manis',
    category: 'Minuman',
    price: 12000,
    desc: 'Teh tubruk, gula batu, dingin.',
    detail: 'Teh hitam seduh pagi, disaring, disajikan dingin. Manisnya bisa diminta kurang.',
    tag: 'Rumahan',
    stock: 50,
    popular: false,
    kcal: 70,
  },
]

const desserts = [
  {
    id: 'soft-serve',
    name: 'Soft Serve',
    category: 'Dessert',
    price: 18000,
    desc: 'Vanila lembut, saus karamel asin.',
    detail: 'Saus karamel dimasak dengan sedikit garam laut. Cup kecil, cocok setelah burger.',
    tag: 'Manis',
    stock: 20,
    popular: true,
    kcal: 230,
  },
  {
    id: 'apple-pie',
    name: 'Apple Pie Bites',
    category: 'Dessert',
    price: 22000,
    desc: 'Apel kayu manis, kulit renyah, 4 potong.',
    detail: 'Isi apel dimasak dengan kayu manis dan pala. Digoreng saat dipesan, disajikan panas.',
    tag: 'Hangat',
    stock: 12,
    popular: false,
    kcal: 260,
  },
]

export const products = [...burgers, ...sides, ...drinks, ...desserts]

export const getProduct = (id) => products.find((p) => p.id === id)

export const paymentMethods = [
  { id: 'qris', name: 'QRIS', desc: 'Semua e-wallet & m-banking', icon: 'qris' },
  { id: 'va', name: 'Virtual Account', desc: 'BCA · Mandiri · BNI · BRI', icon: 'va' },
  { id: 'gopay', name: 'GoPay', desc: 'Saldo atau cicilan', icon: 'wallet' },
  { id: 'ovo', name: 'OVO', desc: 'Saldo OVO', icon: 'wallet' },
  { id: 'cod', name: 'Bayar di Tempat', desc: 'Tunai atau kartu saat ambil', icon: 'cash' },
]

export const hours = [
  { day: 'Senin–Kamis', time: '11.00–23.00' },
  { day: 'Jumat–Sabtu', time: '11.00–24.00' },
  { day: 'Minggu', time: '11.00–22.00' },
]

export const formatRupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')
