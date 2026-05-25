import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar        from './components/Sidebar'
import CustomCursor   from './components/CustomCursor'
import ParticleField  from './components/ParticleField'
import ShootingStars  from './components/ShootingStars'
import ScrollProgress from './components/ScrollProgress'
import BackToTop      from './components/BackToTop'
import LoadingScreen  from './components/LoadingScreen'
import Hero           from './sections/Hero'
import About          from './sections/About'
import Skills         from './sections/Skills'
import Education      from './sections/Education'
import Projects       from './sections/Projects'
import Contact        from './sections/Contact'
import Footer         from './sections/Footer'

// Animasi yang lebih smooth
const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.2, ease: 'easeInOut' } },
}

const pages = (setActivePage) => ({
  home:      <Hero setActivePage={setActivePage} />,
  about:     <About />,
  skills:    <Skills />,
  education: <Education />,
  projects:  <Projects />,
  contact:   <><Contact /><Footer /></>,
})

export default function App() {
  const [activePage, setActivePage] = useState('home')
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200)

  // Responsive: auto collapse sidebar di ukuran tertentu
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth)
      if (window.innerWidth < 1024) {
        setIsSidebarCollapsed(true)
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Sidebar width yang fleksibel
  const sidebarWidth = isSidebarCollapsed ? '72px' : '240px'
  const isDesktop = windowWidth >= 1024

  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <CustomCursor />
      <ShootingStars />
      <ParticleField />

      {/* Dot grid - lebih fleksibel dengan ukuran yang responsive */}
      <div className="fixed inset-0 pointer-events-none z-0" style={{
        backgroundImage: 'radial-gradient(circle, var(--border) 1px, transparent 1px)',
        backgroundSize: 'clamp(20px, 4vw, 40px) clamp(20px, 4vw, 40px)',
      }} />

      {/* Ambient blobs — lebih banyak dan responsive */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-96 -left-40 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 65%)' }} />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.04) 0%, transparent 65%)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.03) 0%, transparent 70%)' }} />
      </div>

      {/* ── Layout yang lebih fleksibel dengan container queries ── */}
      <div className="relative z-10 min-h-screen flex justify-center px-4 sm:px-6 lg:px-8">
        
        {/* Max-width wrapper — responsive breakpoints */}
        <div className="w-full max-w-[1200px] flex relative gap-4 lg:gap-6">
          
          {/* Sidebar — dengan transition collapse */}
          <div 
            className="hidden lg:block transition-all duration-300 ease-in-out"
            style={{ width: sidebarWidth, flexShrink: 0 }}
          >
            <div className="sticky top-4 h-[calc(100vh-2rem)]">
              <Sidebar 
                activePage={activePage} 
                setActivePage={setActivePage}
                isCollapsed={isSidebarCollapsed}
                onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              />
            </div>
          </div>

          {/* Main content — responsive padding */}
          <div className="flex-1 min-w-0 flex flex-col pb-16 lg:pb-8">
            
            {/* Mobile: top padding yang fleksibel */}
            <div className="lg:hidden h-16 sm:h-20" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1"
              >
                {pages(setActivePage)[activePage]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile sidebar — lebih smooth dengan transition */}
      <div className="lg:hidden">
        <Sidebar 
          activePage={activePage} 
          setActivePage={setActivePage}
          isMobile={true}
        />
      </div>

      <BackToTop />
    </>
  )
}