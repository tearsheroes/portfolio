'use client'
import { useState, useEffect } from 'react'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

// Software icons from local folder
const software = [
  { name: 'Figma', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg', fallback: '🎨' },
  { name: 'Photoshop', icon: '/images/icons/photoshop (2).png', fallback: '📸' },
  { name: 'Illustrator', icon: '/images/icons/illustrator (2).png', fallback: '🖌️' },
  { name: 'After Effects', icon: '/images/icons/after effect (2).png', fallback: '🎬' },
  { name: 'Premiere Pro', icon: '/images/icons/premiere (2).png', fallback: '🎥' },
  { name: 'CapCut', icon: '/images/icons/capcut (2).png', fallback: '✂️' },
  { name: 'Blender', icon: '/images/icons/blender (2).png', fallback: '🎮' },
  { name: 'ComfyUI', icon: '/images/icons/comfyui (2).png', fallback: '🤖' },
]

const personalPhotos = [
  { thumb: '/images/thumbs/personal_00.jpg', full: '/images/full/personal_00.jpg', title: 'Avatar' },
  { thumb: '/images/thumbs/personal_01.jpg', full: '/images/full/personal_01.jpg', title: 'My Story' },
  { thumb: '/images/thumbs/personal_02.jpg', full: '/images/full/personal_02.jpg', title: 'Creative Work' },
  { thumb: '/images/thumbs/personal_03.jpg', full: '/images/full/personal_03.jpg', title: 'Design' },
  { thumb: '/images/thumbs/personal_04.jpg', full: '/images/full/personal_04.jpg', title: 'Projects' },
  { thumb: '/images/thumbs/personal_05.jpg', full: '/images/full/personal_05.jpg', title: 'Life' },
  { thumb: '/images/thumbs/personal_06.jpg', full: '/images/full/personal_06.jpg', title: 'Gzone' },
  { thumb: '/images/thumbs/personal_07.jpg', full: '/images/full/personal_07.jpg', title: 'Brand' },
  { thumb: '/images/thumbs/personal_08.jpg', full: '/images/full/personal_08.jpg', title: 'Marketing' },
  { thumb: '/images/thumbs/personal_09.jpg', full: '/images/full/personal_09.jpg', title: 'Photography' },
  { thumb: '/images/thumbs/personal_10.jpg', full: '/images/full/personal_10.jpg', title: 'Creative' },
  { thumb: '/images/thumbs/personal_11.jpg', full: '/images/full/personal_11.jpg', title: 'Design Work' },
  { thumb: '/images/thumbs/personal_12.jpg', full: '/images/full/personal_12.jpg', title: 'Vietnam' },
  { thumb: '/images/thumbs/personal_13.jpg', full: '/images/full/personal_13.jpg', title: 'Travel' },
  { thumb: '/images/thumbs/personal_14.jpg', full: '/images/full/personal_14.jpg', title: 'Experience' },
]

const projectSlides = [
  { thumb: '/images/thumbs/project_00.jpg', full: '/images/full/project_00.jpg', title: 'Brand Identity' },
  { thumb: '/images/thumbs/project_01.jpg', full: '/images/full/project_01.jpg', title: 'UI/UX Design' },
  { thumb: '/images/thumbs/project_02.jpg', full: '/images/full/project_02.jpg', title: 'Mobile App' },
  { thumb: '/images/thumbs/project_03.jpg', full: '/images/full/project_03.jpg', title: 'Web Application' },
  { thumb: '/images/thumbs/project_04.jpg', full: '/images/full/project_04.jpg', title: 'Marketing Design' },
  { thumb: '/images/thumbs/project_05.jpg', full: '/images/full/project_05.jpg', title: 'Social Media' },
  { thumb: '/images/thumbs/project_06.jpg', full: '/images/full/project_06.jpg', title: 'Brand Strategy' },
  { thumb: '/images/thumbs/project_07.jpg', full: '/images/full/project_07.jpg', title: 'Creative Direction' },
  { thumb: '/images/thumbs/project_08.jpg', full: '/images/full/project_08.jpg', title: 'Product Design' },
  { thumb: '/images/thumbs/project_09.jpg', full: '/images/full/project_09.jpg', title: 'Visual Identity' },
  { thumb: '/images/thumbs/project_10.jpg', full: '/images/full/project_10.jpg', title: 'Digital Experience' },
  { thumb: '/images/thumbs/project_11.jpg', full: '/images/full/project_11.jpg', title: 'Content Strategy' },
  { thumb: '/images/thumbs/project_12.jpg', full: '/images/full/project_12.jpg', title: 'Campaign' },
  { thumb: '/images/thumbs/project_13.jpg', full: '/images/full/project_13.jpg', title: 'Portfolio' },
]

const gzoneGames = [
  { name: 'Hồi Ức Kiếm Thế', category: 'Nhập vai', url: 'https://hoiuckt.zoneplay.vn', icon: '/images/hoiuckiemthe.png', hot: true },
  { name: 'Phong Ma Tam Quốc', category: 'Chiến thuật', url: 'https://pmtq.zoneplay.vn', icon: '/images/phongmatamquoc.png', hot: true },
  { name: 'Đại Chiến Giai Điệu', category: 'Nhập vai', url: 'https://dcgd.zoneplay.vn', icon: '/images/daichiengiaidieu.png', hot: true },
  { name: 'Dấu Ấn Diệt Quỷ', category: 'Nhập vai', url: 'https://dauandietquy.vn', icon: '/images/dauandietquy.png', hot: true },
  { name: 'Pháp Sư Hắc Ám', category: 'Theo lượt', url: 'https://psha.zoneplay.vn', icon: '/images/phapsuhacam.png', hot: true },
  { name: 'Thế Giới Hắc Ám', category: 'Nhập vai', url: 'https://tgha.zoneplay.vn', icon: '/images/thegioihacam.webp', hot: false },
  { name: 'Nhất Niệm Tiêu Dao', category: 'Chiến thuật', url: 'https://nntd.zoneplay.vn', icon: '/images/nhatniemtieudao.webp', hot: true },
  { name: 'Đội Hình Tối Thượng', category: 'Thể thao', url: 'https://dhtt.zoneplay.vn', icon: '/images/doihinhtoithuong.png', hot: false },
  { name: 'Mã Tiến Hóa X', category: 'H5 Game', url: 'https://mthx.zoneplay.vn', icon: '/images/matienhoax.webp', hot: true },
  { name: 'Mật Mã Gaia', category: 'Nhập vai', url: 'https://mmg.zoneplay.vn', icon: '/images/matmagaia.webp', hot: true },
  { name: 'Thần Ma: Tam Quốc', category: 'Nhập vai', url: 'https://tmtq.zoneplay.vn', icon: '/images/thanmatamquocxuatchinh.webp', hot: false },
  { name: 'Liên Minh Chiến Hạm', category: 'Chiến thuật', url: 'https://lmch.zoneplay.vn', icon: '/images/lienminhchienhamtamcuc.webp', hot: false },
  { name: 'Học Viện Thiên Tài', category: 'Giáo dục', url: 'https://zoneplay.vn', icon: '/images/game_icon_02.webp', hot: false },
  { name: 'Thánh Địa AFK', category: 'AFK', url: 'https://zoneplay.vn', icon: '/images/game_icon_11.jpg', hot: false },
  { name: 'Vương Quốc Ánh Sáng', category: 'Chiến thuật', url: 'https://zoneplay.vn', icon: '/images/game_icon_14.webp', hot: false },
  { name: 'Đấu Trường Kỳ Lạ', category: 'Arena', url: 'https://zoneplay.vn', icon: '/images/game_icon_16.webp', hot: false },
  { name: 'Thiên Mệnh Đăng Tiên', category: 'Nhập vai', url: 'https://zoneplay.vn', icon: '/images/game_icon_13.webp', hot: false },
  { name: 'Huyền Thoại Bóng Đá', category: 'Thể thao', url: 'https://zoneplay.vn', icon: '/images/game_icon_01.jpg', hot: false },
]

const skills = [
  { name: 'Team Leader', level: 95 },
  { name: 'Designer', level: 90 },
  { name: 'Video Editor', level: 85 },
  { name: 'AI', level: 80 },
]

const tools = [
  { name: 'ComfyUI', icon: '/images/icons/comfyui.png' },
  'AI Tools',
  'Online Tools',
  'Basic Programming',
]

function Lightbox({ src, alt, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose() }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEsc)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEsc)
    }
  }, [onClose])

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button className="absolute top-4 right-4 text-white/70 hover:text-white text-4xl">&times;</button>
      <img 
        src={src} 
        alt={alt} 
        className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
        Click bất kỳ để đóng • ESC để đóng
      </p>
    </div>
  )
}

export default function Home() {
  const [currentProject, setCurrentProject] = useState(0)
  const [currentPhoto, setCurrentPhoto] = useState(0)
  const [lightbox, setLightbox] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(true)
  const [touchStart, setTouchStart] = useState(null)
  const [touchEnd, setTouchEnd] = useState(null)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [lang, setLang] = useState('vi') // 'vi' or 'en'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const t = (vi, en) => lang === 'vi' ? vi : en

  // Sound effects using Web Audio API
  useEffect(() => {
    let audioCtx = null
    
    const getAudioContext = () => {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)()
      }
      return audioCtx
    }

    const playClickSound = () => {
      if (!soundEnabled) return
      try {
        const ctx = getAudioContext()
        const oscillator = ctx.createOscillator()
        const gainNode = ctx.createGain()
        
        oscillator.connect(gainNode)
        gainNode.connect(ctx.destination)
        
        oscillator.frequency.value = 800
        oscillator.type = 'sine'
        gainNode.gain.setValueAtTime(0.15, ctx.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1)
        
        oscillator.start(ctx.currentTime)
        oscillator.stop(ctx.currentTime + 0.1)
      } catch (e) {}
    }

    const playHoverSound = () => {
      if (!soundEnabled) return
      try {
        const ctx = getAudioContext()
        const oscillator = ctx.createOscillator()
        const gainNode = ctx.createGain()
        
        oscillator.connect(gainNode)
        gainNode.connect(ctx.destination)
        
        oscillator.frequency.value = 400
        oscillator.type = 'sine'
        gainNode.gain.setValueAtTime(0.05, ctx.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)
        
        oscillator.start(ctx.currentTime)
        oscillator.stop(ctx.currentTime + 0.05)
      } catch (e) {}
    }

    // Enable sound on first click anywhere
    const enableSound = () => {
      if (!soundEnabled) {
        setSoundEnabled(true)
        getAudioContext()
        playClickSound()
      }
    }

    document.addEventListener('click', enableSound, { once: true })

    return () => {
      document.removeEventListener('click', enableSound)
    }
  }, [soundEnabled])

  // Add sound to interactive elements after render
  useEffect(() => {
    if (!soundEnabled) return
    
    let audioCtx = null
    const getAudioContext = () => {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)()
      return audioCtx
    }

    const playClick = () => {
      try {
        const ctx = getAudioContext()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.frequency.value = 800
        osc.type = 'sine'
        gain.gain.setValueAtTime(0.15, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1)
        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + 0.1)
      } catch (e) {}
    }

    const playHover = () => {
      try {
        const ctx = getAudioContext()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.frequency.value = 400
        osc.type = 'sine'
        gain.gain.setValueAtTime(0.05, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)
        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + 0.05)
      } catch (e) {}
    }

    const clickElements = document.querySelectorAll('a, button, [role="button"], .cursor-pointer')
    const hoverElements = document.querySelectorAll('a, button, [role="button"], .cursor-pointer, .hover\\:scale')

    clickElements.forEach(el => {
      el.addEventListener('click', playClick)
    })
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', playHover)
    })

    return () => {
      clickElements.forEach(el => el.removeEventListener('click', playClick))
      hoverElements.forEach(el => el.removeEventListener('mouseenter', playHover))
    }
  }, [soundEnabled])

  // Scroll animations - CSS handles it

  // Toggle dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  // Swipe handlers
  const minSwipeDistance = 50
  const onTouchStart = (e, setFunc, items) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }
  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX)
  const onTouchEnd = (direction, setFunc, items) => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance
    if (isLeftSwipe || isRightSwipe) {
      if (isLeftSwipe) {
        setFunc(prev => (prev + 1) % items.length)
      } else {
        setFunc(prev => (prev - 1 + items.length) % items.length)
      }
    }
  }

  // Navigation functions
  const nextProject = () => setCurrentProject(prev => (prev + 1) % projectSlides.length)
  const prevProject = () => setCurrentProject(prev => (prev - 1 + projectSlides.length) % projectSlides.length)
  const nextPhoto = () => setCurrentPhoto(prev => (prev + 1) % personalPhotos.length)
  const prevPhoto = () => setCurrentPhoto(prev => (prev - 1 + personalPhotos.length) % personalPhotos.length)

  useEffect(() => {
    const MIN_LOADING_TIME = 3000 // 3 seconds minimum
    const loadingStartTime = Date.now()

    // Wait for all images to load
    const loadImages = async () => {
      const imagePromises = [
        ...personalPhotos.map(p => preloadImage(p.full)),
        ...projectSlides.map(p => preloadImage(p.full))
      ]
      await Promise.all(imagePromises)
      
      // Ensure minimum loading time of 3 seconds
      const elapsed = Date.now() - loadingStartTime
      const remainingTime = Math.max(0, MIN_LOADING_TIME - elapsed)
      
      setTimeout(() => {
        setIsLoading(false)
      }, remainingTime)
    }
    
    loadImages()
  }, [])

  // Preload helper
  const preloadImage = (src) => {
    return new Promise((resolve) => {
      const img = new Image()
      img.onload = resolve
      img.onerror = resolve
      img.src = src
    })
  }

  useEffect(() => {
    const timer = setInterval(() => setCurrentProject((prev) => (prev + 1) % projectSlides.length), 4000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => setCurrentPhoto((prev) => (prev + 1) % personalPhotos.length), 5000)
    return () => clearInterval(timer)
  }, [])

  // Loading Screen - Beautiful SVG Animation (minimum 3 seconds)
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 overflow-hidden">
        <div className="w-full max-w-2xl aspect-[2027:1426] relative">
          <svg viewBox="0 0 2027 1426" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
              <linearGradient id="liquidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C026D3"><animate attributeName="stop-color" values="#C026D3; #8B5CF6; #ec4899; #C026D3" dur="5s" repeatCount="indefinite"/></stop>
                <stop offset="50%" stopColor="#ec4899"><animate attributeName="stop-color" values="#ec4899; #C026D3; #3b82f6; #ec4899" dur="5s" repeatCount="indefinite"/></stop>
                <stop offset="100%" stopColor="#3b82f6"><animate attributeName="stop-color" values="#3b82f6; #ec4899; #8B5CF6; #3b82f6" dur="5s" repeatCount="indefinite"/></stop>
              </linearGradient>
              <g id="tool-figma"><path d="M-15,-25 L-15,30 L-2,18 L10,38 L18,34 L5,15 L20,15 Z" fill="url(#liquidGrad)" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round"/></g>
              <g id="tool-comfy"><rect x="-40" y="-25" width="80" height="50" rx="8" fill="url(#liquidGrad)" stroke="#ffffff" strokeWidth="4"/><circle cx="-40" cy="-10" r="6" fill="#ffffff"/><circle cx="-40" cy="10" r="6" fill="#ffffff"/><circle cx="40" cy="0" r="6" fill="#ffffff"/></g>
              <g id="tool-ae"><path d="M0,-35 L35,0 L0,35 L-35,0 Z" fill="url(#liquidGrad)" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round"/><path d="M0,-15 L15,0 L0,15 L-15,0 Z" fill="#ffffff" opacity="0.8"/></g>
              <g id="tool-pen"><path d="M0,-40 L20,-10 L10,-10 L10,20 L-10,20 L-10,-10 L-20,-10 Z" fill="url(#liquidGrad)" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round"/><circle cx="0" cy="-5" r="4" fill="#ffffff"/></g>
              <style>{`.master-container {transform-origin: center; animation: floatBreath 6s ease-in-out infinite alternate;} .p1 { --tx: 100px; --ty: -100px; --rot: 25deg; --delay: 0.0s; } .p2 { --tx: 140px; --ty: -20px; --rot: 15deg; --delay: 0.1s; } .p3 { --tx: 120px; --ty: 120px; --rot: -20deg; --delay: 0.2s; } .p4 { --tx: -50px; --ty: 50px; --rot: -5deg; --delay: 0.05s;} .p5 { --tx: -120px; --ty: 120px; --rot: -25deg; --delay: 0.15s;} .p6 { --tx: -150px; --ty: -30px; --rot: 15deg; --delay: 0.25s;} .piece { fill: url(#liquidGrad); transform-box: fill-box; transform-origin: center; animation: morphSnap 6s cubic-bezier(0.87, 0, 0.13, 1) infinite; animation-delay: var(--delay); } .shape-logo { transform-box: fill-box; transform-origin: center; animation: fadeLogo 6s cubic-bezier(0.87, 0, 0.13, 1) infinite; animation-delay: var(--delay); } .shape-tool { opacity: 0; animation: fadeTool 6s cubic-bezier(0.87, 0, 0.13, 1) infinite; animation-delay: var(--delay); } @keyframes morphSnap { 0%, 15% { transform: translate(0, 0) rotate(0) scale(1) skew(0); opacity: 1; } 30% { transform: translate(calc(var(--tx) * 0.8), calc(var(--ty) * 0.8)) rotate(var(--rot)) scale(0.9) skew(15deg); opacity: 0.9; } 35% { transform: translate(var(--tx), var(--ty)) rotate(calc(var(--rot) * 1.2)) scale(0.85) skew(20deg); opacity: 0; } 40% { transform: translate(calc(var(--tx) * -0.2), calc(var(--ty) * -0.2)) rotate(calc(var(--rot) * -0.5)) scale(1.05) skew(-5deg); opacity: 1; } 45%, 100% { transform: translate(0, 0) rotate(0) scale(1) skew(0); opacity: 1; } } @keyframes fadeLogo { 0%, 15% { opacity: 1; transform: scale(1); } 25% { opacity: 0; transform: scale(0.5); } 30%, 35% { opacity: 0; transform: scale(0); } 40%, 100% { opacity: 1; transform: scale(1); } } @keyframes fadeTool { 0%, 15% { opacity: 0; transform: scale(0.5) rotate(-45deg); } 25% { opacity: 1; transform: scale(1.5) rotate(-10deg); filter: drop-shadow(0 0 15px #C026D3); } 30% { opacity: 1; transform: scale(2.2) rotate(0deg); filter: drop-shadow(0 0 25px rgba(192, 38, 211, 1)); } 35%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); } } @keyframes floatBreath { 0% { transform: scale(0.98) translateY(10px); } 100% { transform: scale(1.02) translateY(-20px); filter: drop-shadow(0 30px 40px rgba(192, 38, 211, 0.15));} }`}</style>
            </defs>
            <g className="master-container">
              <g className="piece p1"><path className="shape-logo" fillRule="evenodd" clipRule="evenodd" d="M1478 55.0999C1613.99 55.0999 1750.01 55.0999 1885.1 55.0999C1920.66 55.0999 1955.34 55.0999 1989.1 55.0999C1999.73 55.0999 2021.24 53.0259 2026.1 57.0999C2026.67 144.658 2026.33 231.342 2025.1 318C1933.01 318 1839.99 318 1747 318C1708.55 245.261 1634.19 168.072 1569.1 119.1C1557.83 110.89 1480.3 63.9519 1478 55.0999Z"/><g transform="translate(1750, 180)"><use href="#tool-figma" className="shape-tool"/></g></g>
              <g className="piece p2"><path className="shape-logo" fillRule="evenodd" clipRule="evenodd" d="M1044.1 0.100098C1048.62 1.4391 1059.51 -0.364902 1062.1 2.1001C1063.33 68.6601 1063.67 134.34 1064 200C1064 219.516 1068.93 252.643 1061.1 267.1C1023.18 267.341 980.796 277.837 944 291C927.668 297.666 911.332 304.334 895 311C884.668 296.335 874.332 281.665 863.1 266.1C833.577 227.733 794.838 189.833 754.1 159.1C744.952 152.475 695.051 121.163 693.1 113.1C713.665 102.668 733.335 91.3321 752.1 79.1001C792.549 59.6901 836.533 43.9671 880.1 28.1001C916.44 17.0711 956.315 13.8251 999 4.1001C1014.33 3.6671 1029.67 2.3331 1044.1 0.100098Z"/><g transform="translate(880, 150)"><use href="#tool-comfy" className="shape-tool"/></g></g>
              <path className="piece p3" fillRule="evenodd" clipRule="evenodd" d="M1120 1.00005C1170.71 -0.788953 1210.59 5.77605 1245 17C1283.51 29.559 1327.81 36.531 1368 53C1458.33 90.014 1535.98 143.35 1600.1 206C1619.33 223.662 1689.46 294.165 1692.1 317.1C1502.02 317.1 1310.98 317.1 1120 317.1C1120 212.344 1120 106.656 1120 1.00005Z"/>
              <path className="piece p4" fillRule="evenodd" clipRule="evenodd" d="M1404.1 386C1487.99 386.333 1571.01 386.667 1654 387C1671.92 388.724 1727.3 381.018 1736 389C1757.84 408.64 1778.56 491.102 1789.1 526C1805.64 573.713 1808.98 622.518 1815.1 670C1821.93 710.123 1818.15 763.574 1812 796C1802.39 846.7 1799.02 887.363 1784 933C1760.55 1004.24 1724.26 1057.52 1691.1 1116.1C1697.6 1135.84 1740.54 1167.09 1754.1 1182C1805.1 1233.66 1859.15 1282.28 1907.1 1334.1C1923.44 1351.66 1958.79 1394.36 1976.1 1403.1C1976.1 1405.33 1976.1 1406.67 1976.1 1407.1C1844.68 1407.67 1712.32 1407.33 1580 1407C1549 1376 1518 1345 1487 1313.1C1465.51 1331.96 1436.33 1343.37 1411 1355.1C1346.35 1388.22 1272.25 1410.34 1192 1425.1C1051.34 1425.1 1019.66 1425.1 987.1 1425.1C929.359 1416.38 856.232 1398.49 802 1372.1C773.954 1359.82 742.999 1350.39 720 1331.1C740.331 1315.33 760.669 1299.66 780.1 1284C810.486 1260.49 836.086 1229.23 860.1 1200.1C871.477 1189.13 900.494 1135.45 911.1 1131.1C982.694 1167.85 1110.18 1182.17 1201 1155C1233.05 1145.41 1262.86 1132.02 1292 1120.1C1274.67 1103.33 1257.33 1085.66 1240 1067.1C1197.5 1027.39 1156.58 984.58 1115 943C1097 924.668 1079 906.332 1061 888C1063.33 885.334 1065.67 882.666 1067.1 880C1132.33 816.34 1196.67 752.66 1260.1 688.1C1338.66 766.659 1416.34 844.341 1493.1 922C1503 907.335 1509 894.665 1515 881.1C1522.33 858.336 1529.67 834.664 1537 811C1562.86 712.325 1539.7 590.79 1494.1 508C1477.42 475.441 1455.33 445.947 1433 418C1423 408.001 1413 397.999 1402.1 387.1C1403.67 387.333 1404.33 386.667 1404.1 386Z"/>
              <g className="piece p5"><path className="shape-logo" fillRule="evenodd" clipRule="evenodd" d="M423.1 1111.1C424.1 1111.1 426 1111.1 427 1111.1C441.999 1133 457.002 1154 472 1175C509.099 1219.94 549.144 1261.76 595 1298C607.596 1307.95 619.885 1322.01 634.1 1329C634.1 1330.33 634.1 1331.67 634.1 1332.1C619.335 1340.67 603.665 1348.33 588 1355.1C553.054 1372.57 516.301 1382.03 474.1 1392C460.687 1395.46 440.479 1401.35 428 1401C408.812 1400.47 374.756 1415.92 354 1405.1C354 1312.68 354 1219.32 354 1126C375.114 1120.25 405.876 1124.05 423.1 1111.1Z"/><g transform="translate(500, 1250)"><use href="#tool-ae" className="shape-tool"/></g></g>
              <g className="piece p6"><path className="shape-logo" fillRule="evenodd" clipRule="evenodd" d="M432.1 399.1C516.702 422.091 622.341 531.744 639.1 618.1C641.272 625.287 630.547 680.563 629 694C622.235 752.763 635.222 817.003 652.1 862.1C684.772 945.204 732.961 1011.14 795 1063C817.758 1082.02 848.007 1093.91 869.1 1113.1C832.682 1171.73 788.802 1216.08 738.1 1261C723.783 1274.73 699.461 1302.11 677 1306C560.334 1233.04 480.456 1126.94 417.1 999C402.569 967.391 366.631 872.461 369.1 845C368 835.668 365.1 826.332 364 816.1C358.065 790.303 353.387 746.112 358 710C358 697.668 358 685.332 358 672.1C363.687 630.577 365.486 597.61 375 564.1C391.052 509.981 403.519 448.718 432.1 399.1Z"/><g transform="translate(600, 830)"><use href="#tool-pen" className="shape-tool"/></g></g>
              <path className="piece p4" fillRule="evenodd" clipRule="evenodd" d="M649.1 143C668.246 145.047 684.992 163.813 697.1 173C739.599 202.379 779.654 234.421 811 273.1C845.769 317.901 876.815 362.128 905.1 413C972.108 528.233 1000.77 737.564 962.1 883.1C950.049 934.215 935.853 980.471 917.1 1024.1C909.668 1041.66 901.332 1058.33 893 1074.1C868.661 1068.88 849.527 1047.07 830.1 1033.1C778.584 997.007 701.583 903.131 689 832C690.667 823.001 692.334 813.999 693.1 804.1C698.957 784.453 703.27 739.893 697.1 706C687.499 638.458 677.953 577.352 642.1 520.1C614.539 475.114 577.057 429.024 530.1 401C522.487 395.82 456.042 362.598 455 358.1C489.234 292.306 544.766 228.651 600 182C616.665 169.001 633.335 155.999 649.1 143Z"/>
              <path className="piece p6" fillRule="evenodd" clipRule="evenodd" d="M354.1 56.1C422.85 55.847 487.702 71.463 541 92C562.909 100.442 591.897 105.232 608 119.1C608 120.667 608 121.333 608 122C553.132 153.898 485.112 234.315 449 287C436.699 304.946 428.984 327.928 414.1 344.1C412.71 347.796 357.299 344.761 352.1 339C352.667 245.676 352.333 152.324 351.1 58.1C352.1 58.333 354 57.667 354.1 56.1Z"/>
              <path className="piece p6" fillRule="evenodd" clipRule="evenodd" d="M2 56C99.657 56.333 197.343 56.667 294.1 56.1C295.667 399.299 296.333 741.701 296.1 1083.1C296.1 1164.32 296.1 1244.67 296.1 1324.1C297.001 1339 300.405 1400.78 294.1 1407C198.01 1407.33 100.99 1407.67 4 1407.1C2.667 958.712 1.333 509.288 0 59.1C0.667 58.667 1.333 57.333 2 56Z"/>
            </g>
          </svg>
        </div>
      </div>
    )
  }

  return (
    <main className={`${inter.className} min-h-screen bg-slate-50 dark:bg-slate-900`}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="flex items-center">
              <img 
                src="/images/logo-color.png" 
                alt="Logo" 
                className="h-8 w-auto"
              />
            </a>
            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6 text-slate-700 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-slate-600 dark:text-slate-300 hover:text-fuchsia-600 transition-colors">{t('Giới thiệu', 'About')}</a>
              <a href="#timeline" className="text-slate-600 dark:text-slate-300 hover:text-fuchsia-600 transition-colors">{t('Hành trình', 'Journey')}</a>
              <a href="#company" className="text-slate-600 dark:text-slate-300 hover:text-fuchsia-600 transition-colors">{t('Công ty', 'Company')}</a>
              <a href="#projects" className="text-slate-600 dark:text-slate-300 hover:text-fuchsia-600 transition-colors">{t('Dự án', 'Projects')}</a>
              <a href="#gallery" className="text-slate-600 dark:text-slate-300 hover:text-fuchsia-600 transition-colors">{t('Khoảnh khắc', 'Gallery')}</a>
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>
              <button 
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${soundEnabled ? 'text-fuchsia-600' : 'text-slate-400'}`}
                aria-label="Toggle sound"
              >
                {soundEnabled ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM12.293 7.293a1 1 0 011.414 0 1 1 0 001.414-1.414 1 1 0 00-1.414-1.414 1 1 0 00-.293.707v.414a1 1 0 001.414 1.414 1 1 0 00.293-.707V7.293zM14.657 4.929a1 1 0 011.414 0 1 1 0 001.414-1.414 1 1 0 00-1.414-1.414 1 1 0 00-.293.707v.414a1 1 0 001.414 1.414 1 1 0 00.293-.707V4.929z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
              <button 
                onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
                className="px-3 py-1.5 rounded-full bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-600 font-medium text-sm hover:bg-fuchsia-200 dark:hover:bg-fuchsia-900/50 transition-colors"
              >
                {lang === 'vi' ? 'EN' : 'VI'}
              </button>
              <a href="#contact" className="px-4 py-2 bg-fuchsia-600 text-white rounded-full text-sm font-medium hover:bg-fuchsia-700 transition-all hover:shadow-lg hover:shadow-fuchsia-500/30 btn-hover-line">
                {t('Liên hệ', 'Contact')}
              </a>
            </div>
            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-4">
                <div className="flex flex-col gap-4 px-4">
                  <a href="#about" className="text-slate-600 dark:text-slate-300 hover:text-fuchsia-600" onClick={() => setMobileMenuOpen(false)}>{t('Giới thiệu', 'About')}</a>
                  <a href="#timeline" className="text-slate-600 dark:text-slate-300 hover:text-fuchsia-600" onClick={() => setMobileMenuOpen(false)}>{t('Hành trình', 'Journey')}</a>
                  <a href="#company" className="text-slate-600 dark:text-slate-300 hover:text-fuchsia-600" onClick={() => setMobileMenuOpen(false)}>{t('Công ty', 'Company')}</a>
                  <a href="#projects" className="text-slate-600 dark:text-slate-300 hover:text-fuchsia-600" onClick={() => setMobileMenuOpen(false)}>{t('Dự án', 'Projects')}</a>
                  <a href="#gallery" className="text-slate-600 dark:text-slate-300 hover:text-fuchsia-600" onClick={() => setMobileMenuOpen(false)}>{t('Khoảnh khắc', 'Gallery')}</a>
                  <hr className="border-slate-200 dark:border-slate-700" />
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setDarkMode(!darkMode)}
                      className="flex items-center gap-2 text-slate-600 dark:text-slate-300"
                    >
                      {darkMode ? (
                        <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" /></svg>
                      ) : (
                        <svg className="w-5 h-5 text-slate-600" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
                      )}
                      <span className="text-sm">{t('Chế độ', 'Theme')}</span>
                    </button>
                    <button 
                      onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
                      className="px-3 py-1.5 rounded-full bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-600 font-medium text-sm"
                    >
                      {lang === 'vi' ? 'EN' : 'VI'}
                    </button>
                  </div>
                  <a href="#contact" className="px-4 py-2 bg-fuchsia-600 text-white rounded-full text-sm font-medium text-center hover:bg-fuchsia-700 transition-all hover:shadow-lg hover:shadow-fuchsia-500/30 btn-hover-line">
                    {t('Liên hệ', 'Contact')}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section - info2.html */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* SVG Background - info2.html */}
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0, zIndex: 0, pointerEvents: 'none' }}>
          <defs>
            <style>{`
              @keyframes float1 {
                0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
                50% { transform: translate(0px, -15px) rotate(2deg); }
              }
              @keyframes float2 {
                0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
                50% { transform: translate(0px, 15px) rotate(-2deg); }
              }
              @keyframes float3 {
                0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
                50% { transform: translate(5px, -12px) rotate(1.5deg); }
              }
              @keyframes float4 {
                0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
                50% { transform: translate(-5px, 12px) rotate(-1.5deg); }
              }
              @keyframes dash { to { stroke-dashoffset: 0; } }
              @keyframes slow-spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
              @keyframes slide-timeline {
                0% { transform: translateX(0); opacity: 0;}
                15% { opacity: 1; }
                85% { opacity: 1; }
                100% { transform: translateX(140px); opacity: 0;}
              }
              .anim-f1 { animation: float1 6s infinite cubic-bezier(0.4, 0, 0.2, 1); }
              .anim-f2 { animation: float2 7.5s infinite cubic-bezier(0.4, 0, 0.2, 1); }
              .anim-f3 { animation: float3 8s infinite cubic-bezier(0.4, 0, 0.2, 1); }
              .anim-f4 { animation: float4 6.5s infinite cubic-bezier(0.4, 0, 0.2, 1); }
              .spin-box { animation: slow-spin 20s linear infinite; transform-origin: center; }
              .timeline-node { animation:4s infinite linear slide-timeline ; }
              .bg-path {
                stroke-dasharray: 10 20;
                stroke-dashoffset: 1000;
                animation: dash 30s linear infinite;
              }
            `}</style>
            <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.04" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          <circle cx="10%" cy="15%" r="250" fill="url(#glowGrad)" filter="url(#glow)" className="anim-f1"/>
          <circle cx="90%" cy="85%" r="250" fill="url(#glowGrad)" filter="url(#glow)" className="anim-f2"/>

          <g fill="none" strokeWidth="1.5" opacity="0.3">
            <line x1="10%" y1="15%" x2="90%" y2="85%" stroke="#8b5cf6" className="bg-path" style={{ animationDirection: 'reverse' }}/>
            <line x1="10%" y1="85%" x2="90%" y2="15%" stroke="#3b82f6" className="bg-path" style={{ animationDuration: '40s', strokeDasharray: '5 15' }}/>
          </g>

          {/* Top Left */}
          <svg x="10%" y="15%" width="0" height="0" overflow="visible">
            <g className="anim-f1">
              <polygon points="-40,-15 0,-35 40,-15 0,5" fill="none" stroke="#6366f1" strokeWidth="1.5" opacity="0.5" />
              <polygon points="-40,0 0,-20 40,0 0,20" fill="none" stroke="#8b5cf6" strokeWidth="1.5" opacity="0.8" strokeDasharray="3 3"/>
              <polygon points="-40,15 0,-5 40,15 0,35" fill="none" stroke="#3b82f6" strokeWidth="2" filter="url(#glow)"/>
              <path d="M50,-45 C70,-65 90,-5 110,-25" fill="none" stroke="#a855f7" strokeWidth="1.5" opacity="0.6"/>
              <line x1="110" y1="-25" x2="125" y2="-40" stroke="#a855f7" strokeWidth="1" opacity="0.4" />
              <circle cx="50" cy="-45" r="2.5" fill="#fff" stroke="#a855f7" strokeWidth="1"/>
              <circle cx="110" cy="-25" r="2.5" fill="#fff" stroke="#a855f7" strokeWidth="1"/>
              <circle cx="125" cy="-40" r="2" fill="#a855f7" />
            </g>
          </svg>

          {/* Top Right */}
          <svg x="90%" y="15%" width="0" height="0" overflow="visible">
            <g className="anim-f2">
              <g className="spin-box">
                <rect x="-30" y="-30" width="60" height="60" fill="none" stroke="#6366f1" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7"/>
                <rect x="-33" y="-33" width="6" height="6" fill="#1e1e2f" stroke="#8b5cf6" strokeWidth="1.5"/>
                <rect x="27" y="-33" width="6" height="6" fill="#1e1e2f" stroke="#8b5cf6" strokeWidth="1.5"/>
                <rect x="-33" y="27" width="6" height="6" fill="#1e1e2f" stroke="#8b5cf6" strokeWidth="1.5"/>
                <rect x="27" y="27" width="6" height="6" fill="#1e1e2f" stroke="#8b5cf6" strokeWidth="1.5"/>
              </g>
              <g transform="translate(10, 5) rotate(-15)">
                <polygon points="0,0 0,20 5,16 10,24 13,22 8,14 15,14" fill="#a855f7" stroke="#fff" strokeWidth="1" filter="url(#glow)"/>
                <rect x="18" y="16" width="35" height="12" rx="4" fill="#a855f7" opacity="0.9"/>
              </g>
            </g>
          </svg>

          {/* Bottom Left */}
          <svg x="10%" y="85%" width="0" height="0" overflow="visible">
            <g className="anim-f3">
              <rect x="-80" y="-15" width="70" height="45" rx="6" fill="#111" stroke="#8b5cf6" strokeWidth="1.5" opacity="0.8"/>
              <rect x="-80" y="-15" width="70" height="12" rx="6" fill="#8b5cf6" opacity="0.3"/>
              <circle cx="-10" cy="10" r="3.5" fill="#a855f7" filter="url(#glow)"/>
              <circle cx="-80" cy="10" r="3.5" fill="#3b82f6" />
              <rect x="40" y="-45" width="80" height="55" rx="6" fill="#111" stroke="#3b82f6" strokeWidth="1.5" opacity="0.8"/>
              <rect x="40" y="-45" width="80" height="12" rx="6" fill="#3b82f6" opacity="0.3"/>
              <circle cx="40" cy="-20" r="3.5" fill="#a855f7" filter="url(#glow)"/>
              <circle cx="120" cy="-20" r="3.5" fill="#6366f1" />
              <path d="M-10,10 C15,10 15,-20 40,-20" fill="none" stroke="#a855f7" strokeWidth="2" opacity="0.7" strokeLinecap="round"/>
            </g>
          </svg>

          {/* Bottom Right */}
          <svg x="90%" y="85%" width="0" height="0" overflow="visible">
            <g className="anim-f4">
              <line x1="-90" y1="0" x2="90" y2="0" stroke="#6366f1" strokeWidth="1" opacity="0.5"/>
              <line x1="-90" y1="20" x2="90" y2="20" stroke="#6366f1" strokeWidth="1" opacity="0.3"/>
              <line x1="-50" y1="-15" x2="-50" y2="35" stroke="#3b82f6" strokeWidth="1.5" filter="url(#glow)"/>
              <polygon points="-55,-15 -45,-15 -50,-5" fill="#3b82f6"/>
              <polygon points="-10,-4 -6,0 -10,4 -14,0" fill="#a855f7" opacity="0.8"/>
              <polygon points="30,-4 34,0 30,4 26,0" fill="#a855f7" opacity="0.4"/>
              <polygon points="70,16 74,20 70,24 66,20" fill="#8b5cf6" opacity="0.8"/>
              <polygon points="-75,-4 -71,0 -75,4 -79,0" fill="#fff" filter="url(#glow)" className="timeline-node"/>
            </g>
          </svg>

          <g fill="#ffffff" opacity="0.15">
            <circle cx="20%" cy="25%" r="1.5" className="anim-f2"/>
            <circle cx="85%" cy="75%" r="2" className="anim-f4"/>
            <circle cx="50%" cy="10%" r="1" className="anim-f1"/>
            <circle cx="45%" cy="90%" r="1" className="anim-f3"/>
            <circle cx="8%" cy="50%" r="1.5" className="anim-f1"/>
          </g>
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <p className="text-fuchsia-600 font-medium mb-4">{t('Xin chào, tôi là', 'Hello, I am')}</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-4">
                Đoàn Quyết <span className="bg-gradient-to-r from-fuchsia-600 to-fuchsia-600 bg-clip-text text-transparent">Thắng</span>
              </h1>
              <p className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 mb-2">
                {t('Trưởng nhóm Thiết kế Đồ họa', 'Graphic Design Team Leader')}
              </p>
              <p className="text-slate-500 dark:text-slate-400 mb-6">{t('tại Gzone JSC', 'at Gzone JSC')}</p>
              
              <p className="text-slate-600 dark:text-slate-300 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
                {t('5+ năm dẫn dắt đội ngũ thiết kế, mang đến visual identity cho 50+ thương hiệu. Từ concept đến completion - tôi biến ý tưởng thành hiện thực.', '5+ years leading design teams, delivering visual identities for 50+ brands. From concept to completion - I turn ideas into reality.')}
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
                {skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-700 dark:text-violet-300 rounded-full text-sm">
                    {skill.name}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a href="#contact" className="px-6 py-3 bg-fuchsia-600 text-white rounded-full font-medium hover:bg-fuchsia-700 transition-all hover:shadow-lg hover:shadow-fuchsia-500/30 btn-hover-line">
                  {t('Liên hệ ngay', 'Contact Me')}
                </a>
                <a href="#projects" className="px-6 py-3 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-full font-medium hover:border-fuchsia-600 hover:text-fuchsia-600 transition-all">
                  {t('Xem dự án', 'View Projects')}
                </a>
              </div>
            </div>

            <div className="flex justify-center scroll-reveal-scale">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-fuchsia-600 rounded-3xl blur-2xl opacity-40 animate-pulse"></div>
                <div 
                  className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden ring-4 ring-white dark:ring-slate-800 shadow-2xl cursor-pointer img-card"
                  onClick={() => setLightbox({ src: '/images/full/personal_00.jpg', alt: 'Đoàn Quyết Thắng' })}
                >
                  <img src="/images/full/personal_00.jpg" alt="Đoàn Quyết Thắng" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-white dark:bg-slate-800 scroll-reveal">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-4">
            {t('Về', 'About')} <span className="text-fuchsia-600">{t('tôi', 'Me')}</span>
          </h2>
          <p className="text-slate-500 text-center mb-8 max-w-2xl mx-auto">
            {t('Designer & Video Editor & AI với đam mê sáng tạo và công nghệ', 'Designer & Video Editor & AI with passion for creativity and technology')}
          </p>

          {/* Skills */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">{t('Kỹ năng chính', 'Main Skills')}</h3>
              <div className="space-y-3">
                {skills.map((skill, i) => (
                  <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600 dark:text-slate-300">{skill.name}</span>
                    </div>
                    <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-fuchsia-600 to-violet-600 rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">{t('Phần mềm sử dụng', 'Software I Use')}</h3>
              <div className="flex flex-wrap gap-3">
                {software.map((sw, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-fuchsia-100 dark:hover:bg-fuchsia-900/30 hover:scale-105 transition-all cursor-default">
                    <img src={sw.icon} alt={sw.name} className="w-6 h-6" onError={(e) => {e.target.style.display='none'}} />
                    <span className="text-sm text-slate-700 dark:text-slate-200">{sw.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills with SVG */}
          <div className="mb-8">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-6 text-center">{t('Kỹ năng chuyên môn', 'Professional Skills')}</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Video Editor */}
              <div className="bg-slate-800 rounded-2xl p-4 shadow-lg border border-slate-700 hover:border-orange-500 transition-all duration-300 hover-scale glow-orange">
                <h4 className="text-orange-500 font-semibold text-center mb-3 text-sm uppercase tracking-wide">Video Editor</h4>
                <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto rounded-lg bg-slate-900">
                  <defs>
                    <linearGradient id="trackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#333" />
                      <stop offset="100%" stopColor="#222" />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="0" width="300" height="30" fill="#111" />
                  <line x1="0" y1="30" x2="300" y2="30" stroke="#444" strokeWidth="1" />
                  <path d="M50,20 L50,30 M100,15 L100,30 M150,20 L150,30 M200,15 L200,30 M250,20 L250,30" stroke="#666" strokeWidth="1" />
                  <rect x="10" y="50" width="280" height="30" fill="url(#trackGrad)" rx="4" />
                  <text x="20" y="70" fill="#888" fontSize="10" fontFamily="sans-serif">Video.mp4</text>
                  <polygon points="100,55 106,65 100,75 94,65" fill="#e2b714" />
                  <polygon points="200,55 206,65 200,75 194,65" fill="#e2b714" />
                  <rect x="10" y="90" width="280" height="30" fill="url(#trackGrad)" rx="4" />
                  <text x="20" y="110" fill="#888" fontSize="10" fontFamily="sans-serif">Audio.wav</text>
                  <polygon points="150,95 156,105 150,115 144,105" fill="#e2b714" />
                  <g>
                    <animateTransform attributeName="transform" type="translate" values="20,0; 280,0; 20,0" dur="4s" repeatCount="indefinite" />
                    <polygon points="-6,15 6,15 0,25" fill="#ff2a2a" />
                    <line x1="0" y1="15" x2="0" y2="180" stroke="#ff2a2a" strokeWidth="1.5" />
                  </g>
                </svg>
              </div>

              {/* Designer */}
              <div className="bg-slate-800 rounded-2xl p-4 shadow-lg border border-slate-700 hover:border-cyan-500 transition-all duration-300 hover-scale glow-cyan">
                <h4 className="text-cyan-400 font-semibold text-center mb-3 text-sm uppercase tracking-wide">Designer</h4>
                <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto rounded-lg bg-slate-900">
                  <path fill="none" stroke="#00F0FF" strokeWidth="3" strokeLinecap="round">
                    <animate attributeName="d" 
                      values="M 50 100 C 100 20, 200 20, 250 100; M 50 100 C 100 180, 200 180, 250 100; M 50 100 C 100 20, 200 20, 250 100" 
                      dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" />
                  </path>
                  <line x1="50" y1="100" x2="100" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4">
                    <animate attributeName="y2" values="20; 180; 20" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" />
                  </line>
                  <line x1="250" y1="100" x2="200" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4">
                    <animate attributeName="y2" values="20; 180; 20" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" />
                  </line>
                  <rect x="46" y="96" width="8" height="8" fill="#fff" stroke="#00F0FF" strokeWidth="2" />
                  <rect x="246" y="96" width="8" height="8" fill="#fff" stroke="#00F0FF" strokeWidth="2" />
                  <circle cx="100" r="5" fill="#00F0FF">
                    <animate attributeName="cy" values="20; 180; 20" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" />
                  </circle>
                  <circle cx="200" r="5" fill="#00F0FF">
                    <animate attributeName="cy" values="20; 180; 20" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" />
                  </circle>
                </svg>
              </div>

              {/* AI */}
              <div className="bg-slate-800 rounded-2xl p-4 shadow-lg border border-slate-700 hover:border-emerald-400 transition-all duration-300 hover-scale glow-emerald">
                <h4 className="text-emerald-400 font-semibold text-center mb-3 text-sm uppercase tracking-wide">AI</h4>
                <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto rounded-lg bg-slate-900">
                  <text x="20" y="30" fill="#00fff2" opacity="0.1" fontFamily="monospace" fontSize="12">101 010 111 000</text>
                  <text x="20" y="180" fill="#00fff2" opacity="0.1" fontFamily="monospace" fontSize="12">011 100 010 101</text>
                  <rect x="30" y="60" width="40" height="80" fill="none" stroke="#475569" strokeWidth="2" rx="4"/>
                  <text x="50" y="90" fill="#fff" fontFamily="monospace" fontSize="14" textAnchor="middle">X₁</text>
                  <text x="50" y="130" fill="#fff" fontFamily="monospace" fontSize="14" textAnchor="middle">X₂</text>
                  <rect x="130" y="40" width="40" height="120" fill="none" stroke="#00fff2" strokeWidth="2" rx="4"/>
                  <text x="150" y="70" fill="#00fff2" fontFamily="monospace" fontSize="14" textAnchor="middle">W₁</text>
                  <text x="150" y="105" fill="#00fff2" fontFamily="monospace" fontSize="14" textAnchor="middle">W₂</text>
                  <text x="150" y="140" fill="#00fff2" fontFamily="monospace" fontSize="14" textAnchor="middle">W₃</text>
                  <rect x="230" y="80" width="40" height="40" fill="#00fff2" opacity="0.2" rx="4"/>
                  <rect x="230" y="80" width="40" height="40" fill="none" stroke="#00fff2" strokeWidth="2" rx="4"/>
                  <text x="250" y="105" fill="#fff" fontFamily="monospace" fontSize="16" fontWeight="bold" textAnchor="middle">Y</text>
                  <g stroke="#00fff2" strokeWidth="2" opacity="0.6">
                    <line x1="75" y1="85" x2="125" y2="65" strokeDasharray="4">
                      <animate attributeName="strokeDashoffset" from="20" to="0" dur="1s" repeatCount="indefinite"/>
                    </line>
                    <line x1="75" y1="85" x2="125" y2="100" strokeDasharray="4">
                      <animate attributeName="strokeDashoffset" from="20" to="0" dur="1s" repeatCount="indefinite"/>
                    </line>
                    <line x1="75" y1="125" x2="125" y2="100" strokeDasharray="4">
                      <animate attributeName="strokeDashoffset" from="20" to="0" dur="1s" repeatCount="indefinite"/>
                    </line>
                    <line x1="75" y1="125" x2="125" y2="135" strokeDasharray="4">
                      <animate attributeName="strokeDashoffset" from="20" to="0" dur="1s" repeatCount="indefinite"/>
                    </line>
                    <line x1="175" y1="65" x2="225" y2="100" strokeDasharray="4">
                      <animate attributeName="strokeDashoffset" from="20" to="0" dur="0.8s" repeatCount="indefinite"/>
                    </line>
                    <line x1="175" y1="100" x2="225" y2="100" strokeDasharray="4" strokeWidth="3">
                      <animate attributeName="strokeDashoffset" from="20" to="0" dur="0.8s" repeatCount="indefinite"/>
                    </line>
                    <line x1="175" y1="135" x2="225" y2="100" strokeDasharray="4">
                      <animate attributeName="strokeDashoffset" from="20" to="0" dur="0.8s" repeatCount="indefinite"/>
                    </line>
                  </g>
                </svg>
              </div>

              {/* Team Leader */}
              <div className="bg-slate-800 rounded-2xl p-4 shadow-lg border border-slate-700 hover:border-yellow-500 transition-all duration-300 hover-scale glow-yellow">
                <h4 className="text-yellow-500 font-semibold text-center mb-3 text-sm uppercase tracking-wide">Team Leader</h4>
                <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto rounded-lg bg-slate-900">
                  <g stroke="#facc15" strokeWidth="2" strokeDasharray="6" opacity="0.8">
                    <line x1="150" y1="60" x2="70" y2="135">
                      <animate attributeName="strokeDashoffset" from="24" to="0" dur="1s" repeatCount="indefinite"/>
                    </line>
                    <line x1="150" y1="60" x2="150" y2="145">
                      <animate attributeName="strokeDashoffset" from="24" to="0" dur="1s" repeatCount="indefinite"/>
                    </line>
                    <line x1="150" y1="60" x2="230" y2="135">
                      <animate attributeName="strokeDashoffset" from="24" to="0" dur="1s" repeatCount="indefinite"/>
                    </line>
                  </g>
                  <circle cx="150" cy="50" r="20" fill="none" stroke="#facc15" strokeWidth="2">
                    <animate attributeName="r" values="20; 40; 20" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="1; 0; 1" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="150" cy="50" r="16" fill="#facc15" />
                  <circle cx="150" cy="50" r="8" fill="#1e293b" />
                  <circle cx="150" cy="50" r="3" fill="#facc15" />
                  <circle cx="70" cy="135" r="12" fill="#475569">
                    <animate attributeName="fill" values="#475569; #facc15; #475569" dur="2s" begin="0.2s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="150" cy="145" r="12" fill="#475569">
                    <animate attributeName="fill" values="#475569; #facc15; #475569" dur="2s" begin="0.6s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="230" cy="135" r="12" fill="#475569">
                    <animate attributeName="fill" values="#475569; #facc15; #475569" dur="2s" begin="0.8s" repeatCount="indefinite"/>
                  </circle>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline" className="py-16 bg-white dark:bg-slate-800 scroll-reveal-left">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-4">
            {t('Hành', 'My')} <span className="text-fuchsia-600">{t('trình', 'Journey')}</span>
          </h2>
          <p className="text-slate-500 text-center mb-8">{t('Lịch sử làm việc & kinh nghiệm', 'Work history & experience')}</p>

          {/* Animated Journey SVG */}
          <div className="max-w-md mx-auto mb-12">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" className="w-full h-auto">
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8"/>
                  <stop offset="33%" stopColor="#818cf8"/>
                  <stop offset="66%" stopColor="#c026d3"/>
                  <stop offset="100%" stopColor="#f59e0b"/>
                </linearGradient>
                <filter id="glow"><feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="currentColor" floodOpacity="0.6"/></filter>
              </defs>
              <circle cx="150" cy="150" r="130" fill="none" stroke="#1e293b" strokeWidth="4"/>
              <circle cx="150" cy="150" r="130" fill="none" stroke="url(#ringGrad)" strokeWidth="4" strokeLinecap="round" className="progress-ring" transform="rotate(-90 150 150)" style={{ strokeDasharray: 817, strokeDashoffset: 817, animation: 'timerLoop 16s linear infinite' }} />
              <style>{`
                .progress-ring { stroke-dasharray: 817; stroke-dashoffset: 817; animation: timerLoop 16s linear infinite; }
                @keyframes timerLoop { 0% { stroke-dashoffset: 817; } 100% { stroke-dashoffset: 0; } }
                .stage { opacity: 0; transform-origin: 150px 150px; animation: evolve 16s infinite; }
                .stage-1 { animation-delay: 0s; }
                .stage-2 { animation-delay: 4s; }
                .stage-3 { animation-delay: 8s; }
                .stage-4 { animation-delay: 12s; }
                @keyframes evolve { 0% { opacity: 0; transform: scale(0.6) translateY(20px); } 5% { opacity: 1; transform: scale(1) translateY(0); } 20% { opacity: 1; transform: scale(1.05) translateY(-5px); } 25% { opacity: 0; transform: scale(1.1) translateY(-15px); } 100% { opacity: 0; } }
                .year { font-weight: 800; font-size: 22px; }
                .main-text { font-weight: 600; font-size: 15px; fill: #e2e8f0; }
              `}</style>
              <g className="stage stage-1">
                <circle cx="150" cy="120" r="45" fill="#38bdf8" opacity="0.1" filter="url(#glow)"/>
                <g transform="translate(150, 120)">
                  <circle cx="0" cy="-10" r="14" fill="#bae6fd"/>
                  <path d="M-15,10 Q0,25 15,10 Q20,0 10,-5 Q0,0 -10,-5 Q-20,0 -15,10" fill="#38bdf8"/>
                </g>
                <text x="150" y="215" textAnchor="middle" className="year" fill="#38bdf8">2018</text>
                <text x="150" y="245" textAnchor="middle" className="main-text">Chập chững làm quen</text>
              </g>
              <g className="stage stage-2">
                <circle cx="150" cy="120" r="45" fill="#818cf8" opacity="0.15" filter="url(#glow)"/>
                <g transform="translate(150, 120)">
                  <circle cx="0" cy="-15" r="12" fill="#a5b4fc"/>
                  <path d="M-15,20 L-15,5 Q0,-5 15,5 L15,20 Z" fill="#818cf8"/>
                  <path d="M-16,10 L-2,18 L-2,30 L-16,22 Z M2,18 L16,10 L16,22 L2,30 Z" fill="#ffffff"/>
                </g>
                <text x="150" y="215" textAnchor="middle" className="year" fill="#818cf8">2019 - 2021</text>
                <text x="150" y="245" textAnchor="middle" className="main-text">Design / Freelance</text>
              </g>
              <g className="stage stage-3">
                <circle cx="150" cy="120" r="50" fill="#c026d3" opacity="0.2" filter="url(#glow)"/>
                <g transform="translate(150, 120)">
                  <path d="M-25,15 Q0,35 25,15 L15,-20 Q0,-10 -15,-20 Z" fill="#e879f9"/>
                  <path d="M0,-25 L-12,-5 L0,20 L12,-5 Z" fill="#c026d3"/>
                  <circle cx="0" cy="-25" r="12" fill="#fae8ff"/>
                  <path d="M-4,-4 L4,-4 L0,4 Z" fill="#ffffff" transform="translate(0, -5)"/>
                </g>
                <text x="150" y="215" textAnchor="middle" className="year" fill="#c026d3">2023</text>
                <text x="150" y="245" textAnchor="middle" className="main-text">Team Leader quản lý</text>
              </g>
              <g className="stage stage-4">
                <circle cx="150" cy="120" r="45" fill="#f59e0b" opacity="0.2" filter="url(#glow)"/>
                <g transform="translate(150, 120)">
                  <path d="M-15,20 L-10,0 Q0,-5 10,0 L15,20 Z" fill="#f59e0b"/>
                  <path d="M-15,20 Q-20,10 -12,-2" stroke="#fbbf24" strokeWidth="3" fill="none"/>
                  <circle cx="0" cy="-10" r="12" fill="#fef3c7"/>
                  <rect x="-20" y="10" width="40" height="20" rx="2" fill="#ffffff"/>
                  <path d="M-25,30 L25,30" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round"/>
                </g>
                <text x="150" y="215" textAnchor="middle" className="year" fill="#f59e0b">2023+</text>
                <text x="150" y="245" textAnchor="middle" className="main-text">Hành trình tiếp diễn</text>
              </g>
            </svg>
          </div>

          {/* Timeline - horizontal on PC, vertical on mobile */}
          <div className="relative">
            {/* Timeline line - horizontal on md+ - nối các nút tròn phía trên */}
            <div className="hidden md:block absolute left-0 right-0 top-0 h-0.5 bg-gradient-to-r from-slate-400 via-indigo-500 to-fuchsia-600"></div>
            <div className="md:hidden absolute left-4 top-4 bottom-0 w-0.5 bg-gradient-to-b from-slate-400 via-indigo-500 to-fuchsia-600"></div>

            {/* Timeline items - horizontal on md+ - 2018 -> 2023 */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8 md:gap-4">
              {/* Item 1 - 2018 (oldest) */}
              <div className="relative md:w-1/4">
                <div className="hidden md:block absolute left-1/2 -top-2 w-4 h-4 bg-slate-400 rounded-full transform -translate-x-1/2 ring-4 ring-white dark:ring-slate-800 z-10"></div>
                <div className="md:hidden absolute left-4 top-0 w-4 h-4 bg-slate-400 rounded-full transform -translate-x-1/2 ring-4 ring-white dark:ring-slate-800 z-10"></div>
                <div className="md:text-center ml-12 md:ml-0 p-4 bg-slate-50 dark:bg-slate-700 rounded-xl shadow-md mt-6 md:mt-6 hover-slide-up transition-all duration-300">
                  <span className="text-xs font-semibold text-slate-400">2018</span>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t('Bắt đầu', 'Started')}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{t('Học tập', 'Learning')}</p>
                  <p className="text-sm text-slate-500 mt-2">{t('Thiết kế ĐH', 'Graphic Design')}</p>
                </div>
              </div>

              {/* Item 2 - 2019-2021 */}
              <div className="relative md:w-1/4">
                <div className="hidden md:block absolute left-1/2 -top-2 w-4 h-4 bg-indigo-500 rounded-full transform -translate-x-1/2 ring-4 ring-white dark:ring-slate-800 z-10"></div>
                <div className="md:hidden absolute left-4 top-0 w-4 h-4 bg-indigo-500 rounded-full transform -translate-x-1/2 ring-4 ring-white dark:ring-slate-800 z-10"></div>
                <div className="md:text-center ml-12 md:ml-0 p-4 bg-slate-50 dark:bg-slate-700 rounded-xl shadow-md mt-6 md:mt-6 hover-slide-up transition-all duration-300">
                  <span className="text-xs font-semibold text-indigo-500">2019 - 2021</span>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t('Designer', 'Designer')}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{t('Freelance', 'Freelance')}</p>
                  <p className="text-sm text-slate-500 mt-2">{t('Branding', 'Branding')}</p>
                </div>
              </div>

              {/* Item 3 - 2021-2023 */}
              <div className="relative md:w-1/4">
                <div className="hidden md:block absolute left-1/2 -top-2 w-4 h-4 bg-violet-500 rounded-full transform -translate-x-1/2 ring-4 ring-white dark:ring-slate-800 z-10"></div>
                <div className="md:hidden absolute left-4 top-0 w-4 h-4 bg-violet-500 rounded-full transform -translate-x-1/2 ring-4 ring-white dark:ring-slate-800 z-10"></div>
                <div className="md:text-center ml-12 md:ml-0 p-4 bg-slate-50 dark:bg-slate-700 rounded-xl shadow-md mt-6 md:mt-6 hover-slide-up transition-all duration-300">
                  <span className="text-xs font-semibold text-violet-500">2021 - 2023</span>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t('Senior', 'Senior Designer')}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Gzone JSC</p>
                  <p className="text-sm text-slate-500 mt-2">{t('UI/UX, Marketing', 'UI/UX, Marketing')}</p>
                </div>
              </div>

              {/* Item 4 - 2023 (current/newest) */}
              <div className="relative md:w-1/4">
                <div className="hidden md:block absolute left-1/2 -top-2 w-4 h-4 bg-fuchsia-600 rounded-full transform -translate-x-1/2 ring-4 ring-white dark:ring-slate-800 z-10"></div>
                <div className="md:hidden absolute left-4 top-0 w-4 h-4 bg-fuchsia-600 rounded-full transform -translate-x-1/2 ring-4 ring-white dark:ring-slate-800 z-10"></div>
                <div className="md:text-center ml-12 md:ml-0 p-4 bg-slate-50 dark:bg-slate-700 rounded-xl shadow-md mt-6 md:mt-6 hover-slide-up transition-all duration-300">
                  <span className="text-xs font-semibold text-fuchsia-600">{t('2023 - HIỆN TẠI', '2023 - PRESENT')}</span>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t('Trưởng nhóm', 'Team Leader')}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Gzone JSC</p>
                  <p className="text-sm text-slate-500 mt-2">{t('Quản lý đội ngũ', 'Team Management')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Section */}
      <section id="company" className="py-20 bg-gradient-to-r from-fuchsia-900 to-indigo-900 text-white scroll-reveal">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-violet-300 mb-2">{t('Làm việc tại', 'Working at')}</p>
            <h2 className="text-3xl font-bold mb-2">Gzone JSC</h2>
            <p className="text-violet-200">{t('Nhà phát hành game mobile hàng đầu Việt Nam', 'Vietnam Leading Mobile Game Publisher')}</p>
          </div>

          <div className="flex justify-center gap-4 mb-10">
            <a href="https://gzone.vn" target="_blank" rel="noopener noreferrer" className="px-5 py-2 bg-white text-fuchsia-900 rounded-full font-medium hover:scale-105 transition-transform hover-bounce">
              gzone.vn
            </a>
            <a href="https://zoneplay.vn" target="_blank" rel="noopener noreferrer" className="px-5 py-2 border-2 border-white/30 text-white rounded-full font-medium hover:bg-white/10 transition-colors glow-white">
              zoneplay.vn
            </a>
          </div>

          <h3 className="text-xl font-semibold text-center mb-6">🎮 Games Portfolio</h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 mb-10">
            {gzoneGames.slice(0, 12).map((game, i) => (
              <a 
                key={i}
                href={game.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-sm rounded-xl p-3 hover:bg-white/20 transition-all group flex flex-col items-center hover-scale"
              >
                <div className="relative mb-2">
                  <img src={game.icon} alt={game.name} className="w-10 h-10 mx-auto object-contain" />
                  {game.hot && <span className="absolute -top-1 -right-1 text-[8px] bg-red-500 text-white px-1 rounded">HOT</span>}
                </div>
                <p className="text-xs font-medium text-center group-hover:text-yellow-300">{game.name}</p>
              </a>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Games', value: gzoneGames.length },
              { label: t('Thị trường', 'Markets'), value: 'SEA' },
              { label: t('Năm thành lập', 'Founded'), value: '2015' },
              { label: 'Team', value: '50+' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-violet-200">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900 scroll-reveal-right">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-4">
            {t('Dự', 'Pro')} <span className="text-fuchsia-600">{t('án', 'jects')}</span>
          </h2>
          <p className="text-slate-500 text-center mb-12">{t('Các dự án đã tham gia', 'Projects I\'ve worked on')}</p>

          {/* Carousel - works on both PC and Mobile */}
          <div className="relative max-w-5xl mx-auto">
            {/* Prev Button */}
            <button 
              onClick={prevProject}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 dark:bg-slate-800/90 rounded-full flex items-center justify-center shadow-lg hover:bg-fuchsia-600 hover:text-white transition-all -translate-x-4 md:-translate-x-6"
              aria-label="Previous project"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            {/* Next Button */}
            <button 
              onClick={nextProject}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 dark:bg-slate-800/90 rounded-full flex items-center justify-center shadow-lg hover:bg-fuchsia-600 hover:text-white transition-all translate-x-4 md:translate-x-6"
              aria-label="Next project"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Carousel Container */}
            <div className="overflow-hidden py-4">
              <div 
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentProject * 100}%)` }}
              >
                {projectSlides.map((project, i) => (
                  <div 
                    key={i}
                    className="w-full flex-shrink-0 px-2"
                  >
                    <div 
                      className="rounded-2xl shadow-2xl cursor-pointer group overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                      onClick={() => setLightbox({ src: project.full, alt: project.title })}
                    >
                      <div className="aspect-video bg-slate-200 dark:bg-slate-800">
                        <img 
                          src={project.full} 
                          alt={project.title} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {projectSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentProject(i)}
                  className={`h-2 rounded-full transition-all hover:scale-125 hover:bg-fuchsia-400 ${
                    i === currentProject ? 'w-8 bg-fuchsia-600' : 'w-2 bg-slate-300 dark:bg-slate-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white dark:bg-slate-800 scroll-reveal-left">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-4">
            {t('Khoảnh', 'Mo')} <span className="text-fuchsia-600">{t('khắc', 'ments')}</span>
          </h2>
          <p className="text-slate-500 text-center mb-12">{personalPhotos.length} {t('khoảnh khắc trong cuộc sống', 'moments in life')}</p>

          {/* Carousel - works on both PC and Mobile */}
          <div className="relative max-w-5xl mx-auto">
            {/* Prev Button */}
            <button 
              onClick={prevPhoto}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 dark:bg-slate-800/90 rounded-full flex items-center justify-center shadow-lg hover:bg-pink-500 hover:text-white transition-all -translate-x-4 md:-translate-x-6"
              aria-label="Previous photo"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            {/* Next Button */}
            <button 
              onClick={nextPhoto}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 dark:bg-slate-800/90 rounded-full flex items-center justify-center shadow-lg hover:bg-pink-500 hover:text-white transition-all translate-x-4 md:translate-x-6"
              aria-label="Next photo"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Carousel Container */}
            <div className="overflow-hidden py-4">
              <div 
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentPhoto * 100}%)` }}
              >
                {personalPhotos.map((photo, i) => (
                  <div 
                    key={i}
                    className="w-full flex-shrink-0 px-2"
                  >
                    <div 
                      className="rounded-2xl shadow-xl cursor-pointer group overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                      onClick={() => setLightbox({ src: photo.full, alt: photo.title })}
                    >
                      <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-700">
                        <img 
                          src={photo.full} 
                          alt={photo.title} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {personalPhotos.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPhoto(i)}
                  className={`h-2 rounded-full transition-all hover:scale-125 hover:bg-pink-400 ${
                    i === currentPhoto ? 'w-8 bg-pink-500' : 'w-2 bg-slate-300 dark:bg-slate-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-900 scroll-reveal-scale">
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              {t('Liên', 'Get in')} <span className="text-fuchsia-600">{t('hệ', 'Touch')}</span>
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto">{t('Bạn có dự án thú vị? Hãy liên hệ với tôi!', 'Have an interesting project? Let\'s connect!')}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <a 
                href="mailto:tearsheroes@gmail.com" 
                className="flex items-center gap-4 p-5 bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                <div className="w-14 h-14 bg-fuchsia-100 dark:bg-fuchsia-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-fuchsia-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="font-medium text-slate-900 dark:text-white">tearsheroes@gmail.com</p>
                </div>
              </a>

              <a 
                href="tel:0354329078" 
                className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-fuchsia-100 dark:bg-fuchsia-900/30 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-fuchsia-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Phone</p>
                  <p className="font-medium text-slate-900 dark:text-white">0354329078</p>
                </div>
              </a>

              <div className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-md">
                <div className="w-12 h-12 bg-fuchsia-100 dark:bg-fuchsia-900/30 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-fuchsia-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="font-medium text-slate-900 dark:text-white">Hanoi, Vietnam</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-md">
                <div className="w-12 h-12 bg-fuchsia-100 dark:bg-fuchsia-900/30 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-fuchsia-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Company</p>
                  <p className="font-medium text-slate-900 dark:text-white">Gzone JSC</p>
                </div>
              </div>
            </div>

            {/* Contact Form - Formspree */}
            <form action="https://formspree.io/f/mojnbvln" method="POST" className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t('Tên của bạn', 'Your Name')}</label>
                <input type="text" name="name" placeholder={t('Nhập tên...', 'Enter your name...')} className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t('Email', 'Email')}</label>
                <input type="email" name="email" placeholder="email@example.com" className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t('Tin nhắn', 'Message')}</label>
                <textarea name="message" rows={4} placeholder={t('Dự án của bạn...', 'Tell me about your project...')} className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent outline-none resize-none" required></textarea>
              </div>
              <button type="submit" className="w-full py-3 bg-fuchsia-600 text-white font-medium rounded-lg hover:bg-fuchsia-700 transition-colors">
                {t('Gửi tin nhắn', 'Send Message')}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-slate-500 text-sm">
            © 2026 Đoàn Quyết Thắng. {t('Tất cả quyền được bảo lưu.', 'All rights reserved.')}
          </p>
        </div>
      </footer>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox 
          src={lightbox.src} 
          alt={lightbox.alt} 
          onClose={() => setLightbox(null)} 
        />
      )}

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 flex items-center justify-center cursor-pointer bg-transparent border-none"
        style={{ filter: 'drop-shadow(0 0 10px rgba(0, 242, 254, 0.5))' }}
        aria-label="Lên đầu trang"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="56" height="56" style={{ borderRadius: 16, overflow: 'hidden' }}>
          <defs>
            <linearGradient id="shapeGradBtn" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00F2FE" />
              <stop offset="100%" stopColor="#4FACFE" />
            </linearGradient>
            <linearGradient id="ringGradBtn" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B224EF" />
              <stop offset="100%" stopColor="#7579FF" />
            </linearGradient>
            <filter id="neonGlowBtn" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <g transform="translate(50, 50)">
            <circle cx="0" cy="0" r="35" fill="none" stroke="url(#ringGradBtn)" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.6">
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="8s" repeatCount="indefinite" />
            </circle>
            <circle cx="0" cy="0" r="42" fill="none" stroke="url(#shapeGradBtn)" strokeWidth="0.5" strokeDasharray="2 8" opacity="0.4">
              <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="15s" repeatCount="indefinite" />
            </circle>
            <circle cx="0" cy="0" r="45" fill="none" stroke="#FFFFFF" strokeWidth="0.2" strokeOpacity="0.1" />
          </g>
          <path fill="url(#shapeGradBtn)" fillOpacity="0.15" stroke="url(#shapeGradBtn)" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" filter="url(#neonGlowBtn)">
            <animate
              attributeName="d"
              dur="12s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0; 0.25; 0.5; 0.75; 1"
              keySplines="0.8 0 0.2 1; 0.8 0 0.2 1; 0.8 0 0.2 1; 0.8 0 0.2 1"
              values="
                M 50,15 L 55,20 L 55,40 L 65,50 L 60,60 L 55,70 L 52,80 L 50,85 L 48,80 L 45,70 L 40,60 L 35,50 L 45,40 L 45,20 L 48,17 L 50,15 Z; 
                M 44,20 L 56,20 L 56,26 L 52,32 L 52,46 L 80,46 L 80,56 L 52,56 L 52,76 L 48,76 L 48,56 L 20,56 L 20,46 L 48,46 L 48,32 L 44,26 Z;
                M 20,20 L 80,20 L 80,32 L 36,32 L 36,44 L 72,44 L 72,52 L 36,52 L 36,64 L 72,64 L 72,72 L 36,72 L 36,80 L 20,80 L 20,50 L 20,20 Z;
                M 20,20 L 36,20 L 36,28 L 50,42 L 58,42 L 58,50 L 72,64 L 80,64 L 80,80 L 64,80 L 64,64 L 58,58 L 42,58 L 42,42 L 36,36 L 20,36 Z;
                M 50,15 L 55,20 L 55,40 L 65,50 L 60,60 L 55,70 L 52,80 L 50,85 L 48,80 L 45,70 L 40,60 L 35,50 L 45,40 L 45,20 L 48,17 L 50,15 Z
              "
            />
          </path>
          <circle cx="50" cy="50" r="1.5" fill="#FFFFFF" opacity="0.8">
            <animate attributeName="opacity" values="0.2; 1; 0.2" dur="2s" repeatCount="indefinite" />
          </circle>
          {/* Arrow indicator */}
          <path d="M 50,25 L 42,38 L 50,35 L 58,38 Z" fill="#00F2FE" filter="url(#neonGlowBtn)" />
        </svg>
      </button>
    </main>
  )
}
