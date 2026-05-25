import { useState, useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion'
import { FiMapPin, FiBriefcase, FiExternalLink, FiGithub, FiArrowRight } from 'react-icons/fi'
import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaPhp, FaLinux, FaServer } from 'react-icons/fa'
import { SiTailwindcss, SiLaravel, SiVercel, SiMysql } from 'react-icons/si'
import useTyping from '../hooks/useTyping'
import { useLang } from '../context/LangContext'

// ========== DATA ==========
const ROLES = ['Frontend Developer', 'Server Enthusiast', 'IT Student', 'Web Builder']

const TOOLS = [
  { icon: <FaReact style={{ color: '#61dafb' }} />, name: 'React' },
  { icon: <FaJs style={{ color: '#f7df1e' }} />, name: 'JavaScript' },
  { icon: <SiTailwindcss style={{ color: '#38bdf8' }} />, name: 'Tailwind CSS' },
  { icon: <SiLaravel style={{ color: '#ff2d20' }} />, name: 'Laravel' },
  { icon: <FaPhp style={{ color: '#8892be' }} />, name: 'PHP' },
  { icon: <SiMysql style={{ color: '#f29111' }} />, name: 'MySQL' },
  { icon: <FaServer style={{ color: '#34d399' }} />, name: 'VPS' },
  { icon: <FaLinux style={{ color: '#fcc624' }} />, name: 'Linux' },
  { icon: <SiVercel />, name: 'Vercel' },
  { icon: <FaHtml5 style={{ color: '#e34f26' }} />, name: 'HTML' },
  { icon: <FaCss3Alt style={{ color: '#264de4' }} />, name: 'CSS' },
]

const PROJECTS = [
  {
    image: 'https://files.catbox.moe/muq9su.png',
    title: 'Covid 19',
    desc: 'Berita Tentang Covid 19 Mengambil Data real time',
    stack: ['React', 'API', 'Vercel'],
    repo: 'https://github.com/raplifadilah09/covid-dashboard.git',
  },
]

// ========== MARQUEE COMPONENT ==========
function Marquee({ items, speed = 28 }) {
  const x = useMotionValue(0)
  const ref = useRef(null)
  const [paused, setPaused] = useState(false)

  useAnimationFrame((_, delta) => {
    if (paused || !ref.current) return
    const half = ref.current.scrollWidth / 2
    let next = x.get() - (speed * delta) / 1000
    if (next < -half) next += half
    x.set(next)
  })

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-12 z-10 pointer-events-none" style={{ background: 'linear-gradient(90deg, var(--bg), transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-12 z-10 pointer-events-none" style={{ background: 'linear-gradient(-90deg, var(--bg), transparent)' }} />
      <motion.div ref={ref} style={{ x }} className="flex gap-2 w-max py-1">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="tech-pill flex-shrink-0">
            <span style={{ fontSize: '0.85rem' }}>{item.icon}</span> {item.name}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

// ========== PROJECT CARD ==========
function ProjectCard({ project }) {
  const [hover, setHover] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      onHoverStart={() => setHover(true)} onHoverEnd={() => setHover(false)}
      className="rounded-xl overflow-hidden"
      style={{ background: 'var(--bg-card)', border: `1px solid ${hover ? 'var(--border-hover)' : 'var(--border)'}` }}
    >
      <div className="relative h-32 overflow-hidden" style={{ background: 'var(--bg-elevated)' }}>
        <img src={project.image} className="w-full h-full object-cover transition-transform duration-500" style={{ transform: hover ? 'scale(1.04)' : 'scale(1)' }} />
        <motion.div animate={{ opacity: hover ? 1 : 0 }} className="absolute inset-0 flex items-center justify-center gap-2">
          <a href={project.demo} target="_blank" className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: 'var(--text-primary)', color: 'var(--bg)' }}><FiExternalLink size={11} /> Demo</a>
          <a href={project.repo} target="_blank" className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}><FiGithub size={11} /> GitHub</a>
        </motion.div>
      </div>
      <div className="p-4">
        <p className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{project.title}</p>
        <p className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>{project.desc}</p>
        <div className="flex flex-wrap gap-1.5">{project.stack.map(s => <span key={s} className="badge">{s}</span>)}</div>
      </div>
    </motion.div>
  )
}

// ========== MAIN HERO ==========
export default function Hero({ setActivePage }) {
  const typed = useTyping(ROLES, 70, 38, 2200)
  const { t } = useLang()

  return (
    <div className="px-6 md:px-8 pt-8 pb-12 space-y-10">
      {/* Profile */}
      <div>
        <div className="flex items-start gap-4 mb-4">
          <img src="/images/rafi.profile.jpeg" className="w-16 h-16 rounded-full object-cover" style={{ border: '1px solid var(--border)' }} />
          <div>
            <h1 className="font-display font-bold text-xl" style={{ color: 'var(--text-primary)' }}>Rafli Fadillah</h1>
            <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}></p>
            <div className="flex flex-wrap gap-x-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
              <span className="flex items-center gap-1"><FiMapPin size={10} /> Bogor, Indonesia</span>
              <span>·</span>
              <span className="flex items-center gap-1"><FiBriefcase size={10} /> {typed}<span className="typing-cursor" /></span>
              <span>·</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--text-secondary)' }} /> Open To Work</span>
            </div>
          </div>
        </div>
        <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
          IT student at SMK Wikrama focused on building clean, efficient, and modern web experiences. Passionate about frontend development and server infrastructure.
        </p>
      </div>

      {/* Tools */}
      <div>
        <p className="text-xs font-semibold uppercase mb-3" style={{ color: 'var(--text-muted)' }}>Tools That I Have Used</p>
        <Marquee items={TOOLS} speed={26} />
      </div>

      {/* Projects */}
      <div>
        <div className="flex justify-between mb-4">
          <p className="text-xs font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>Featured Projects</p>
          <button onClick={() => setActivePage('projects')} className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>See all <FiArrowRight size={10} /></button>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {PROJECTS.map((p, i) => <ProjectCard key={i} project={p} />)}
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <p className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Let's work together</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Open to internships, collaborations, and learning opportunities.</p>
          </div>
          <button onClick={() => setActivePage('contact')} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold" style={{ background: 'var(--text-primary)', color: 'var(--bg)' }}>Contact Me <FiArrowRight size={12} /></button>
        </div>
      </div>
    </div>
  )
}