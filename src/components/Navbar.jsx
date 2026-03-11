import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes } from 'react-icons/fa'
import { site } from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#2C3E28]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <img
            src={site.logo}
            alt="Lic. Giselle Núñez"
            className="w-10 h-10 rounded-full object-cover border-2 border-[#D4A574] group-hover:border-[#B86D52] transition-colors"
          />
          <div className="hidden sm:block">
            <p className="font-heading text-[#FBF8F3] text-sm font-semibold leading-tight">Lic. Giselle Núñez</p>
            <p className="text-[#D4A574] text-xs font-body">Nutricionista · Panamá</p>
          </div>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[#FBF8F3]/80 hover:text-[#D4A574] font-body text-sm font-medium transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#4A6741] hover:bg-[#B86D52] text-white px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 shadow-md"
          >
            Agendar cita
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#FBF8F3] text-xl p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#2C3E28]/98 backdrop-blur-md border-t border-[#4A6741]/30"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-[#FBF8F3]/80 hover:text-[#D4A574] font-body text-base font-medium py-2 border-b border-[#4A6741]/20 last:border-0 transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={`${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#4A6741] text-white text-center py-3 rounded-full font-semibold mt-2"
                onClick={() => setOpen(false)}
              >
                Agendar cita
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
