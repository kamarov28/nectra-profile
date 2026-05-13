'use client'

import { useContext } from 'react'
import { ThemeContext } from '@/app/layout'

export default function PricingSection() {
  const { isDark } = useContext(ThemeContext)

  const plans = [
    {
      name: 'Starter Plan',
      price: 'Rp. 900.000',
      period: '/month',
      description: 'Ideal untuk usaha kecil atau personal brand yang ingin memiliki kehadiran online dengan cepat.',
      buttonText: 'Choose Starter',
      features: [
        '1-3 Halaman Website (Profile, About, Contact)',
        'Hosting + Domain',
        'Free SSL',
        'Mobile Friendly',
        'Basic Support & Maintenance'
      ]
    },
    {
      name: 'Network Packages',
      price: 'Rp. 195.000',
      period: '/unit',
      description: 'Solusi praktis untuk menyediakan koneksi internet yang stabil dan mudah dikelola.',
      buttonText: 'Choose Access Point',
      features: [
        'Access Point Package',
        'Indoor atau Outdoor (Jarak hingga 30-50 Meter)',
        'Wi-Fi Stabil dan Mudah Dikelola',
        'Cocok untuk Kantor Kecil atau Rumah'
      ]
    },
    {
      name: 'Network Packages',
      price: 'Rp. 425.000',
      period: '/unit',
      description: 'Pilihan tepat untuk mengelola jaringan bisnis dengan kontrol dan keamanan yang lebih baik.',
      buttonText: 'Choose Mikrotik',
      features: [
        'Router Mikrotik Package',
        'Kontrol Bandwidth per User',
        'Blokir Aplikasi atau Situs Tertentu',
        'Monitoring Aktivitas Pengguna',
        'Filter QoS untuk Prioritas Internet'
      ]
    }
  ]

  return (
    <section id="pricing" className={`py-20 md:py-28 lg:py-32 transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-[#17153B] via-[#2E236C] to-[#433D8B]'
        : 'bg-gradient-to-br from-[#EAE9FD] via-[#D5D3FB] to-[#A7A2FF]'
    }`}>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section: Two-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 mb-16 md:mb-20 lg:mb-24">
          {/* Left Column: Label and Heading */}
          <div className="flex flex-col justify-start">
            {/* Label */}
            <div className="flex items-center gap-2 mb-6">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                isDark 
                  ? 'bg-[#A7A2FF] text-[#17153B]'
                  : 'bg-[#433D8B] text-white'
              }`}>
                Pricing
              </span>
              <span className={`text-sm md:text-base font-medium ${
                isDark ? 'text-[#EAE9FD]/70' : 'text-[#2E236C]/70'
              }`}>
                Specify Your Choice !
              </span>
            </div>

            {/* Heading */}
            <h2 className={`text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold leading-tight ${
              isDark ? 'text-white' : 'text-[#17153B]'
            }`}>
              Choose the Right Plan for Your Business
            </h2>
          </div>

          {/* Right Column: Description */}
          <div className="flex flex-col justify-center">
            <p className={`text-base md:text-lg leading-relaxed ${
              isDark ? 'text-[#EAE9FD]/85' : 'text-[#2E236C]/85'
            }`}>
              Kami menyediakan solusi IT yang fleksibel dan terjangkau untuk memenuhi kebutuhan website, jaringan, dan keamanan bisnis Anda. Pilih paket yang sesuai atau hubungi kami untuk solusi custom.
            </p>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`h-full flex flex-col p-6 md:p-8 rounded-2xl border transition-all duration-300 hover:shadow-xl ${
                isDark
                  ? 'bg-white/5 border-white/10 hover:border-[#A7A2FF]/50'
                  : 'bg-white border-[#A7A2FF]/30 hover:border-[#A7A2FF]'
              }`}
            >
              {/* Plan Name */}
              <h3 className={`text-lg md:text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-[#17153B]'}`}>
                {plan.name}
              </h3>

              {/* Price Section */}
              <div className="mb-4 flex items-baseline gap-1">
                <span className={`text-3xl md:text-4xl font-bold ${isDark ? 'text-[#A7A2FF]' : 'text-[#433D8B]'}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ${isDark ? 'text-[#EAE9FD]/60' : 'text-[#2E236C]/60'}`}>
                  {plan.period}
                </span>
              </div>

              {/* Description */}
              <p className={`mb-6 text-sm leading-relaxed ${isDark ? 'text-[#EAE9FD]/80' : 'text-[#2E236C]/80'}`}>
                {plan.description}
              </p>

              {/* What Include Section */}
              <div className="mb-8">
                <p className={`text-sm font-semibold mb-4 ${isDark ? 'text-white' : 'text-[#17153B]'}`}>
                  What Include :
                </p>
                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <svg className={`w-4 h-4 mt-1 flex-shrink-0 ${isDark ? 'text-[#A7A2FF]' : 'text-[#433D8B]'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className={`text-sm ${isDark ? 'text-[#EAE9FD]/85' : 'text-[#2E236C]/85'}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Button - Push to bottom */}
              <button className={`w-full py-3 rounded-full font-semibold transition-all duration-300 mt-auto ${
                isDark
                  ? 'bg-gradient-to-r from-[#A7A2FF] to-[#433D8B] text-[#17153B] hover:shadow-lg hover:-translate-y-0.5'
                  : 'bg-gradient-to-r from-[#433D8B] to-[#2E236C] text-white hover:shadow-lg hover:-translate-y-0.5'
              }`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* See All Button */}
        <div className="text-center mt-12">
          <button className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
            isDark
              ? 'bg-[#433D8B] text-white hover:bg-[#2E236C]'
              : 'bg-[#433D8B] text-white hover:bg-[#2E236C]'
          }`}>
            See All
          </button>
        </div>
      </div>
    </section>
  )
}
