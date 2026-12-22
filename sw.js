/* synctoko.id (OmniAI) - service worker v2026.10.185 (Paket 164 aplikasi HP Owner = owner.html baru (desain Gemini) + gambar karakter img/*.webp disimpan; Paket 162 aplikasi Gudang = gudang.html ringan, disimpan lebih dulu; index.html tidak lagi diunduh saat pasang - disimpan saat pertama dibuka; Paket 161 desain Gudang terang dikunci + Admin Gudang hanya aplikasi Gudang; Paket 160 Paket 159 halaman pasang ala Play Store, draf form, foto produk tanpa request; Paket 158 mobile-first + PWA: navigationPreload, laman 2,5 dtk, aset Laras disimpan; Paket 157 Pembelian, Bundling, Harga, Pelanggan, KPI staf, satukan produk, tur data contoh, Laras + Tiket; Paket 156 tombol menu ikut animasi, tur visual novel, penampil bukti, pesanan Shopee ditarik dari API; Paket 155 sapaan Laras + tur, tombol menu samping, tombol Google/Facebook statis, lampiran file Catatan Developer, Kontak Pemasok ringkas; Paket 154 tindak lanjut laporan kesehatan; Paket 153 Laras sapaan sampai pinggang, menautkan Google bersih, Kesehatan Sistem penuh grafik; Paket 152 Masuk rapi + menautkan Google, Catatan Developer lapang, Kesehatan Sistem; Paket 151 satu alur bayar, Masuk Laras 2x, menu Akun, staf tanpa approval, status resi asli; Paket 150 Beranda billboard Laras, logo satu sumber, onboarding 3 tahap + penawaran paket, Masuk email di atas, Laras bersih; Paket 149 judul tab dinamis, foto produk cepat (simpanan foto), Masuk 1 layar, onboarding Laras; Paket 148 privasi pembeli, CRM Software, Daftar Pesanan ringkas, Antrean Cetak; Paket 147 Penjualan SaaS, Antrean Cetak 2 kolom, riwayat cetak, Kelola Pelanggan, Kontrol Pengiriman, Finance 4 KPI, Laras pemandu, PWA Gudang & Owner · Paket 146 Finance satu kartu biaya, menu per peran · Paket 145 Edge Function dirampingkan · Paket 144 Tagihan QRIS, Pusat Bantuan tiket · Paket 143 Beranda Laras & login anti-kedip · Paket 142 landing -> app.synctoko.id · Paket 141 logo & loader · Paket 140 Katalog & Sambungkan Toko · Paket 139 palet hangat & legal · Paket 138 brand synctoko.id · Paket 137 · Paket 132 · Paket 131 keamanan · Paket 130 · Paket 129 · Paket 128: + aplikasi HP goodang Owner & goodang Gudang; dibuat Paket 121, DN-294): buka cepat & tetap bisa dipakai tanpa internet.
   - Halaman (index.html dsb.): JARINGAN DULU maks 3,5 detik -> versi baru langsung terpakai; bila lambat / offline
     dipakai salinan terakhir di perangkat (lalu diperbarui diam-diam saat jaringan kembali).
   - Ikon, manifest, font & pustaka CDN: simpanan dulu, diperbarui di latar (stale-while-revalidate).
   - TIDAK PERNAH menyimpan panggilan API / data (POST, Supabase Functions & Storage) - data offline diurus aplikasi
     (simpanan lokal per layar + antrean kirim). */
var VERSI_SW = 'omniai-v2026.10.185';
var FOTO = 'omniai-foto-produk'; // v2026.10.170 (DN-261210-124102-742): foto produk marketplace disimpan di perangkat (tetap ada saat versi aplikasi naik)
var HALAMAN = VERSI_SW + '-halaman', ASET = VERSI_SW + '-aset';
var PRA = ['./gudang.html', './img/budi-scan.webp', './img/budi-cek.webp', './img/budi-kirim.webp', './img/budi-halo.webp', './img/laras-halo.webp', // v2026.10.185 (Paket 164): karakter banner
  './toko-gudang.html', './logo-synctoko-mark.webp', './apple-touch-icon-gudang.png', 'https://cdn.jsdelivr.net/npm/@zxing/library@0.20.0/umd/index.min.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './owner.html', './warehouse.html', './manifest-owner.json', './manifest-warehouse.json', './app.html', './manifest-app.json', './maskot-64.png', './syarat.html', './privasi.html',
  './manifest-pwa-gudang.json', './manifest-pwa-owner.json', './icon-gudang-192.png', './icon-owner-192.png', './favicon-synctoko-32.png', './favicon-synctoko-48.png', './favicon-synctoko-64.png', './favicon-synctoko-192.png', './laras/laras-01-sapa-ramah-128.webp', './laras/laras-10-empty-state-kardus-128.webp', './icon-maskable-512.png']; // v2026.10.179 (DN-784): + ikon maskable // v2026.10.168: PWA Gudang & Owner // v2026.10.156 (DN-837): satu aplikasi goodang // v2026.10.149 (DN-743): 2 aplikasi HP ikut tersimpan
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(HALAMAN).then(function (c) { return Promise.all(PRA.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () { }); })); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf(VERSI_SW) !== 0 && n !== FOTO; }).map(function (n) { return caches.delete(n); })); })
    .then(function () { if (self.registration.navigationPreload) return self.registration.navigationPreload.enable().catch(function () { }); }) // v2026.10.179 (DN-784): unduhan halaman dimulai bersamaan dengan service worker bangun -> buka lebih cepat di HP murah
    .then(function () { return self.clients.claim(); }));
});
function bolehAset(url) {
  if (url.origin === self.location.origin) return /\.(png|jpe?g|webp|svg|ico|webmanifest|json|woff2?|ttf|css)$/i.test(url.pathname);
  return /(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|unpkg\.com)$/i.test(url.hostname);
}
function denganBatas(p, ms) { return new Promise(function (ok, no) { var t = setTimeout(function () { no(new Error('lambat')); }, ms); p.then(function (r) { clearTimeout(t); ok(r); }, function (e) { clearTimeout(t); no(e); }); }); }
var OFFLINE_HTML = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;padding:24px;background:#2F3E5C;color:#fff"><h3>synctoko.id belum tersimpan di perangkat ini</h3><p>Buka sekali saat ada internet - setelah itu aplikasi bisa dibuka tanpa internet.</p></body>';
self.addEventListener('fetch', function (e) {
  var req = e.request; if (req.method !== 'GET') return;
  var url = new URL(req.url);
  // v2026.10.170 (DN-742 / DN-302): foto produk (CDN marketplace, proxy kecil wsrv.nl, Storage publik) = simpanan dulu -> tampil instan, maks 600 foto
  if ((req.destination === 'image' || /\.(jpe?g|png|webp|gif)(\?|$)/i.test(url.pathname)) && (/(susercontent\.com|shopee\.|ibyteimg\.com|byteimg\.com|tiktokcdn|tokopedia-static\.net|tokopedia\.net|lazcdn\.com|wsrv\.nl|googleusercontent\.com)$/i.test(url.hostname) || /\/storage\/v1\/(object|render\/image)\/public\//.test(url.pathname))) {
    e.respondWith(caches.open(FOTO).then(function (c) {
      return c.match(req, { ignoreVary: true }).then(function (m) {
        if (m) return m;
        return fetch(req).then(function (r) {
          if (r && (r.ok || r.type === 'opaque')) { c.put(req, r.clone()).then(function () { return c.keys(); }).then(function (k) { if (k.length > 600) return Promise.all(k.slice(0, k.length - 600).map(function (x) { return c.delete(x); })); }).catch(function () { }); }
          return r;
        });
      });
    }).catch(function () { return fetch(req); }));
    return;
  }
  if (/supabase\.co$/i.test(url.hostname) || /\/functions\/v1\//.test(url.pathname)) return; // API & file: selalu langsung
  if (req.mode === 'navigate') {
    var kunci = url.origin + url.pathname; // tanpa ?query / #hash -> 1 salinan per halaman
    var jaringan = Promise.resolve(e.preloadResponse).then(function (pr) { return pr || fetch(req, { cache: 'no-store' }); }).then(function (r) {
      if (r && r.ok) { var salin = r.clone(); caches.open(HALAMAN).then(function (c) { c.put(kunci, salin); }); }
      return r;
    });
    e.respondWith(denganBatas(jaringan, 2500).catch(function () { // v2026.10.179 (DN-784): 3,5 -> 2,5 dtk - sinyal gudang naik-turun, salinan di HP dipakai lebih cepat
      return caches.open(HALAMAN).then(function (c) { return c.match(kunci).then(function (m) { return m || (/gudang\.html$/.test(url.pathname) ? c.match('./gudang.html') : null) || c.match(url.origin + url.pathname.replace(/[^/]*$/, '') + 'index.html'); }).then(function (m) { return m || c.match('./index.html'); }); })
        .then(function (m) { return m || jaringan.catch(function () { return new Response(OFFLINE_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }); }); });
    }));
    return;
  }
  if (bolehAset(url)) {
    e.respondWith(caches.open(ASET).then(function (c) {
      return c.match(req).then(function (m) {
        var baru = fetch(req).then(function (r) { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(function () { return m; });
        return m || baru;
      });
    }));
  }
});
