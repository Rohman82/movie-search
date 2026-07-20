# 🎬 Movie Search

Aplikasi pencarian film dan menampilkan detail lengkap menggunakan TMDB API. Dibangun untuk mempraktikkan integrasi REST API, penanganan loading/error state, dan UI interaktif di React.

**🔗 Live Demo:** [movie-search-k3vif3duk-rohman.vercel.app](https://movie-search-k3vif3duk-rohman.vercel.app)

## ✨ Fitur

- Menampilkan film trending saat halaman pertama dibuka
- Pencarian film berdasarkan judul secara real-time
- Modal detail film (backdrop, genre, rating, sinopsis, durasi)
- Penanganan loading state dan error state
- Desain responsif untuk semua ukuran layar

## 🛠️ Tech Stack

- React
- Tailwind CSS
- TMDB REST API
- Vite

## 🚀 Menjalankan Secara Lokal

```bash
git clone https://github.com/Rohman82/movie-search.git
cd movie-search
npm install
```

Buat file `.env` di root folder, isi dengan API key TMDB:
```
VITE_TMDB_API_KEY=your_api_key_here
```

```bash
npm run dev
```

## 📌 Yang Dipelajari

Proyek ini membantu saya memahami cara kerja `fetch` dengan REST API eksternal, mengelola state asynchronous (loading, error, data), dan membangun komponen modal yang reusable.

## 📬 Kontak

- Email: sofairohman27@gmail.com
- Portfolio: [portfolio-rohman.vercel.app](https://portfolio-rohman.vercel.app)
