# 🚀 NECTRA Website - Setup & Deployment Guide

## 📋 Prerequisites

Sebelum menjalankan project, pastikan Anda memiliki:

- **Node.js** 18+ (Cek dengan: `node --version`)
- **npm** 9+ (Cek dengan: `npm --version`)
- **Git** (optional, untuk version control)

---

## 📦 Installation & Setup

### Step 1: Install Dependencies
```bash
cd c:\xampp\htdocs\nectra-profile
npm install
```

**Durasi:** ~2-3 menit (tergantung internet speed)

### Step 2: Verifikasi Instalasi
```bash
npm --version
node --version
```

---

## 🏃 Menjalankan Project

### Development Mode
```bash
npm run dev
```

**Output:**
```
  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local
```

**Akses:** Buka browser dan navigasi ke `http://localhost:3000`

### Production Build
```bash
npm run build
```

**Output:**
```
  ✓ Compiled successfully
  - Build time: ~45s
```

### Run Production Build
```bash
npm start
```

---

## 🔍 Verifikasi Setup

### Test 1: Homepage Loads
- [ ] Buka `http://localhost:3000`
- [ ] Lihat banner "We support growth"
- [ ] Navbar dan footer terlihat

### Test 2: Theme Toggle
- [ ] Click button di navbar (top-right)
- [ ] Warna berubah dari gelap ke terang
- [ ] Click button di banner growth
- [ ] Tema berubah lagi
- [ ] Refresh page - tema tetap sama

### Test 3: Navigation
- [ ] Click "Home" → Scroll ke banner
- [ ] Click "About" → Scroll ke About section
- [ ] Click "Service" → Scroll ke Service section
- [ ] Click "Contact" → Scroll ke footer

### Test 4: Responsive
- [ ] Buka DevTools (F12)
- [ ] Toggle device toolbar
- [ ] Test di mobile (375px)
- [ ] Test di tablet (768px)
- [ ] Test di desktop (1024px)

### Test 5: Buttons
- [ ] Click "Get Started" button
- [ ] Click pricing buttons
- [ ] All buttons should respond

---

## 📁 Project Structure

```
nectra-profile/
├── public/
│   ├── logo.png          ← Logo file dari sini
│   ├── globe.svg
│   └── favicon.ico
│
├── src/
│   ├── app/
│   │   ├── layout.js     ← Theme context setup
│   │   ├── page.js       ← Homepage
│   │   └── globals.css   ← Global styles
│   │
│   └── components/
│       ├── HeroSection.js
│       ├── AboutUsSection.js
│       ├── ServicesSection.js
│       ├── WhyChooseUs.js
│       ├── PricingSection.js
│       ├── navbar.js
│       └── Footer.js
│
├── package.json
├── tailwind.config.js
├── next.config.mjs
└── README.md
```

---

## 🎯 File Penting yang Dibuat/Dimodifikasi

### New Components Created:
- ✅ `src/components/HeroSection.js` - Banner dengan theme toggle
- ✅ `src/components/AboutUsSection.js` - About section baru

### Updated Components:
- ✅ `src/app/layout.js` - Theme Context
- ✅ `src/app/page.js` - Import semua komponen
- ✅ `src/app/globals.css` - Dark/light mode CSS
- ✅ `src/components/navbar.js` - Theme toggle button
- ✅ `src/components/Footer.js` - Dark/light mode support
- ✅ `src/components/ServicesSection.js` - Updated styling
- ✅ `src/components/PricingSection.js` - Updated styling
- ✅ `src/components/WhyChooseUs.js` - Logo integration

---

## 🌐 Fitur Website

### 1. Dark/Light Mode
```
☀️ Light Mode (Soft Purple Gradient)
🌙 Dark Mode (Dark Purple Gradient) - Default
```

### 2. Navigation
- Navbar tetap di atas (sticky)
- Mobile hamburger menu
- Active link indicators

### 3. Sections
1. **Hero Banner**
   - Tagline
   - "We support growth" dengan toggle button
   - CTA button

2. **About Section**
   - 3 service cards

3. **Services Section**
   - Service tabs
   - Skills listing

4. **Why Choose Us**
   - Logo display
   - 4 benefits
   - Animated sphere

5. **Pricing**
   - 3 pricing plans
   - Features listing

6. **Footer**
   - Links
   - Contact info
   - Social media

---

## 🔧 Environment Setup

### Development Tools Recommended:
```bash
# VS Code Extensions:
- Tailwind CSS IntelliSense
- Prettier - Code formatter
- ES7+ React/Redux/React-Native snippets
```

### Browser Extensions Recommended:
```
- React Developer Tools
- Next.js DevTools
```

---

## 🛠️ Troubleshooting

### Error: "Cannot find module"
**Solution:**
```bash
npm install
npm run dev
```

### Error: "Port 3000 already in use"
**Solution:**
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Then run dev again:
npm run dev
```

### Error: "Build failed"
**Solution:**
```bash
# Clear next cache
rm -rf .next
npm run build
```

### Theme not saving
**Solution:**
1. Check localStorage enabled in browser
2. Clear browser cache (Ctrl+Shift+Del)
3. Check console for errors (F12)

---

## 📱 Responsive Testing Checklist

### Mobile (375px)
- [ ] Banner fully visible
- [ ] Text readable
- [ ] Hamburger menu works
- [ ] Cards stack vertically
- [ ] Buttons clickable

### Tablet (768px)
- [ ] 2-column layouts
- [ ] Images proper size
- [ ] Navigation works
- [ ] Pricing cards grid

### Desktop (1024px+)
- [ ] Full layout displays
- [ ] Animations smooth
- [ ] Hover effects work
- [ ] All sections visible

---

## 🎨 Customization Guide

### Change Logo
```javascript
// In components/navbar.js, Footer.js, WhyChooseUs.js
<Image
  src="/your-logo.png"  // Change here
  alt="Logo"
  width={40}
  height={40}
/>
```

### Change Colors
```javascript
// Update in components: search for color hex codes
// #17153B, #2E236C, #433D8B, #A7A2FF, #EAE9FD

// Example:
className={isDark ? 'text-white' : 'text-[#17153B]'}
//                                              ↑↑↑↑↑↑↑
//                                    Change color here
```

### Change Text Content
```javascript
// Update directly in component JSX
// Example in HeroSection.js:
<p>Kami menyediakan layanan...</p>
//  ↑ Change this text
```

### Change Section Order
```javascript
// In src/app/page.js
export default function Home() {
  return (
    <main>
      <HeroSection />
      {/* Reorder sections here */}
      <AboutUsSection />
      <ServicesSection />
      <WhyChooseUs />
      <PricingSection />
    </main>
  )
}
```

---

## 📊 Performance Tips

### Build Optimization
```bash
# Analyze bundle size
npm install -D @next/bundle-analyzer
```

### Image Optimization
```javascript
// Use Next.js Image component (already done)
<Image
  src="/image.png"
  alt="Description"
  width={200}
  height={200}
/>
```

### CSS Optimization
```bash
# Tailwind CSS automatically purges unused styles
# No additional config needed
```

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Option 2: Netlify
```bash
# Build first
npm run build

# Deploy .next folder
# Push to Git, connect Netlify
```

### Option 3: Self-hosted
```bash
# Build
npm run build

# Copy .next folder dan package.json to server
# Run: npm start
```

---

## 📝 Git Commands (Optional)

```bash
# Initialize git
git init

# Add files
git add .

# Commit
git commit -m "Initial commit: NECTRA website"

# Add remote
git remote add origin <your-repo-url>

# Push
git push -u origin main
```

---

## 🔐 Security Checklist

- [ ] No API keys in code
- [ ] Environment variables configured
- [ ] Dependencies up to date
- [ ] HTTPS enabled
- [ ] Form validation
- [ ] XSS protection

---

## 📈 Next Steps

After successful setup:

1. **Customize Content**
   - Update company info
   - Change images/logos
   - Update contact details

2. **Add Features**
   - Contact form
   - Blog section
   - Gallery
   - Team section

3. **SEO Optimization**
   - Meta tags
   - Sitemap
   - robots.txt

4. **Analytics**
   - Google Analytics
   - Hotjar
   - Plausible

5. **Deployment**
   - Choose hosting
   - Set custom domain
   - Configure SSL

---

## 🆘 Support & Resources

### Official Documentation:
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Docs](https://react.dev)

### Useful Commands:
```bash
npm --version          # Check npm version
node --version         # Check Node version
npm list               # List installed packages
npm update             # Update packages
npm cache clean --force # Clear npm cache
```

---

## ✅ Final Checklist

Before going live:

- [ ] All pages load without errors
- [ ] Theme toggle works on all pages
- [ ] Responsive on mobile/tablet/desktop
- [ ] Links working correctly
- [ ] Images displaying properly
- [ ] Performance acceptable
- [ ] No console errors
- [ ] Accessibility tested
- [ ] SEO tags added
- [ ] Analytics configured

---

## 📞 Quick Support

### Common Issues & Solutions:

**Q: Halaman tidak load?**
A: Pastikan `npm install` sudah dijalankan

**Q: Theme tidak berubah?**
A: Buka DevTools (F12) check console errors

**Q: Port 3000 sudah digunakan?**
A: Jalankan: `npm run dev -- -p 3001`

**Q: Bundle terlalu besar?**
A: Jalankan: `npm run build` untuk optimasi

---

## 🎉 Selesai!

Website NECTRA sudah siap digunakan!

**Untuk menjalankan:**
```bash
cd c:\xampp\htdocs\nectra-profile
npm run dev
```

**Akses di:**
```
http://localhost:3000
```

---

**Terima kasih telah menggunakan NECTRA Website! 🚀**

