'use client'

import { useContext } from 'react'
import { motion } from 'framer-motion'
import { ThemeContext } from '@/app/layout'

export default function HeroBackground() {
  const { isDark } = useContext(ThemeContext)

  // Animation variants
  const orbVariants = {
    initial: {
      x: -200,
      opacity: 0,
    },
    animate: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: 'easeOut',
      },
    },
  }

  const floatingVariants = {
    animate: {
      y: [0, -30, 0],
      transition: {
        duration: 6,
        ease: 'easeInOut',
        repeat: Infinity,
      },
    },
  }

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Background Gradient */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-br from-[#17153B] via-[#2E236C] to-[#433D8B]'
            : 'bg-gradient-to-br from-[#EAE9FD] to-[#A7A2FF]'
        }`}
      />

      {/* Animated Glowing Orb */}
      <motion.div
        variants={orbVariants}
        initial="initial"
        animate="animate"
        className="absolute"
        style={{
          left: '-10%',
          top: '20%',
          width: '600px',
          height: '600px',
        }}
      >
        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="w-full h-full"
          style={{
            background: isDark
              ? `radial-gradient(
                  circle at center,
                  rgba(167, 162, 255, 0.4) 0%,
                  rgba(67, 61, 139, 0.25) 40%,
                  rgba(46, 35, 108, 0.1) 70%,
                  transparent 100%
                )`
              : `radial-gradient(
                  circle at center,
                  rgba(167, 162, 255, 0.15) 0%,
                  rgba(167, 162, 255, 0.08) 40%,
                  rgba(167, 162, 255, 0.02) 70%,
                  transparent 100%
                )`,
            borderRadius: '50%',
            filter: 'blur(80px)',
            boxShadow: isDark
              ? '0 0 200px rgba(167, 162, 255, 0.2)'
              : '0 0 150px rgba(167, 162, 255, 0.1)',
          }}
        />
      </motion.div>

      {/* Additional subtle glow orb (right side) */}
      <motion.div
        className="absolute"
        style={{
          right: '-5%',
          bottom: '10%',
          width: '400px',
          height: '400px',
        }}
        animate={{
          y: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          ease: 'easeInOut',
          repeat: Infinity,
          delay: 0.5,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            background: isDark
              ? `radial-gradient(
                  circle at center,
                  rgba(67, 61, 139, 0.3) 0%,
                  rgba(46, 35, 108, 0.15) 50%,
                  transparent 100%
                )`
              : `radial-gradient(
                  circle at center,
                  rgba(167, 162, 255, 0.1) 0%,
                  rgba(167, 162, 255, 0.05) 50%,
                  transparent 100%
                )`,
            borderRadius: '50%',
            filter: 'blur(100px)',
            boxShadow: isDark
              ? '0 0 150px rgba(67, 61, 139, 0.15)'
              : '0 0 100px rgba(167, 162, 255, 0.05)',
          }}
        />
      </motion.div>
    </div>
  )
}
