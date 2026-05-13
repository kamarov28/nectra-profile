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