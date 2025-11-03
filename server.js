// server.js
// Praktikum 5 - RESTful CRUD API
// Nama: Muhammad Nur Ihsan
// NIM: 230104040214

const express = require('express');
const app = express();
const PORT = 3000;

// Middleware untuk parsing JSON
app.use(express.json());

// Data produk (in-memory storage)
let products = [
  {
    id: 1,
    name: "Laptop Asus ROG",
    price: 15000000,
    stock: 5
  },
  {
    id: 2,
    name: "Mouse Logitech",
    price: 250000,
    stock: 20
  }
];

// Counter untuk ID auto-increment
let nextId = 3;

// ==================== ENDPOINTS ====================

// ROOT - Test endpoint
app.get('/', (req, res) => {
  res.json({
    message: "API Products - Praktikum 5 WSE",
    author: "Muhammad Nur Ihsan - 230104040214"
  });
});

// 1. GET ALL PRODUCTS - Mengambil semua produk
app.get('/products', (req, res) => {
  res.status(200).json({
    success: true,
    message: "Berhasil mengambil semua produk",
    data: products
  });
});

// 2. GET PRODUCT BY ID - Mengambil produk berdasarkan ID
app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: `Produk dengan ID ${id} tidak ditemukan`,
      data: null
    });
  }
  
  res.status(200).json({
    success: true,
    message: "Berhasil mengambil detail produk",
    data: product
  });
});

// 3. POST - Menambah produk baru
app.post('/products', (req, res) => {
  const { name, price, stock } = req.body;
  
  // Validasi input
  if (!name || !price || stock === undefined) {
    return res.status(400).json({
      success: false,
      message: "Data tidak lengkap. Harap isi name, price, dan stock",
      data: null
    });
  }
  
  // Validasi tipe data
  if (typeof price !== 'number' || typeof stock !== 'number') {
    return res.status(400).json({
      success: false,
      message: "Price dan stock harus berupa angka",
      data: null
    });
  }
  
  // Buat produk baru
  const newProduct = {
    id: nextId++,
    name,
    price,
    stock
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    message: "Produk berhasil ditambahkan",
    data: newProduct
  });
});

// 4. PUT - Update produk berdasarkan ID
app.put('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price, stock } = req.body;
  
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Produk dengan ID ${id} tidak ditemukan`,
      data: null
    });
  }
  
  // Validasi input
  if (!name || !price || stock === undefined) {
    return res.status(400).json({
      success: false,
      message: "Data tidak lengkap. Harap isi name, price, dan stock",
      data: null
    });
  }
  
  // Update produk
  products[productIndex] = {
    id,
    name,
    price,
    stock
  };
  
  res.status(200).json({
    success: true,
    message: "Produk berhasil diupdate",
    data: products[productIndex]
  });
});

// 5. DELETE - Hapus produk berdasarkan ID
app.delete('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Produk dengan ID ${id} tidak ditemukan`,
      data: null
    });
  }
  
  const deletedProduct = products[productIndex];
  products.splice(productIndex, 1);
  
  res.status(200).json({
    success: true,
    message: "Produk berhasil dihapus",
    data: deletedProduct
  });
});

// Error handling untuk route yang tidak ditemukan
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint tidak ditemukan",
    data: null
  });
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
  console.log(`📝 Nama: Muhammad Nur Ihsan`);
  console.log(`🎓 NIM: 230104040214`);
  console.log(`\n📌 Endpoint yang tersedia:`);
  console.log(`   GET    /products        - Lihat semua produk`);
  console.log(`   GET    /products/:id    - Lihat detail produk`);
  console.log(`   POST   /products        - Tambah produk baru`);
  console.log(`   PUT    /products/:id    - Update produk`);
  console.log(`   DELETE /products/:id    - Hapus produk`);
});