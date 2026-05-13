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
    { name: 'Service', href: '#service' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 pt-2 px-3 sm:pt-3 sm:px-4 md:pt-4 md:px-6`}>
      <div className={`max-w-7xl mx-auto rounded-full transition-all duration-300 ${
        isScrolled 
          ? isDark 
            ? 'bg-[#17153B]/80 backdrop-blur-xl border border-white/10 shadow-2xl'
            : 'bg-white/80 backdrop-blur-xl border border-[#A7A2FF]/20 shadow-2xl'
          : isDark
          ? 'bg-transparent'
          : 'bg-transparent'
      }`}>
        <div className="flex justify-between items-center px-3 sm:px-4 md:px-8 py-2 sm:py-3 md:py-5">
          {/* Logo */}
          <Link href="#home" className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0 min-w-0">
            <Image
              src="/logo.png"
              alt="NECTRA Logo"
              width={32}
              height={32}
              className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 flex-shrink-0"
            />
            <span className={`font-bold text-xs sm:text-sm md:text-lg md:text-xl tracking-tight truncate ${isDark ? 'text-white' : 'text-[#17153B]'}`}>
              NECTRA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors duration-300 relative group ${
                  isDark 
                    ? 'text-white/70 hover:text-white' 
                    : 'text-[#17153B]/70 hover:text-[#17153B]'
                }`}
              >
                {item.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 ${
                  isDark ? 'bg-[#A7A2FF]' : 'bg-[#433D8B]'
                } group-hover:w-full transition-all duration-300`}></span>
              </a>
            ))}
          </div>

          {/* Right Side: Theme Toggle and CTA */}
          <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`p-1.5 sm:p-2 rounded-full transition-all duration-300 ${
                isDark
                  ? 'bg-white/10 hover:bg-white/20 text-[#A7A2FF]'
                  : 'bg-[#433D8B]/10 hover:bg-[#433D8B]/20 text-[#433D8B]'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v6m0 6v6M23 12h-6m-6 0H1M20.485 3.515l-4.242 4.242m-8.486 0l-4.242-4.242M20.485 20.485l-4.242-4.242m-8.486 0l-4.242 4.242" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                </svg>
              )}
            </button>

            {/* CTA Button */}
            <button className={`hidden sm:block px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 md:py-2.5 rounded-full font-semibold text-xs sm:text-sm md:text-base transition-all duration-300 ${
              isDark
                ? 'bg-[#A7A2FF] text-[#17153B] hover:shadow-lg hover:shadow-[#A7A2FF]/40'
                : 'bg-[#433D8B] text-white hover:shadow-lg hover:shadow-[#433D8B]/40'
            }`}>
              Get Started
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden p-1.5 sm:p-2 rounded-lg transition-colors ${
                isDark
                  ? 'bg-white/10 hover:bg-white/20 text-white'
                  : 'bg-[#433D8B]/10 hover:bg-[#433D8B]/20 text-[#17153B]'
              }`}
              aria-label="Toggle menu"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`lg:hidden px-3 sm:px-4 pb-4 sm:pb-6 space-y-3 sm:space-y-4 border-t ${
            isDark ? 'border-white/10' : 'border-[#A7A2FF]/20'
          }`}>
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`block text-xs sm:text-sm font-medium transition-colors ${
                  isDark 
                    ? 'text-white/70 hover:text-white' 
                    : 'text-[#17153B]/70 hover:text-[#17153B]'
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