'use client'

import { useContext } from 'react'
import { ThemeContext } from '@/app/layout'

export default function AboutUsSection({ noBg = false }) {
  const { isDark } = useContext(ThemeContext)

  const services = [
    {
      title: 'Website Development',
      description: 'Kami membangun website modern, responsif, dan SEO-friendly untuk memperkuat kehadiran digital bisnis Anda. Setiap website dirancang dengan tampilan yang menarik, mudah diakses di berbagai perangkat, dan dioptimalkan untuk mendukung pertumbuhan bisnis secara profesional.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75 3.54-2.31-2.92c-.3-.38-.92-.42-1.3-.09-.38.33-.39.94-.05 1.31l3.15 4c.19.24.49.38.81.38.32 0 .62-.14.81-.38l3.59-4.62c.34-.37.32-.98-.05-1.31-.37-.34-.99-.3-1.3.09z" />
        </svg>
      )
    },
    {
      title: 'Network Solutions',
      description: 'Kami menyediakan layanan instalasi jaringan LAN & Wi-Fi dengan konfigurasi firewall dan router yang aman. Infrastruktur jaringan yang kami bangun memastikan koneksi yang stabil, komunikasi bisnis yang lancar, dan perlindungan terhadap potensi ancaman keamanan.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 13H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-6c0-.55-.45-1-1-1zM7 19c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM20 3H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1zm-13 8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
        </svg>
      )
    },
    {
      title: 'CCTV & Security Solution',
      description: 'Kami menghadirkan solusi keamanan lengkap dengan pemasangan CCTV profesional, konfigurasi sistem yang tepat, dan fitur pemantauan yang andal. Layanan ini memberikan perlindungan 24/7 untuk menjaga aset bisnis Anda tetap aman dan terlindungi.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.72-7 8.77V12H5V6.3l7-3.11v8.8z" />
        </svg>
      )
    }
  ]

  return (
    <section id="about" className={`py-20 md:py-28 lg:py-32 transition-colors duration-300 ${
      noBg ? 'bg-transparent' : (isDark 
        ? 'bg-gradient-to-br from-[#17153B] via-[#2E236C] to-[#433D8B]' 
        : 'bg-gradient-to-br from-[#EAE9FD] via-[#D5D3FB] to-[#A7A2FF]')
    }`}>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section: Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 mb-16 md:mb-20 lg:mb-24">
          {/* Left Column: Label and Heading */}
          <div className="flex flex-col justify-start">
            {/* Label */}
            <div className="flex items-center gap-2 mb-6">
              <img src="/logo4.png" alt="star" className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
              <p className={`text-xs md:text-sm font-medium tracking-widest uppercase ${
                isDark ? 'text-[#A7A2FF]' : 'text-[#433D8B]'
              }`}>
                About Us
              </p>
            </div>

            {/* Heading */}
            <h2 className={`text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold leading-tight ${
              isDark ? 'text-white' : 'text-[#17153B]'
            }`}>
              Empowering Businesses Through Secure IT Solutions
            </h2>
          </div>

          {/* Right Column: Description */}
          <div className="flex flex-col justify-center">
            <p className={`text-base md:text-lg leading-relaxed ${
              isDark ? 'text-[#EAE9FD]/85' : 'text-[#2E236C]/85'
            }`}>
              Kami menyediakan layanan profesional dalam pengembangan website, infrastruktur jaringan yang stabil, serta sistem keamanan lengkap untuk membantu bisnis berkembang dengan percaya diri.
            </p>
          </div>
        </div>

        {/* Bottom Section: Three Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`flex flex-col h-full p-6 md:p-8 rounded-2xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                isDark
                  ? 'bg-white/5 border-white/10 hover:border-[#A7A2FF]/50'
                  : 'bg-white border-[#A7A2FF]/30 hover:border-[#A7A2FF]'
              }`}
            >
              {/* Icon Container */}
              <div className={`w-12 h-12 md:w-14 md:h-14 rounded-lg flex items-center justify-center mb-5 flex-shrink-0 ${
                isDark ? 'bg-[#A7A2FF]/20 text-[#A7A2FF]' : 'bg-[#A7A2FF]/20 text-[#433D8B]'
              }`}>
                {service.icon}
              </div>

              {/* Title */}
              <h3 className={`text-lg md:text-xl font-bold mb-4 ${
                isDark ? 'text-white' : 'text-[#17153B]'
              }`}>
                {service.title}
              </h3>

              {/* Description */}
              <p className={`leading-relaxed flex-grow ${
                isDark ? 'text-[#EAE9FD]/80' : 'text-[#2E236C]/80'
              }`}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
