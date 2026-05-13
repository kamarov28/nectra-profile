'use client'

import { useContext } from 'react'
import { ThemeContext } from '@/app/layout'

export default function WhyChooseUs() {
  const { isDark } = useContext(ThemeContext)

  const benefits = [
    {
      title: 'Industry Expertise',
      description: 'Tim kami terdiri dari profesional berpengalaman dalam pengembangan web, rekayasa jaringan, dan solusi keamanan yang memahami kebutuhan bisnis modern.'
    },
    {
      title: 'Reliable Infrastructure',
      description: 'Kami merancang sistem jaringan dengan koneksi yang stabil dan aman untuk mendukung kelancaran operasional bisnis Anda.'
    },
    {
      title: 'Security & Compliance',
      description: 'Kami mengutamakan perlindungan data dengan standar keamanan dan regulasi terkini, sehingga aset bisnis Anda tetap aman.'
    },
    {
      title: 'End-to-End Solution',
      description: 'Dari pembuatan website hingga pemasangan CCTV dan konfigurasi jaringan, kami memberikan layanan lengkap dalam satu paket yang mudah dan efisien.'
    }
  ]

  return (
    <section id="why-choose-us" className={`relative z-10 py-20 md:py-28 lg:py-32 transition-colors duration-300 bg-[#17153B]`}>
      <div className="container-custom">
        {/* Logo and Heading */}
        <div className="flex items-center justify-center gap-4 mb-12 flex-wrap">
          <img src="/logo4.png" alt="star" className="w-6 h-6 md:w-8 md:h-8" />
          <h2 className={`text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#A7A2FF] to-white bg-clip-text text-transparent`}>
            Why Choose Us
          </h2>
          <img src="/logo4.png" alt="star" className="w-6 h-6 md:w-8 md:h-8" />
        </div>

        {/* Main Heading */}
        <div className="text-center mb-16 animate-fade-in">
          <h3 className={`text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#A7A2FF] to-white bg-clip-text text-transparent mb-4`}>
            What Sets Nectra in Technology & Security Solutions
          </h3>
        </div>

        {/* Benefits Grid - Icon Center, Benefits Left/Right */}
        <div className="grid md:grid-cols-3 gap-12 items-center">
          {/* Left Column - Benefits (Industry Expertise, Reliable Infrastructure) */}
          <div className="space-y-8">
            {benefits.slice(0, 2).map((benefit, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <h4 className={`text-lg font-bold mb-2 text-[#A7A2FF]`}>
                  {benefit.title}
                </h4>
                <p className={`leading-relaxed text-[#EAE9FD]/80`}>
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* Center Column - Globe/Sphere */}
          <div className="flex justify-center items-center order-first md:order-none">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Animated sphere background */}
              <div className={`absolute inset-0 rounded-full bg-gradient-to-br from-[#A7A2FF]/30 to-[#433D8B]/30 animate-pulse`}></div>
              
              {/* Logo Image in center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img src="/logo5.png" alt="center icon" className="w-32 h-32 md:w-48 md:h-48 animate-float" />
              </div>
              
              {/* Globe SVG background */}
              <svg className="w-full h-full" fill="none" viewBox="0 0 200 200">
                <defs>
                  <linearGradient id="sphereGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#A7A2FF" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#433D8B" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                <circle cx="100" cy="100" r="95" fill="url(#sphereGradient)" opacity="0.9" />
                <circle cx="100" cy="100" r="90" fill="none" stroke="#A7A2FF" strokeWidth="0.5" opacity="0.3" />
                <circle cx="100" cy="50" r="3" fill="#A7A2FF" opacity="0.7" />
                <circle cx="150" cy="100" r="3" fill="#A7A2FF" opacity="0.7" />
                <circle cx="100" cy="150" r="3" fill="#A7A2FF" opacity="0.7" />
                <circle cx="50" cy="100" r="3" fill="#A7A2FF" opacity="0.7" />
              </svg>
            </div>
          </div>

          {/* Right Column - Benefits (Security & Compliance, End-to-End Solutions) */}
          <div className="space-y-8">
            {benefits.slice(2, 4).map((benefit, index) => (
              <div key={index + 2} className="animate-fade-in" style={{ animationDelay: `${(index + 2) * 0.1}s` }}>
                <h4 className={`text-lg font-bold mb-2 text-[#A7A2FF]`}>
                  {benefit.title}
                </h4>
                <p className={`leading-relaxed text-[#EAE9FD]/80`}>
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}