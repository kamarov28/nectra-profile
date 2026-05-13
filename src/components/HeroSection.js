'use client'

import { useContext } from 'react'
import { ThemeContext } from '@/app/layout'

export default function HeroSection({ noBg = false }) {
  const { isDark } = useContext(ThemeContext)

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 md:pt-40 md:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Background: gradient + single static horizon glow (no animations, pure CSS) */}
      {!noBg && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* base gradient */}
          <div className={`absolute inset-0 ${isDark ? 'bg-gradient-to-b from-[#17153B] via-[#2E236C] to-[#433D8B]' : 'bg-gradient-to-b from-[#EAE9FD] to-[#A7A2FF]'}`} />

          {/* horizon glow - wide soft radial centered horizontally */}
          <div
            className="absolute left-1/2"
            style={{
              top: '46%',
              transform: 'translateX(-50%)',
              width: '1800px',
              height: '520px',
              background: isDark
                ? 'radial-gradient(ellipse at center, rgba(167,162,255,0.30) 0%, rgba(67,61,139,0.16) 38%, rgba(46,35,108,0.06) 70%, transparent 88%)'
                : 'radial-gradient(ellipse at center, rgba(167,162,255,0.16) 0%, rgba(167,162,255,0.06) 38%, transparent 78%)',
              borderRadius: '900px 900px 0 0',
              filter: 'blur(60px)'
            }}
          />
        </div>
      )}

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center space-y-6 md:space-y-8">
          
          {/* Badge */}
          <div className="flex items-center justify-center">
            <div className={`px-6 py-2 rounded-full text-xs md:text-sm font-semibold inline-flex items-center gap-3 backdrop-blur-md transition-all duration-300 border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white/20 border-white/30'}`}>
              <span className="px-3 py-1 rounded-full bg-[#17153B] text-white text-xs font-semibold">
                Now Available
              </span>
              <span className={`flex items-center gap-2 ${isDark ? 'text-white' : 'text-[#17153B]'}`}>
                Explore Our IT Solutions
                <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full ${isDark ? 'bg-white text-[#17153B]' : 'bg-[#17153B] text-white'}`}>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </span>
            </div>
          </div>

          {/* Main Headline */}
            <div>
              <h1
                className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl 
                font-bold leading-tight tracking-tight 
                ${isDark ? 'text-white' : 'text-[#17153B]'}`}
              >
                Reliable IT Solutions for Modern Businesses.
              </h1>

              <h2
                className={`mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
                font-semibold 
                ${isDark ? 'text-white/90' : 'text-[#17153B]/90'}`}
              >
                All in One Place.
              </h2>
            </div>

          {/* Supporting Description */}
          <p className={`max-w-2xl mx-auto text-base md:text-lg leading-relaxed ${isDark ? 'text-white/70' : 'text-[#2E236C]/75'}`}>
            We deliver web development, network infrastructure, and security solutions to support your business growth with confidence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 pt-2">
            {/* Primary Button */}
            <button className={`px-8 md:px-10 py-3 md:py-4 rounded-full font-semibold text-base md:text-lg transition-all duration-300 transform hover:scale-105 bg-[#17153B] text-white`}>
              Get a Free Consultation
            </button>

            {/* Secondary Button */}
            <button className={`px-8 md:px-10 py-3 md:py-4 rounded-full font-semibold text-base md:text-lg transition-all duration-300 flex items-center gap-2 ${isDark ? 'border-2 border-white text-white hover:bg-white hover:text-[#17153B]' : 'border-2 border-[#17153B] text-[#17153B] hover:bg-[#17153B] hover:text-white'}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              View Our Service
            </button>
          </div>

          {/* Trust & Services Section */}
          <div className="pt-8 md:pt-12">
            <p className={`text-sm md:text-base font-medium mb-6 ${isDark ? 'text-white/40' : 'text-[#2E236C]/40'}`}>
              Supporting businesses with reliable IT solutions
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
              {[
                { name: 'Web Development', icon: '/web.png' },
                { name: 'Network Configuration', icon: '/network.png' },
                { name: 'Security & CCTV Solutions', icon: '/cctv.png' }
              ].map((service, index) => (
                <div key={index} className={`flex items-center gap-3 text-sm md:text-base font-medium ${isDark ? 'text-white/30' : 'text-[#2E236C]/30'}`}>
                  <img src={service.icon} alt={service.name} className="w-5 h-5 md:w-6 md:h-6" />
                  {service.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>


    </section>
  )
}