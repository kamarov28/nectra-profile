'use client'

import { useContext } from 'react'
import { ThemeContext } from '@/app/layout'

export default function ServicesSection({ noBg = false }) {
  const { isDark } = useContext(ThemeContext)

  const services = [
    {
      name: 'Website Development',
      description: 'Kami membuat website modern, responsif, dan SEO-friendly untuk membangun citra bisnis yang profesional dan mudah diakses di berbagai perangkat.',
      features: ['Company Profile Website', 'Blogspad & CMS Integration', 'Custom Web Application', 'Custom UI/UX Design', 'Design Responsive', 'Website Optimization & Maintenance']
    },
    {
      name: 'Network Solutions',
      description: 'Kami menyediakan jaringan LAN atau Wi-Fi yang stabil dan aman dengan konfigurasi firewall dan router untuk mendukung koneksi bisnis yang lancar.',
      features: ['LAN & Wi-Fi Installation', 'Network Configuration & Troubleshooting', 'Firewall & Router Setup', 'Bandwidth Optimization', 'Network Security Enhancement', 'VPN & Remote Access Setup']
    },
    {
      name: 'CCTV & Security Systems',
      description: 'Kami menghadirkan solusi CCTV lengkap dengan instalasi profesional dan pemantauan 24/7 untuk menjaga keamanan aset bisnis Anda.',
      features: ['CCTV Camera Installation', 'Remote Monitoring Setup', 'Night Vision', 'Integrated Security Systems', 'Cloud Video Storage', 'Maintenance & Support']
    }
  ]

  return (
    <section id="services" className={`py-20 md:py-28 lg:py-32 transition-colors duration-300 ${
      noBg ? 'bg-transparent' : (isDark 
        ? 'bg-gradient-to-br from-[#17153B] via-[#2E236C] to-[#433D8B]'
        : 'bg-gradient-to-br from-[#EAE9FD] via-[#D5D3FB] to-[#A7A2FF]')
    }`}>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section: Two-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 mb-16 md:mb-20 lg:mb-24">
          {/* Left Column: Label and Heading */}
          <div className="flex flex-col justify-start">
            {/* Tab/Label */}
            <div className="inline-flex items-center gap-2 mb-6 w-fit">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                isDark 
                  ? 'bg-[#A7A2FF] text-[#17153B]'
                  : 'bg-[#433D8B] text-white'
              }`}>
                Service
              </span>
              <span className={`text-sm md:text-base font-medium ${
                isDark ? 'text-[#EAE9FD]/70' : 'text-[#2E236C]/70'
              }`}>
                What We Can Do?
              </span>
            </div>

            {/* Heading */}
            <h2 className={`text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold leading-tight ${
              isDark ? 'text-white' : 'text-[#17153B]'
            }`}>
              Empowering your business with reliable digital & security solutions.
            </h2>
          </div>

          {/* Right Column: Supporting Paragraph */}
          <div className="flex flex-col justify-center">
            <p className={`text-base md:text-lg leading-relaxed ${
              isDark ? 'text-[#EAE9FD]/85' : 'text-[#2E236C]/85'
            }`}>
              Tim ahli kami siap membantu mulai dari pembuatan website hingga pengaturan jaringan dan sistem keamanan yang mendukung pertumbuhan bisnis Anda.
            </p>
          </div>
        </div>

        {/* Service Cards Grid: 2-1 Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* First two cards */}
          {services.slice(0, 2).map((service, index) => (
            <div
              key={index}
              className={`p-6 md:p-8 rounded-2xl border transition-all duration-300 hover:shadow-xl ${
                isDark
                  ? 'bg-white/5 border-white/10 hover:border-[#A7A2FF]/50'
                  : 'bg-white border-[#A7A2FF]/30 hover:border-[#A7A2FF]'
              }`}
            >
              <h3 className={`text-lg md:text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#17153B]'}`}>
                {service.name}
              </h3>
              <p className={`text-sm md:text-base leading-relaxed mb-6 ${isDark ? 'text-[#EAE9FD]/80' : 'text-[#2E236C]/80'}`}>
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
                      isDark
                        ? 'bg-[#A7A2FF]/20 text-[#A7A2FF]/90'
                        : 'bg-[#A7A2FF]/20 text-[#433D8B]'
                    }`}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* Third card - centered, spans both columns */}
          <div className="col-span-1 md:col-span-2 flex justify-center">
            <div className="w-full md:max-w-2xl">
              <div
                className={`p-6 md:p-8 rounded-2xl border transition-all duration-300 hover:shadow-xl ${
                  isDark
                    ? 'bg-white/5 border-white/10 hover:border-[#A7A2FF]/50'
                    : 'bg-white border-[#A7A2FF]/30 hover:border-[#A7A2FF]'
                }`}
              >
                <h3 className={`text-lg md:text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#17153B]'}`}>
                  {services[2].name}
                </h3>
                <p className={`text-sm md:text-base leading-relaxed mb-6 ${isDark ? 'text-[#EAE9FD]/80' : 'text-[#2E236C]/80'}`}>
                  {services[2].description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {services[2].features.map((feature, idx) => (
                    <span
                      key={idx}
                      className={`px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
                        isDark
                          ? 'bg-[#A7A2FF]/20 text-[#A7A2FF]/90'
                          : 'bg-[#A7A2FF]/20 text-[#433D8B]'
                      }`}
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}