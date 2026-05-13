# 📚 NECTRA Website - Complete Documentation Index

Welcome to the NECTRA Website documentation hub! Berikut adalah panduan lengkap untuk memahami, menjalankan, dan mengembangkan website ini.

---

## 📖 Dokumentasi yang Tersedia

### 1. **PROJECT_SUMMARY.md** 📋
   - **Isi:** Ringkasan lengkap project
   - **Untuk:** Memahami struktur dan fitur keseluruhan
   - **Baca jika:** Ingin overview project

### 2. **SETUP_GUIDE.md** 🚀
   - **Isi:** Panduan instalasi dan menjalankan project
   - **Untuk:** Memulai development
   - **Baca jika:** Ingin setup project di komputer baru

### 3. **DARK_LIGHT_MODE_GUIDE.md** 🌓
   - **Isi:** Penjelasan detail implementasi dark/light mode
   - **Untuk:** Memahami theme system
   - **Baca jika:** Ingin customize atau debug theme

### 4. **CODE_SNIPPETS.md** 💻
   - **Isi:** Code lengkap dari setiap komponen
   - **Untuk:** Reference saat coding
   - **Baca jika:** Mencari contoh kode spesifik

### 5. **README.md** (Original) 📝
   - **Isi:** Project overview dari Next.js
   - **Untuk:** Informasi umum
   - **Baca jika:** Ingin info teknis Next.js

---

## 🎯 Quick Start

### 1️⃣ First Time Setup
```bash
# Clone atau download project
cd nectra-profile

# Install dependencies
npm install

# Run development server
npm run dev

# Akses di browser
# http://localhost:3000
```

### 2️⃣ Cek Dark/Light Mode
- Klik button di **navbar** (top-right) → Theme berubah
- Klik button di **banner** (di kata "growth") → Theme berubah
- **Refresh page** → Theme tetap sama (tersimpan di localStorage)

### 3️⃣ Test Responsive
- Press **F12** untuk buka DevTools
- Press **Ctrl + Shift + M** untuk toggle mobile view
- Cek tampilan di berbagai ukuran

---

## 📁 Struktur Dokumentasi

```
nectra-profile/
├── PROJECT_SUMMARY.md          ← Mulai dari sini!
├── SETUP_GUIDE.md              ← Setup project
├── DARK_LIGHT_MODE_GUIDE.md    ← Understand theming
├── CODE_SNIPPETS.md            ← Reference kode
├── README.md                   ← Original Next.js README
│
└── src/
    ├── app/
    │   ├── layout.js           ← Theme context
    │   ├── page.js             ← Homepage
    │   └── globals.css         ← Global styles
    │
    └── components/
        ├── HeroSection.js
        ├── AboutUsSection.js
        ├── ServicesSection.js
        ├── WhyChooseUs.js
        ├── PricingSection.js
        ├── navbar.js
        └── Footer.js
```

---

## 🎨 Fitur Utama Website

### ✨ Dark Mode
- Default tema adalah **Dark Mode**
- Soft purple gradient background
- Warna: #17153B, #2E236C, #433D8B

### ✨ Light Mode
- Terang dengan gradient ungu
- Warna: #F5F3FF, #D5D3FB, #A7A2FF

### ✨ Responsive Design
- **Mobile:** 375px - 767px
- **Tablet:** 768px - 1023px  
- **Desktop:** 1024px+

### ✨ Components
1. **HeroSection** - Banner dengan theme toggle di "growth"
2. **AboutUsSection** - 3 service cards (NEW)
3. **ServicesSection** - Service tabs + cards
4. **WhyChooseUs** - Logo + 4 benefits + sphere
5. **PricingSection** - 3 pricing plans
6. **Navbar** - Fixed navigation + theme toggle
7. **Footer** - Links + contact info

---

## 🔍 Dokumentasi Spesifik

### Untuk Mengerti Implementasi

**Dark/Light Mode?**
→ Baca: [DARK_LIGHT_MODE_GUIDE.md](DARK_LIGHT_MODE_GUIDE.md)

**Struktur Keseluruhan?**
→ Baca: [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

**Kode Component Spesifik?**
→ Baca: [CODE_SNIPPETS.md](CODE_SNIPPETS.md)

**Setup dari Awal?**
→ Baca: [SETUP_GUIDE.md](SETUP_GUIDE.md)

---

## 💡 Common Tasks

### 🎯 Task: Mengubah Warna

1. Buka file component yang ingin diubah
2. Cari hex color code (#17153B, #433D8B, dll)
3. Ganti dengan warna baru
4. Save dan lihat hasilnya di browser

**Contoh:**
```javascript
// Sebelum
className="text-[#A7A2FF]"

// Sesudah
className="text-[#FF5733]"
```

### 🎯 Task: Menambah Section Baru

1. Buat component baru di `src/components/NewSection.js`
2. Copy structure dari component lain
3. Import di `src/app/page.js`
4. Tambahkan ke main return

### 🎯 Task: Mengubah Text Content

1. Cari file component yang sesuai
2. Edit text langsung di JSX
3. Save → browser auto-refresh

### 🎯 Task: Menambah Page Baru

1. Buat folder di `src/app/about/` (contoh)
2. Buat file `page.js` di folder tersebut
3. Tulis component
4. Access di `localhost:3000/about`

---

## 🚀 Deployment

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
```bash
npm run build
# Push .next folder ke Netlify
```

### Option 3: Self-hosted
```bash
npm run build
npm start
```

---

## 🔧 Tools & Technologies

- **Framework:** Next.js 14
- **Styling:** Tailwind CSS
- **Components:** React
- **State:** React Context API
- **Icons:** SVG
- **Images:** Next.js Image

---

## 📝 Color Palette Reference

### Dark Mode (Default)
| Hex | Usage |
|-----|-------|
| #17153B | Primary background |
| #2E236C | Secondary background |
| #433D8B | Accent color |
| #A7A2FF | Light text |
| #EAE9FD | Secondary text |

### Light Mode
| Hex | Usage |
|-----|-------|
| #F5F3FF | Primary background |
| #EAE9FD | Secondary background |
| #D5D3FB | Tertiary background |
| #433D8B | Accent color |
| #A7A2FF | Highlights |

---

## 🤔 FAQ

**Q: Tema tidak berubah saat di-toggle?**
A: 
- Buka DevTools (F12)
- Check console untuk errors
- Pastikan localStorage enabled

**Q: Tombol theme tidak terlihat?**
A:
- Refresh page
- Clear cache (Ctrl+Shift+Del)
- Check console

**Q: Website tidak responsif?**
A:
- Check Tailwind classes
- Verify breakpoints (md:, lg:)
- Test di DevTools mobile view

**Q: Logo tidak muncul?**
A:
- Pastikan `/public/logo.png` ada
- Check file size dan format
- Restart dev server

**Q: Port 3000 sudah digunakan?**
A:
```bash
npm run dev -- -p 3001
```

---

## 📞 Support & Troubleshooting

### Umum Errors & Solutions

**Error: "Cannot find module"**
```bash
npm install
npm run dev
```

**Error: "Build failed"**
```bash
rm -rf .next
npm run build
```

**Error: "Page not loading"**
```bash
npm install
npm run build
npm start
```

---

## ✅ Pre-deployment Checklist

- [ ] Semua pages load tanpa error
- [ ] Theme toggle bekerja sempurna
- [ ] Responsive di mobile/tablet/desktop
- [ ] Semua links berfungsi
- [ ] Images display correctly
- [ ] Console tidak ada error
- [ ] Performance OK
- [ ] SEO tags added
- [ ] Analytics configured

---

## 📚 Additional Resources

### Official Docs
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [React Documentation](https://react.dev)

### Helpful Tutorials
- Next.js 14 App Router
- Tailwind CSS Responsive Design
- React Context API

---

## 🎉 Selesai!

Anda telah mempelajari dokumentasi NECTRA Website!

### Langkah Selanjutnya:

1. **Setup project** → [SETUP_GUIDE.md](SETUP_GUIDE.md)
2. **Pahami struktur** → [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
3. **Pelajari theming** → [DARK_LIGHT_MODE_GUIDE.md](DARK_LIGHT_MODE_GUIDE.md)
4. **Lihat code** → [CODE_SNIPPETS.md](CODE_SNIPPETS.md)
5. **Mulai develop!** 🚀

---

## 📞 Quick Links

| Dokumen | Link | Tujuan |
|---------|------|--------|
| Setup | [SETUP_GUIDE.md](SETUP_GUIDE.md) | Mulai dev |
| Summary | [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) | Overview |
| Theme | [DARK_LIGHT_MODE_GUIDE.md](DARK_LIGHT_MODE_GUIDE.md) | Theming |
| Code | [CODE_SNIPPETS.md](CODE_SNIPPETS.md) | Reference |

---

**Created with ❤️ for NECTRA Website**

**Last Updated:** January 2026

**Version:** 1.0.0

