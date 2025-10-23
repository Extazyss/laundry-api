// index.js
// API CRUD sederhana untuk layanan Cuci Baju

require('dotenv').config(); // 🔹 Memuat variabel dari file .env
const express = require('express');
const app = express();

// Gunakan PORT dari .env, jika tidak ada gunakan default 3000
const PORT = process.env.PORT || 3000;

app.use(express.json());

// ==================== DATA SEMENTARA ====================
// Data dummy (belum terhubung ke database)
let baju = [
  { id: 1, nama: 'Kemeja Putih', status: 'Proses' },
  { id: 2, nama: 'Kaos Hitam', status: 'Selesai' },
];

// ==================== ROUTES CRUD ====================

// [1] GET semua data atau filter status
app.get('/items', (req, res) => {
  const { status } = req.query;
  if (status) {
    const filtered = baju.filter(item => item.status.toLowerCase() === status.toLowerCase());
    res.json(filtered);
  } else {
    res.json(baju);
  }
});

// [2] GET data berdasarkan ID
app.get('/items/:id', (req, res) => {
  const item = baju.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ message: 'Data baju tidak ditemukan' });
  res.json(item);
});

// [3] POST tambah data baru
app.post('/items', (req, res) => {
  const { nama, status } = req.body;
  const newItem = { id: baju.length + 1, nama, status };
  baju.push(newItem);
  res.status(201).json({
    message: 'Data baju berhasil ditambahkan',
    data: newItem
  });
});

// [4] PUT ubah data berdasarkan ID
app.put('/items/:id', (req, res) => {
  const { nama, status } = req.body;
  const item = baju.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ message: 'Data baju tidak ditemukan' });

  if (nama) item.nama = nama;
  if (status) item.status = status;

  res.json({
    message: 'Data baju berhasil diperbarui',
    data: item
  });
});

// [5] DELETE hapus data berdasarkan ID
app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  baju = baju.filter(i => i.id !== id);
  res.json({ message: `Data baju dengan ID ${id} berhasil dihapus` });
});

// ==================== ROUTE UTAMA ====================
app.get('/', (req, res) => {
  res.send('API Cuci Baju aktif ✅');
});

// ==================== KONFIGURASI UNTUK DEPLOY ====================

// Jalankan server hanya jika bukan di produksi (lokal)
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

// Ekspor app agar bisa dijalankan di Vercel
module.exports = app;
