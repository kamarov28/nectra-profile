'use client'

import { useContext, useState } from 'react'
import { ThemeContext } from '@/app/layout'
import Image from 'next/image'

export default function NectraFoundationSection() {
  const { isDark } = useContext(ThemeContext)
  const [activeTab, setActiveTab] = useState('who')

  const content = {
    who: {
      title: "Who's Nectra",
      description: "Nectra Foundation adalah perusahaan yang bergerak di bidang jasa teknologi, khususnya Website, Jaringan Dan Keamanan cctv. Kami hadir untuk membantu individu, pelaku usaha, hingga kantor kecil agar tampil lebih profesional secara online dan memiliki sistem jaringan yang stabil serta aman."
    },
    mission: {
      title: "Our Mission",
      description: "Menjadi penyedia solusi teknologi terpercaya yang memastikan konektivitas yang lancar, perlindungan keamanan yang optimal, serta menghadirkan citra digital yang modern dan profesional bagi setiap pelanggan."
    },
    vision: {
      title: "Our Vision",
      description: "Kami menawarkan pemasangan router dan CCTV yang cepat, rapi, dan bergaransi, serta membantu membangun citra profesional melalui website modern. Dengan layanan responsif dan siap membantu kapan saja, kami berfokus pada kepuasan pelanggan di atas keuntungan."
    }
  }

  const tabs = [
    { id: 'who', label: "Who's Nectra" },
    { id: 'mission', label: 'Our Mission' },
    { id: 'vision', label: 'Our Vision' }
  ]

  return (
    <section className={`py-20 md:py-28 lg:py-32 transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-[#17153B] via-[#2E236C] to-[#433D8B]' 
        : 'bg-gradient-to-br from-[#EAE9FD] via-[#D5D3FB] to-[#A7A2FF]'
    }`}>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Content */}
          <div className="flex flex-col justify-center">
            {/* Headline */}
            <h2 className={`text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8 md:mb-10 ${
              isDark ? 'text-white' : 'text-[#17153B]'
            }`}>
              Smart Solutions. Powered by <span className={isDark ? 'text-[#A7A2FF]' : 'text-[#433D8B]'}>Nectra Foundation.</span>
            </h2>

            {/* Tab Buttons */}
            <div className="flex flex-wrap gap-3 md:gap-4 mb-8 md:mb-10">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 md:px-8 py-3 md:py-3 rounded-full font-semibold transition-all duration-300 border-2 ${
                    activeTab === tab.id
                      ? isDark
                        ? 'bg-[#A7A2FF] text-[#17153B] border-[#A7A2FF]'
                        : 'bg-[#433D8B] text-white border-[#433D8B]'
                      : isDark
                      ? 'bg-transparent text-white border-white/40 hover:border-[#A7A2FF]/70'
                      : 'bg-white text-[#433D8B] border-[#433D8B]/30 hover:border-[#433D8B]/60'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Content Area */}
            <div className="min-h-[200px]">
              <p className={`text-base md:text-lg leading-relaxed animate-fadeIn ${
                isDark ? 'text-[#EAE9FD]/85' : 'text-[#2E236C]/85'
              }`}>
                {content[activeTab].description}
              </p>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg lg:max-w-lg h-64">
              <Image
                src="/human office.jpg"
                alt="Nectra Foundation Office"
                fill
                className="rounded-2xl shadow-2xl object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0.8;
          }
          to {
            opacity: 1;
          }
        }
        
        :global(p.animate-fadeIn) {
          animation: fadeIn 0.3s ease-in-out;
        }
      `}</style>
    </section>
  )
}
