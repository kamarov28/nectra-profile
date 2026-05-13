'use client'

import { useState, useEffect } from 'react'

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true) // Default dark karena design kamu dark

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'light') {
      setIsDark(false)
      document.documentElement.classList.remove('dark')
    } else {
      setIsDark(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleTheme = () => {
    if (!isDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
    setIsDark(!isDark)
  }

  return (
    <div className="fixed top-1/2 right-8 transform -translate-y-1/2 z-40 hidden lg:block">
      <div className="flex flex-col items-center">
        <div className="flex flex-col items-center space-y-4">
          <span className="text-white/70 text-xs font-medium -rotate-90 whitespace-nowrap mb-10">
            We support
          </span>
          
          <div className="flex flex-col items-center space-y-2">
            <span className="text-white/70 text-xs">gr</span>
            
            <button
              onClick={toggleTheme}
              className="relative w-12 h-6 rounded-full bg-gradient-to-r from-[#A7A2FF] to-[#433D8B] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#A7A2FF]"
              aria-label="Toggle theme"
            >
              <div
                className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform duration-300 ${
                  isDark ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
            
            <span className="text-white/70 text-xs">wth</span>
          </div>
          
          <span className="text-white/70 text-xs font-medium rotate-90 whitespace-nowrap mt-10">
            of your business
          </span>
        </div>
      </div>
    </div>
  )
}