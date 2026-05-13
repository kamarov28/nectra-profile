'use client'

import { useContext, useState } from 'react'
import { ThemeContext } from '@/app/layout'
import Image from 'next/image'

function ServiceCard({ service, expanded, onToggle, animationDelay, isDark }) {
  return (
    <div
      onClick={() => onToggle(service.id)}
      className={`cursor-pointer transition-all duration-300 rounded-2xl border backdrop-blur-sm animate-float ${
        isDark
          ? 'bg-white/10 border-white/20 hover:border-[#A7A2FF]/50 hover:shadow-lg'
          : 'bg-white border-white/60 hover:border-[#A7A2FF]/70 hover:shadow-lg'
      } ${expanded ? 'p-6' : 'p-4 md:p-5'}`}
      style={{
        animation: `float 3s ease-in-out infinite`,
        animationDelay: animationDelay
      }}
    >
      {/* Icon and Title */}
      <div className="flex items-start gap-3 mb-3">
        <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center flex-shrink-0`}>
          <Image
            src={service.image}
            alt={service.title}
            width={48}
            height={48}
            className="object-contain"
          />
        </div>
        <div className="flex-grow">
          <h3 className={`text-sm md:text-base font-bold ${
            isDark ? 'text-white' : 'text-[#17153B]'
          }`}>
            {service.title}
          </h3>
        </div>
      </div>

      {!expanded && (
        <p className={`text-xs md:text-sm line-clamp-2 ${
          isDark ? 'text-[#EAE9FD]/70' : 'text-[#2E236C]/70'
        }`}>
          {service.shortDesc}
        </p>
      )}

      {expanded && (
        <p className={`text-sm md:text-base leading-relaxed ${
          isDark ? 'text-[#EAE9FD]/85' : 'text-[#2E236C]/85'
        }`}>
          {service.fullDesc}
        </p>
      )}

      {!expanded && (
        <p className={`text-xs md:text-sm mt-2 font-medium ${
          isDark ? 'text-[#A7A2FF]' : 'text-[#433D8B]'
        }`}>
          Learn more
        </p>
      )}
    </div>
  )
}

export default function InteractiveServicesSection() {
  const { isDark } = useContext(ThemeContext)
  const [expandedCard, setExpandedCard] = useState(null)

  const services = [
    {
      id: 'website',
      title: 'Website Development',
      shortDesc: 'Custom websites designed for performance, usability, and scalability.',
      fullDesc: 'Kami menyediakan layanan pembuatan website profesional yang dirancang sesuai kebutuhan bisnis. Tampilan modern, responsif di semua device, dan siap digunakan untuk operasional maupun branding',
      position: 'left-top',
      image: '/web.png'
    },
    {
      id: 'network',
      title: 'Network Configuration',
      shortDesc: 'Stable and secure network setup for home and business environments.',
      fullDesc: 'Kami menyediakan layanan konfigurasi dan penataan jaringan agar koneksi lebih stabil, aman, dan optimal untuk aktivitas kerja sehari-hari.',
      position: 'left-bottom',
      image: '/network.png'
    },
    {
      id: 'cctv',
      title: 'CCTV & Security Systems',
      shortDesc: 'CCTV installation to monitor and protect your workspace.',
      fullDesc: 'Kami menyediakan layanan pemasangan CCTV dengan instalasi rapi serta sistem pemantauan real-time untuk menjaga keamanan area rumah maupun bisnis.',
      position: 'right',
      image: '/cctv.png'
    }
  ]

  const toggleCard = (id) => {
    setExpandedCard(expandedCard === id ? null : id)
  }

  const leftTopService = services.find(s => s.id === 'website')
  const leftBottomService = services.find(s => s.id === 'network')
  const rightService = services.find(s => s.id === 'cctv')

  return (
    <section className={`py-20 md:py-28 lg:py-32 transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-[#17153B] via-[#2E236C] to-[#433D8B]' 
        : 'bg-gradient-to-br from-[#EAE9FD] via-[#D5D3FB] to-[#A7A2FF]'
    }`}>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4 md:mb-6 ${
            isDark ? 'text-white' : 'text-[#17153B]'
          }`}>
            Complete IT Services for Modern Business Needs
          </h2>
          <p className={`text-base md:text-lg max-w-2xl mx-auto mb-8 ${
            isDark ? 'text-[#EAE9FD]/85' : 'text-[#2E236C]/85'
          }`}>
            We provide professional web development, network configuration and CCTV installation to support secure and efficient operations.
          </p>

          {/* View Our Services Button */}
          <button className={`inline-flex items-center gap-3 px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
            isDark
              ? 'bg-[#2E236C] text-white border border-[#A7A2FF]/50 hover:border-[#A7A2FF] hover:shadow-lg'
              : 'bg-[#17153B] text-white border border-[#433D8B] hover:shadow-lg'
          }`}>
            View Our Services
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>

        {/* Main Content Area */}
        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 lg:gap-8">
          {/* Left Column - Service Cards */}
          <div className="w-full lg:w-1/4 flex flex-col gap-6">
            <ServiceCard
              service={leftTopService}
              expanded={expandedCard === 'website'}
              onToggle={toggleCard}
              animationDelay="0s"
              isDark={isDark}
            />

            <ServiceCard
              service={leftBottomService}
              expanded={expandedCard === 'network'}
              onToggle={toggleCard}
              animationDelay="0.2s"
              isDark={isDark}
            />
          </div>

          {/* Center - Phone Image with Shadow */}
          <div className="w-full lg:w-1/2 flex justify-center relative py-8 md:py-12">
            <div className="relative h-[600px] md:h-[700px] w-full flex items-center justify-center">
              {/* Phone Image - Enlarged */}
              <Image
                src="/handphone.png"
                alt="Nectra IT Services Mobile App"
                width={350}
                height={700}
                className="relative z-10 object-contain drop-shadow-2xl"
                priority
              />

              {/* Blurry White Shadow covering bottom half */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-1/2 bg-gradient-to-t from-white/50 to-transparent blur-3xl rounded-full z-0 pointer-events-none"></div>
            </div>
          </div>

          {/* Right Column - CCTV Card */}
          <div className="w-full lg:w-1/4">
            <ServiceCard
              service={rightService}
              expanded={expandedCard === 'cctv'}
              onToggle={toggleCard}
              animationDelay="0.4s"
              isDark={isDark}
            />
          </div>
        </div>
      </div>

      {/* Animation Keyframes */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
      `}</style>
    </section>
  )
}
