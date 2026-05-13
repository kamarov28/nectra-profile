'use client'

import { useContext } from 'react'
import Image from 'next/image'
import { ThemeContext } from '@/app/layout'

export default function Footer() {
  const { isDark } = useContext(ThemeContext)

  return (
    <footer className={`transition-colors duration-300 ${
      isDark ? 'bg-[#17153B] border-t border-white/10' : 'bg-[#F5F3FF] border-t border-[#A7A2FF]/20'
    }`}>
      <div className="container-custom py-16 px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Image
                src="/logo.png"
                alt="NECTRA Logo"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <span className={`font-bold text-xl ${isDark ? 'text-white' : 'text-[#17153B]'}`}>
                NECTRA
              </span>
            </div>
            <p className={`mb-6 max-w-md text-sm leading-relaxed ${
              isDark ? 'text-[#EAE9FD]' : 'text-[#2E236C]'
            }`}>
              Nectra Foundation adalah perusahaan yang bergerak di bidang jasa teknologi, khususnya Web Development, Network Solution, dan Security Solution.
            </p>
            <div className="flex space-x-3">
              {[
                { icon: '📘', label: 'Facebook' },
                { icon: '𝕏', label: 'Twitter' },
                { icon: '📷', label: 'Instagram' },
                { icon: '💼', label: 'LinkedIn' }
              ].map((social) => (
                <a 
                  key={social.label}
                  href="#" 
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isDark
                      ? 'bg-white/10 hover:bg-[#A7A2FF] text-white'
                      : 'bg-[#433D8B]/10 hover:bg-[#433D8B] text-[#433D8B] hover:text-white'
                  }`}
                  aria-label={social.label}
                  title={social.label}
                >
                  <span className="text-sm">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className={`font-bold text-lg mb-6 ${isDark ? 'text-white' : 'text-[#17153B]'}`}>
              Links
            </h3>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className={`transition-colors text-sm ${
                      isDark
                        ? 'text-[#EAE9FD] hover:text-[#A7A2FF]'
                        : 'text-[#2E236C] hover:text-[#433D8B]'
                    }`}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className={`font-bold text-lg mb-6 ${isDark ? 'text-white' : 'text-[#17153B]'}`}>
              Services
            </h3>
            <ul className="space-y-3">
              {['Website Development', 'Network Solutions', 'CCTV & Security'].map((service) => (
                <li key={service}>
                  <a 
                    href="#services" 
                    className={`transition-colors text-sm ${
                      isDark
                        ? 'text-[#EAE9FD] hover:text-[#A7A2FF]'
                        : 'text-[#2E236C] hover:text-[#433D8B]'
                    }`}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={`font-bold text-lg mb-6 ${isDark ? 'text-white' : 'text-[#17153B]'}`}>
              Contact
            </h3>
            <div className={`space-y-3 text-sm ${isDark ? 'text-[#EAE9FD]' : 'text-[#2E236C]'}`}>
              <div className="flex items-start gap-2">
                <span>📞</span>
                <a href="tel:+6281234567890" className="hover:text-[#A7A2FF] transition-colors">
                  +62 812 3456 7890
                </a>
              </div>
              <div className="flex items-start gap-2">
                <span>✉️</span>
                <a href="mailto:hello@nectra.com" className="hover:text-[#A7A2FF] transition-colors break-all">
                  hello@nectra.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className={`my-8 ${isDark ? 'border-t border-white/10' : 'border-t border-[#A7A2FF]/20'}`}></div>

        {/* Bottom Section */}
        <div className="flex justify-between items-center flex-col md:flex-row gap-4">
          <p className={`text-sm ${isDark ? 'text-[#EAE9FD]/60' : 'text-[#2E236C]/60'}`}>
            © 2024 NECTRA. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className={`text-sm transition-colors ${isDark ? 'text-[#EAE9FD]/60 hover:text-[#EAE9FD]' : 'text-[#2E236C]/60 hover:text-[#2E236C]'}`}>
              Privacy Policy
            </a>
            <a href="#" className={`text-sm transition-colors ${isDark ? 'text-[#EAE9FD]/60 hover:text-[#EAE9FD]' : 'text-[#2E236C]/60 hover:text-[#2E236C]'}`}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}