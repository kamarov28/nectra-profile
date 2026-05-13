'use client'

import './globals.css'
import Navbar from '@/components/navbar'
import Footer from '@/components/Footer'
import { createContext, useState, useEffect } from 'react'

export const ThemeContext = createContext()

export default function RootLayout({ children }) {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') {
      return true
    }

    return localStorage.getItem('theme') !== 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('light', !isDark)
  }, [isDark])

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    localStorage.setItem('theme', newTheme ? 'dark' : 'light')
    document.documentElement.classList.toggle('light', !newTheme)
  }

  return (
    <html lang="id" className={!isDark ? 'light' : ''} suppressHydrationWarning>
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
