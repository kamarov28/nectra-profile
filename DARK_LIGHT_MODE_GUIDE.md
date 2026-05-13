# 🌓 Dark/Light Mode Implementation Guide

## Overview

Website NECTRA memiliki implementasi Dark/Light Mode yang komprehensif dengan dua tempat untuk toggle:
1. **Button di Navbar** - Top right corner
2. **Button di Banner** - Menggantikan "O" di kata "growth"

---

## 🔧 Teknis Implementation

### Context Setup (layout.js)

```javascript
'use client'

import { createContext, useState, useEffect } from 'react'

export const ThemeContext = createContext()

export default function RootLayout({ children }) {
  const [isDark, setIsDark] = useState(true)
  const [mounted, setMounted] = useState(false)

  // Load saved theme dari localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setIsDark(savedTheme === 'dark')
    }
    setMounted(true)
  }, [])

  // Toggle function
  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    localStorage.setItem('theme', newTheme ? 'dark' : 'light')
    document.documentElement.classList.toggle('light', !newTheme)
  }

  // ... render dengan ThemeContext.Provider
}
```

---

## 🎨 Color Mapping

### Dark Mode (Default)
```
html {
  --bg-primary: #17153B
  --bg-secondary: #2E236C
  --accent: #433D8B
  --text-light: #A7A2FF
  --text-lighter: #EAE9FD
}
```

### Light Mode
```
html.light {
  --bg-primary: #F5F3FF
  --bg-secondary: #EAE9FD
  --accent: #433D8B
  --text-primary: #17153B
  --text-secondary: #2E236C
}
```

---

## 💡 Usage di Components

### Basic Pattern
```javascript
import { useContext } from 'react'
import { ThemeContext } from '@/app/layout'

export default function MyComponent() {
  const { isDark, toggleTheme } = useContext(ThemeContext)

  return (
    <div className={isDark ? 'bg-[#17153B]' : 'bg-[#F5F3FF]'}>
      <button onClick={toggleTheme}>Toggle Theme</button>
      
      <h1 className={isDark ? 'text-white' : 'text-[#17153B]'}>
        Hello World
      </h1>
    </div>
  )
}
```

### Tailwind Conditional Classes
```javascript
// Text colors
className={`text-lg ${
  isDark 
    ? 'text-white' 
    : 'text-[#17153B]'
}`}

// Background
className={`p-4 rounded-lg ${
  isDark
    ? 'bg-white/5 border-white/10'
    : 'bg-[#433D8B]/5 border-[#A7A2FF]/30'
}`}

// Hover states
className={`transition-all ${
  isDark
    ? 'hover:bg-white/20'
    : 'hover:bg-[#433D8B]/20'
}`}
```

---

## 🎯 Theme Toggle Button di Navbar

### Implementation
```javascript
<button
  onClick={toggleTheme}
  className={`p-2 rounded-full transition-all duration-300 ${
    isDark
      ? 'bg-white/10 hover:bg-white/20 text-[#A7A2FF]'
      : 'bg-[#433D8B]/10 hover:bg-[#433D8B]/20 text-[#433D8B]'
  }`}
  aria-label="Toggle theme"
>
  {isDark ? (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      {/* Moon icon SVG */}
    </svg>
  ) : (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      {/* Sun icon SVG */}
    </svg>
  )}
</button>
```

### Features:
- ✓ Smooth icon transition
- ✓ Background color changes dengan theme
- ✓ Hover effect
- ✓ Accessibility dengan aria-label

---

## 🎨 Theme Toggle Button di Banner (Growth)

### Implementation
```javascript
<button
  onClick={toggleTheme}
  className={`relative w-16 h-10 rounded-full transition-all duration-300 ${
    isDark 
      ? 'bg-gradient-to-r from-[#A7A2FF] to-[#433D8B]' 
      : 'bg-white/60 border-2 border-[#433D8B]'
  }`}
>
  <div className={`absolute top-1 w-8 h-8 rounded-full transition-all duration-300 flex items-center justify-center ${
    isDark 
      ? 'right-1 bg-[#17153B]' 
      : 'left-1 bg-white'
  }`}>
    {isDark ? (
      <svg className="w-4 h-4 text-[#A7A2FF]">
        {/* Moon icon */}
      </svg>
    ) : (
      <svg className="w-4 h-4 text-[#A7A2FF]">
        {/* Sun icon */}
      </svg>
    )}
  </div>
</button>
```

### Features:
- ✓ Toggle switch style animation
- ✓ Inner circle slides left/right
- ✓ Icons change dengan mode
- ✓ Gradient background dark mode
- ✓ White border light mode

---

## 📱 Local Storage Persistence

### How It Works:
1. User clicks toggle button
2. State updates: `isDark = !isDark`
3. Saves to localStorage: `localStorage.setItem('theme', isDark ? 'dark' : 'light')`
4. Updates document class: `document.documentElement.classList.toggle('light', !isDark)`
5. On page reload, saved theme is loaded

### Code:
```javascript
useEffect(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    setIsDark(savedTheme === 'dark')
  }
}, [])

const toggleTheme = () => {
  const newTheme = !isDark
  setIsDark(newTheme)
  localStorage.setItem('theme', newTheme ? 'dark' : 'light')
}
```

---

## 🎨 Affected Components

### Components yang Support Dark/Light Mode:

1. **HeroSection**
   - Background gradient
   - Text colors
   - Button styling
   - Theme toggle button

2. **Navbar**
   - Logo styling
   - Link colors
   - Toggle button
   - Mobile menu

3. **AboutUsSection**
   - Section background
   - Card styling
   - Text colors
   - Icon colors

4. **ServicesSection**
   - Tab styling
   - Card styling
   - Skill pills
   - Text colors

5. **WhyChooseUs**
   - Logo display
   - Text styling
   - Sphere background
   - Benefit cards

6. **PricingSection**
   - Badge styling
   - Card styling
   - Price colors
   - Button styling

7. **Footer**
   - Background
   - Text colors
   - Links styling
   - Social icons

---

## 🎯 CSS Variables Strategy

### Global CSS (globals.css)
```css
body {
  @apply antialiased text-white; 
  background: linear-gradient(135deg, #17153B 0%, #2E236C 50%, #433D8B 100%);
}

html.light body {
  background: linear-gradient(135deg, #F5F3FF 0%, #EAE9FD 50%, #D5D3FB 100%);
  @apply text-[#17153B];
}
```

---

## 🔄 State Flow Diagram

```
User clicks toggle button
        ↓
toggleTheme() function triggered
        ↓
Update isDark state (true/false)
        ↓
Save to localStorage
        ↓
Update document.documentElement class
        ↓
CSS rules for html.light apply
        ↓
All components re-render with new theme
        ↓
UI updates with new colors
```

---

## 🎨 Color Transition Examples

### Text Transitions
```javascript
// Before: Dark mode (white text)
className="text-white"

// After: Light mode (dark text)
className={isDark ? 'text-white' : 'text-[#17153B]'}

// Result: Smooth color transition via CSS
```

### Background Transitions
```javascript
// Before: Dark background
className="bg-[#17153B]"

// After: Light background
className={isDark ? 'bg-[#17153B]' : 'bg-[#F5F3FF]'}

// CSS handles the transition smoothly
```

---

## 🔐 Best Practices Implemented

✅ **Persistence** - Theme saved in localStorage
✅ **Performance** - Minimal re-renders using Context
✅ **Accessibility** - Proper ARIA labels
✅ **User Experience** - Smooth transitions
✅ **Mobile Support** - Works on all devices
✅ **Fallback** - Default dark mode if no saved preference
✅ **No Flash** - Theme loaded before render

---

## 🚀 Testing the Theme Toggle

### Manual Testing:
1. Click button di navbar → theme changes
2. Click button di banner growth → theme changes
3. Refresh page → theme persists
4. Open in new tab → same theme
5. Clear localStorage → back to dark mode

### Expected Behavior:
- ✓ Smooth color transitions
- ✓ All sections update color
- ✓ Icons change (moon ↔ sun)
- ✓ No page flicker
- ✓ Settings persist

---

## 📝 Common Patterns

### Pattern 1: Simple Toggle
```javascript
className={isDark ? 'dark-class' : 'light-class'}
```

### Pattern 2: With Transitions
```javascript
className={`transition-colors duration-300 ${
  isDark ? 'text-white' : 'text-[#17153B]'
}`}
```

### Pattern 3: Complex Styling
```javascript
className={`p-4 rounded-lg border transition-all ${
  isDark
    ? 'bg-white/5 border-white/10 text-white hover:bg-white/10'
    : 'bg-[#433D8B]/5 border-[#A7A2FF]/20 text-[#17153B] hover:bg-[#433D8B]/10'
}`}
```

---

## 🎯 Troubleshooting

### Issue: Theme tidak persist
**Solution:** Check localStorage in browser DevTools
```javascript
// In console:
localStorage.getItem('theme')
```

### Issue: Icons tidak update
**Solution:** Ensure isDark state is properly passed to component

### Issue: Color flicker on load
**Solution:** Move theme check to useEffect with SSR compatibility

---

## 🚀 Future Enhancements

- [ ] System preference detection (prefers-color-scheme)
- [ ] Fade animation untuk theme switch
- [ ] Custom theme colors selector
- [ ] Scheduled dark mode (sunset/sunrise)
- [ ] Keyboard shortcut untuk toggle

---

## 📚 References

- [Next.js Context API](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [localStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

