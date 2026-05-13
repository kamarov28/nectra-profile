# 💻 NECTRA Website - Code Snippets Reference

Dokumentasi lengkap dari semua komponen dan code yang telah dibuat.

---

## 📌 Table of Contents

1. [Theme Context Setup](#theme-context-setup)
2. [HeroSection Component](#herosection-component)
3. [Navbar Component](#navbar-component)
4. [AboutUsSection Component](#aboutussection-component)
5. [ServicesSection Component](#servicessection-component)
6. [WhyChooseUs Component](#whychooseus-component)
7. [PricingSection Component](#pricingsection-component)
8. [Footer Component](#footer-component)
9. [Global CSS](#global-css)

---

## Theme Context Setup

**File:** `src/app/layout.js`

```javascript
'use client'

import './globals.css'
import Navbar from '@/components/navbar'
import Footer from '@/components/Footer'
import { createContext, useState, useEffect } from 'react'

export const ThemeContext = createContext()

export default function RootLayout({ children }) {
  const [isDark, setIsDark] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setIsDark(savedTheme === 'dark')
    }
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    localStorage.setItem('theme', newTheme ? 'dark' : 'light')
    document.documentElement.classList.toggle('light', !newTheme)
  }

  if (!mounted) {
    return (
      <html lang="id">
        <head>
          <title>NECTRA - Technology & Security Solutions</title>
          <meta name="description" content="Empowering Businesses Through Secure IT Solutions" />
          <link rel="icon" href="/favicon.ico" />
        </head>
        <body>
          <div>Loading...</div>
        </body>
      </html>
    )
  }

  return (
    <html lang="id" className={!isDark ? 'light' : ''}>
      <head>
        <title>NECTRA - Technology & Security Solutions</title>
        <meta name="description" content="Empowering Businesses Through Secure IT Solutions" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <ThemeContext.Provider value={{ isDark, toggleTheme }}>
          <Navbar />
          {children}
          <Footer />
        </ThemeContext.Provider>
      </body>
    </html>
  )
}
```

---

## HeroSection Component

**File:** `src/components/HeroSection.js`

**Key Features:**
- Theme toggle button dalam banner (menggantikan "O" di growth)
- Icon arrow dalam lingkaran
- Icon lingkaran di samping "of your business"
- Responsive design
- Gradient backgrounds yang berubah sesuai theme

```javascript
'use client'

import { useContext } from 'react'
import { ThemeContext } from '@/app/layout'

export default function HeroSection() {
  const { isDark, toggleTheme } = useContext(ThemeContext)

  return (
    <section 
      id="home" 
      className={`min-h-screen flex items-center justify-center relative overflow-hidden transition-colors duration-300 ${
        isDark 
          ? 'bg-gradient-to-br from-[#17153B] via-[#2E236C] to-[#433D8B]' 
          : 'bg-gradient-to-br from-[#EAE9FD] via-[#D5D3FB] to-[#A7A2FF]'
      }`}
    >
      {/* Background blur elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 ${isDark ? 'bg-[#A7A2FF]/10' : 'bg-[#A7A2FF]/20'} rounded-full blur-3xl`}></div>
        <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 ${isDark ? 'bg-[#433D8B]/20' : 'bg-[#433D8B]/10'} rounded-full blur-3xl`}></div>
      </div>

      <div className="container-custom text-center py-20 px-4 md:px-8">
        {/* Top Subtitle */}
        <div className="mb-6 animate-fade-in">
          <p className={`text-sm md:text-base font-medium tracking-widest ${
            isDark ? 'text-[#A7A2FF]' : 'text-[#433D8B]'
          }`}>
            Web Development, Network Solution, Security Solution
          </p>
        </div>

        {/* We Support with Arrow Icon */}
        <div className="mb-8 flex items-center justify-center gap-3 flex-wrap animate-fade-in">
          <span className={`text-lg md:text-xl font-semibold ${isDark ? 'text-white' : 'text-[#17153B]'}`}>
            We support
          </span>
          <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center ${
            isDark ? 'bg-white/10 border border-[#A7A2FF]' : 'bg-white/30 border border-[#433D8B]'
          }`}>
            <svg className={`w-5 h-5 md:w-6 md:h-6 ${isDark ? 'text-[#A7A2FF]' : 'text-[#433D8B]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.658 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
          </div>
        </div>

        {/* Main Heading - Growth with Toggle Button */}
        <h1 className={`text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight animate-slide-up ${
          isDark ? 'text-white' : 'text-[#17153B]'
        }`}>
          <span className="block">gr</span>
          <span className="block flex items-center justify-center gap-3 my-2 flex-wrap">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`relative w-16 h-10 rounded-full transition-all duration-300 ${
                isDark 
                  ? 'bg-gradient-to-r from-[#A7A2FF] to-[#433D8B]' 
                  : 'bg-white/60 border-2 border-[#433D8B]'
              }`}
              aria-label="Toggle theme"
            >
              <div className={`absolute top-1 w-8 h-8 rounded-full transition-all duration-300 flex items-center justify-center ${
                isDark 
                  ? 'right-1 bg-[#17153B]' 
                  : 'left-1 bg-white'
              }`}>
                {isDark ? (
                  <svg className="w-4 h-4 text-[#A7A2FF]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M21.64 15.89c-.786 0-1.5-.487-1.776-1.217a6.5 6.5 0 0010.261-7.415c.385.156.785.237 1.195.237 2.21 0 4-1.79 4-4s-1.79-4-4-4c-1.976 0-3.664 1.437-3.99 3.318-.346-.067-.695-.102-1.051-.102-3.537 0-6.537 2.5-6.537 5.587 0 .41.041.813.121 1.206-1.224-.537-2.578-.879-3.981-.879C2.239 6.891 0 9.129 0 11.915c0 2.786 2.239 5.024 5.002 5.024h15.638z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 text-[#A7A2FF]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 18.5a6.5 6.5 0 110-13 6.5 6.5 0 010 13zm0-11a4.5 4.5 0 100 9 4.5 4.5 0 000-9zM11 0h2v3h-2V0zm0 19h2v3h-2v-3zM3.515 2.1l1.414-1.414 2.121 2.121-1.414 1.414-2.121-2.121zm14.142 14.142l1.414-1.414 2.121 2.121-1.414 1.414-2.121-2.121zM3.515 19.9l2.121-2.121 1.414 1.414-2.121 2.121-1.414-1.414zm14.142-14.142l2.121-2.121 1.414 1.414-2.121 2.121-1.414-1.414zM0 11v2h3v-2H0zm18 0v2h3v-2h-3z" />
                  </svg>
                )}
              </div>
            </button>
            <span>wth</span>
          </span>
        </h1>

        {/* Subheading - of your business */}
        <div className="mb-8 flex items-center justify-center gap-2 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className={`w-8 h-8 rounded-full ${isDark ? 'bg-[#A7A2FF]/20 border border-[#A7A2FF]' : 'bg-[#433D8B]/20 border border-[#433D8B]'}`}></div>
          <p className={`text-2xl md:text-3xl font-semibold ${isDark ? 'text-white' : 'text-[#17153B]'}`}>
            of your business
          </p>
        </div>

        {/* Description Text */}
        <div className="max-w-2xl mx-auto mb-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <p className={`text-base md:text-lg leading-relaxed ${
            isDark ? 'text-[#EAE9FD]' : 'text-[#2E236C]'
          }`}>
            Kami menyediakan layanan pengembangan website modern, solusi CCTV yang andal,<br className="hidden md:block" />
            dan konfigurasi jaringan yang aman untuk mendukung pertumbuhan bisnis Anda.
          </p>
        </div>

        {/* CTA Button */}
        <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <button className={`px-10 py-4 font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:scale-105 ${
            isDark
              ? 'bg-gradient-to-r from-[#A7A2FF] to-[#433D8B] text-white'
              : 'bg-gradient-to-r from-[#433D8B] to-[#2E236C] text-white'
          }`}>
            Get Started
          </button>
        </div>
      </div>
    </section>
  )
}
```

---

## Navbar Component

**File:** `src/components/navbar.js`

```javascript
'use client'

import { useState, useEffect, useContext } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ThemeContext } from '@/app/layout'

export default function Navbar() {
  const { isDark, toggleTheme } = useContext(ThemeContext)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Service', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? isDark 
          ? 'bg-[#17153B]/90 backdrop-blur-md border-b border-white/10'
          : 'bg-white/90 backdrop-blur-md border-b border-[#A7A2FF]/20'
        : isDark
        ? 'bg-transparent'
        : 'bg-transparent'
    }`}>
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          {/* Logo with Image */}
          <Link href="#home" className="flex items-center space-x-2">
            <Image
              src="/logo.png"
              alt="NECTRA Logo"
              width={40}
              height={40}
              className="w-10 h-10"
            />
            <span className={`font-bold text-xl tracking-tight ${isDark ? 'text-white' : 'text-[#17153B]'}`}>
              NECTRA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`font-medium transition-colors relative group ${
                  isDark 
                    ? 'text-white/80 hover:text-white' 
                    : 'text-[#17153B]/80 hover:text-[#17153B]'
                }`}
              >
                {item.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 ${
                  isDark ? 'bg-[#A7A2FF]' : 'bg-[#433D8B]'
                } group-hover:w-full transition-all duration-300`}></span>
              </a>
            ))}
          </div>

          {/* Theme Toggle and Mobile Menu */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all duration-300 ${
                isDark
                  ? 'bg-white/10 hover:bg-white/20 text-[#A7A2FF]'
                  : 'bg-[#433D8B]/10 hover:bg-[#433D8B]/20 text-[#433D8B]'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  {/* Moon icon */}
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  {/* Sun icon */}
                </svg>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isDark
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#17153B] hover:bg-[#433D8B]/10'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`md:hidden pb-4 border-t ${
            isDark 
              ? 'border-white/10 bg-[#17153B]/50' 
              : 'border-[#A7A2FF]/20 bg-white/50'
          }`}>
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`block px-4 py-2 transition-colors ${
                  isDark
                    ? 'text-white/80 hover:text-white hover:bg-white/5'
                    : 'text-[#17153B]/80 hover:text-[#17153B] hover:bg-[#433D8B]/5'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
```

---

## AboutUsSection Component

**File:** `src/components/AboutUsSection.js`

```javascript
'use client'

import { useContext } from 'react'
import { ThemeContext } from '@/app/layout'

export default function AboutUsSection() {
  const { isDark } = useContext(ThemeContext)

  const services = [
    {
      title: 'Website Development',
      description: 'Kami menciptakan website modern, responsif, dan berkinerja tinggi menggunakan teknologi terkini untuk meningkatkan kehadiran digital bisnis Anda.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75 3.54-2.31-2.92c-.3-.38-.92-.42-1.3-.09-.38.33-.39.94-.05 1.31l3.15 4c.19.24.49.38.81.38.32 0 .62-.14.81-.38l3.59-4.62c.34-.37.32-.98-.05-1.31-.37-.34-.99-.3-1.3.09z" />
        </svg>
      )
    },
    // ... more services
  ]

  return (
    <section id="about" className={`py-20 transition-colors duration-300 ${
      isDark ? 'bg-[#17153B]' : 'bg-[#F5F3FF]'
    }`}>
      <div className="container-custom">
        {/* ... content */}
      </div>
    </section>
  )
}
```

---

## Global CSS

**File:** `src/app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');

@layer base {
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-family: 'Poppins', sans-serif;
    scroll-behavior: smooth;
  }

  body {
    @apply antialiased text-white; 
    min-height: 100vh;
    font-family: 'Poppins', sans-serif;
    background: linear-gradient(135deg, #17153B 0%, #2E236C 50%, #433D8B 100%);
  }

  html.light body {
    background: linear-gradient(135deg, #F5F3FF 0%, #EAE9FD 50%, #D5D3FB 100%);
    @apply text-[#17153B];
  }
}

@layer components {
  .container-custom {
    @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
  }

  .btn-primary {
    @apply px-8 py-3 bg-gradient-to-r from-[#A7A2FF] to-[#433D8B] text-white font-semibold rounded-full hover:shadow-lg transition-all;
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-in-out;
}

.animate-slide-up {
  animation: slideUp 0.6s ease-out;
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}
```

---

## Page Component

**File:** `src/app/page.js`

```javascript
import HeroSection from '@/components/HeroSection'
import AboutUsSection from '@/components/AboutUsSection'
import ServicesSection from '@/components/ServicesSection'
import WhyChooseUs from '@/components/WhyChooseUs'
import PricingSection from '@/components/PricingSection'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutUsSection />
      <ServicesSection />
      <WhyChooseUs />
      <PricingSection />
    </main>
  )
}
```

---

## Quick Usage Examples

### Using Context dalam Component

```javascript
import { useContext } from 'react'
import { ThemeContext } from '@/app/layout'

export default function MyComponent() {
  const { isDark, toggleTheme } = useContext(ThemeContext)

  return (
    <div className={isDark ? 'bg-[#17153B]' : 'bg-[#F5F3FF]'}>
      <button onClick={toggleTheme}>
        {isDark ? 'Light Mode' : 'Dark Mode'}
      </button>
    </div>
  )
}
```

### Conditional Styling Pattern

```javascript
// Simple
className={isDark ? 'text-white' : 'text-[#17153B]'}

// With transitions
className={`transition-colors duration-300 ${
  isDark 
    ? 'text-white hover:text-[#A7A2FF]'
    : 'text-[#17153B] hover:text-[#433D8B]'
}`}

// Complex styling
className={`p-4 rounded-lg border ${
  isDark
    ? 'bg-white/5 border-white/10 text-white hover:bg-white/10'
    : 'bg-[#433D8B]/5 border-[#A7A2FF]/20 text-[#17153B] hover:bg-[#433D8B]/10'
}`}
```

---

**Dokumentasi Lengkap Selesai! 🎉**

