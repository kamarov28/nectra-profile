'use client'

import { useContext } from 'react'
import { ThemeContext } from '@/app/layout'

export default function UnifiedGradientWrapper({ children }) {
  const { isDark } = useContext(ThemeContext)

  const gradientClass = isDark
    ? 'bg-gradient-to-br from-[#17153B] via-[#2E236C] to-[#433D8B]'
    : 'bg-gradient-to-br from-[#EAE9FD] via-[#D5D3FB] to-[#A7A2FF]'

  return (
    <div className={`${gradientClass} transition-colors duration-300`}>
      {children}
    </div>
  )
}
