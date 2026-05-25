import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiHome, FiUser, FiZap, FiBook, FiFolder, FiMail,
  FiSearch, FiMenu, FiX, FiTerminal, FiChevronLeft, FiChevronRight,
} from 'react-icons/fi'
import ThemeToggle from './ThemeToggle'
import { useLang } from '../context/LangContext'

const navItems = [
  { icon: FiHome,   label: 'Home',      id: 'home'      },
  { icon: FiUser,   label: 'About',     id: 'about'     },
  { icon: FiZap,    label: 'Skills',    id: 'skills'    },
  { icon: FiBook,   label: 'Education', id: 'education' },
  { icon: FiFolder, label: 'Projects',  id: 'projects'  },
  { icon: FiMail,   label: 'Contact',   id: 'contact'   },
]

/* ── Smooth ripple on click ── */
function NavItem({ icon: Icon, label, id, active, onClick, isCollapsed }) {
  const btnRef = useRef(null)
  const [ripples, setRipples] = useState([])
  const [hovered, setHovered] = useState(false)

  const handleClick = useCallback((e) => {
    const btn  = btnRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const x    = e.clientX - rect.left
    const y    = e.clientY - rect.top
    const id_r = Date.now()

    setRipples(r => [...r, { id: id_r, x, y }])
    setTimeout(() => setRipples(r => r.filter(rp => rp.id !== id_r)), 600)
    onClick(id)
  }, [id, onClick])

  // Tooltip untuk collapsed mode
  const [showTooltip, setShowTooltip] = useState(false)
  let tooltipTimeout

  const handleMouseEnter = () => {
    setHovered(true)
    if (isCollapsed) {
      tooltipTimeout = setTimeout(() => setShowTooltip(true), 300)
    }
  }

  const handleMouseLeave = () => {
    setHovered(false)
    clearTimeout(tooltipTimeout)
    setShowTooltip(false)
  }

  return (
    <div className="relative">
      <motion.button
        ref={btnRef}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative flex items-center gap-2.5 w-full px-3 py-2 rounded-full text-[13px] font-medium text-left mb-0.5 overflow-hidden select-none"
        style={{
          color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
          background: 'transparent',
          border: 'none',
          outline: 'none',
          transition: 'color 0.2s',
          justifyContent: isCollapsed ? 'center' : 'flex-start',
        }}
      >
        {/* Active background — pill, not full box */}
        {active && (
          <motion.div
            layoutId="nav-active-bg"
            className="absolute inset-0 rounded-full"
            style={{ background: 'var(--bg-elevated)' }}
            transition={{ type: 'spring', stiffness: 500, damping: 40 }}
          />
        )}

        {/* Hover background */}
        <motion.div
          className="absolute inset-0 rounded-full pointer-events-none"
          animate={{ opacity: !active && hovered ? 1 : 0 }}
          transition={{ duration: 0.18, delay: hovered ? 0.04 : 0 }}
          style={{ background: 'var(--bg-elevated)' }}
        />

        {/* Ripple */}
        {ripples.map(rp => (
          <motion.span
            key={rp.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: rp.x - 40, top: rp.y - 40,
              width: 80, height: 80,
              background: 'var(--text-primary)',
            }}
            initial={{ scale: 0, opacity: 0.1 }}
            animate={{ scale: 4, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}

        <Icon size={14} className="relative z-10 flex-shrink-0" />
        
        {!isCollapsed && (
          <motion.span 
            className="relative z-10 flex-1"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2 }}
          >
            {label}
          </motion.span>
        )}
      </motion.button>

      {/* Tooltip untuk collapsed mode */}
      {isCollapsed && showTooltip && (
        <motion.div
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -5 }}
          className="fixed z-[100] px-2 py-1 rounded-md text-xs whitespace-nowrap pointer-events-none"
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            color: 'var(--text-primary)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            left: 'calc(72px + 8px)',
            top: btnRef.current?.getBoundingClientRect().top + 8,
          }}
        >
          {label}
        </motion.div>
      )}
    </div>
  )
}

export default function Sidebar({ 
  activePage, 
  setActivePage, 
  isCollapsed = false, 
  onToggleCollapse,
  isMobile = false 
}) {
  const [search, setSearch] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  const go = useCallback((id) => { 
    setActivePage(id)
    if (!isMobile) setMobileOpen(false)
  }, [setActivePage, isMobile])

  const { lang, toggle: toggleLang, t } = useLang()

  const allNavItems = [
    { icon: FiHome,   label: t.nav.home,      id: 'home'      },
    { icon: FiUser,   label: t.nav.about,     id: 'about'     },
    { icon: FiZap,    label: t.nav.skills,    id: 'skills'    },
    { icon: FiBook,   label: t.nav.education, id: 'education' },
    { icon: FiFolder, label: t.nav.projects,  id: 'projects'  },
    { icon: FiMail,   label: t.nav.contact,   id: 'contact'   },
  ]
  
  const filtered = search
    ? allNavItems.filter(n => n.label.toLowerCase().includes(search.toLowerCase()))
    : allNavItems

  const Content = () => (
    <div className="flex flex-col h-full" style={{ overflow: 'hidden auto' }}>

      {/* ── Profile ── dengan animasi collapse */}
      <motion.div 
        className="px-4 pt-6 pb-5" 
        style={{ borderBottom: '1px solid var(--border)' }}
        animate={{ padding: isCollapsed ? '16px 8px' : '24px 16px 20px 16px' }}
        transition={{ duration: 0.2 }}
      >
        <div className={`flex flex-col items-center gap-3 ${isCollapsed ? 'text-center' : 'text-center'}`}>
          {/* Avatar - ukuran responsif */}
          <motion.div 
            className="relative"
            animate={{ scale: isCollapsed ? 0.8 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="absolute -inset-0.5 rounded-full opacity-30"
              style={{ background: 'var(--border-hover)' }} />
            <img src="/images/rafi.profile.jpeg" alt="Rafli"
              className="relative w-14 h-14 rounded-full object-cover object-center"
              style={{ border: '1px solid var(--border)' }} />
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2"
              style={{ background: 'var(--text-secondary)', borderColor: 'var(--bg-surface)' }} />
          </motion.div>

          {/* Teks profile - hidden saat collapsed */}
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center justify-center gap-1.5 mb-0.5">
                  <p className="text-sm font-semibold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}>Rafli Fadillah</p>
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <circle cx="6.5" cy="6.5" r="6.5" fill="var(--border-strong)" />
                    <path d="M4 6.5l1.8 1.8 3.5-3.5" stroke="var(--bg)" strokeWidth="1.4"
                      strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>@rafli-fm</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ── Search ── hidden saat collapsed */}
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div 
            className="px-3 py-3" 
            style={{ borderBottom: '1px solid var(--border)' }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="relative">
              <FiSearch size={11} className="absolute left-2.5 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--text-muted)' }} />
              <input
                value={search} onChange={e => setSearch(e.target.value)}
                placeholder={t.search}
                className="w-full pl-7 pr-8 py-1.5 rounded-xl text-xs outline-none transition-all"
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-primary)',
                  fontFamily: 'inherit',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--border-hover)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] px-1 py-0.5 rounded-md"
                style={{ background: 'var(--bg)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
                ⌘K
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Nav ── */}
      <nav className="flex-1 px-2 py-2">
        {filtered.map(item => (
          <NavItem 
            key={item.id} 
            {...item} 
            active={activePage === item.id} 
            onClick={go}
            isCollapsed={isCollapsed}
          />
        ))}
      </nav>

      {/* ── Theme + Lang ── dengan variasi collapsed */}
      <motion.div 
        className="px-4 py-4" 
        style={{ borderTop: '1px solid var(--border)' }}
        animate={{ padding: isCollapsed ? '16px 8px' : '16px 16px' }}
        transition={{ duration: 0.2 }}
      >
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} mb-3`}>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <p className="text-[10px] font-semibold tracking-[0.15em] uppercase mb-0.5"
                  style={{ color: 'var(--text-muted)' }}>{t.theme}</p>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t.darkMode}</p>
              </motion.div>
            )}
          </AnimatePresence>
          <ThemeToggle isCompact={isCollapsed} />
        </div>
        
        {/* Language toggle - compact saat collapsed */}
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[10px] font-semibold tracking-[0.15em] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Language
              </motion.p>
            )}
          </AnimatePresence>
          <motion.button
            onClick={toggleLang}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-all"
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.color = 'var(--text-primary)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)' }}
          >
            <motion.span
              key={lang}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {isCollapsed ? (lang === 'en' ? '🇺🇸' : '🇮🇩') : (lang === 'en' ? '🇺🇸 EN' : '🇮🇩 ID')}
            </motion.span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  )

  // Desktop version dengan toggle button
  if (!isMobile) {
    return (
      <div className="relative h-full">
        {/* Toggle collapse button */}
        {onToggleCollapse && (
          <motion.button
            onClick={onToggleCollapse}
            className="absolute -right-3 top-6 z-20 w-6 h-6 rounded-full flex items-center justify-center shadow-md transition-all hover:scale-110"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            {isCollapsed ? <FiChevronRight size={12} /> : <FiChevronLeft size={12} />}
          </motion.button>
        )}
        
        <aside 
          className="hidden lg:flex flex-col h-full transition-all duration-300 ease-in-out"
          style={{ 
            background: 'var(--bg-surface)',
            borderRadius: isCollapsed ? '16px' : '0px',
            overflow: 'hidden',
          }}
        >
          <Content />
        </aside>
      </div>
    )
  }

  // Mobile version
  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 h-12 flex items-center justify-between px-4"
        style={{ background: 'var(--glass-bg)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border)' }}>
        <span className="font-display text-sm font-bold tracking-wider" style={{ color: 'var(--text-primary)' }}>
          Rafli<span style={{ color: 'var(--text-muted)' }}>.</span>
        </span>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button onClick={() => setMobileOpen(v => !v)}
            className="w-7 h-7 flex items-center justify-center rounded-xl transition-colors"
            style={{ color: 'var(--text-secondary)', background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
            {mobileOpen ? <FiX size={13} /> : <FiMenu size={13} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 z-40"
              style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
              onClick={() => setMobileOpen(false)} />
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 36 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 z-50 flex flex-col"
              style={{ width: '260px', background: 'var(--bg-surface)', borderRight: '1px solid var(--border)' }}>
              <div className="pt-12">
                <Content />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}