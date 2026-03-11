import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp, FaTimes } from 'react-icons/fa'
import { site } from '../siteConfig'

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true)
      setTimeout(() => setShowTooltip(true), 1000)
      setTimeout(() => setShowTooltip(false), 5000)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end flex-col gap-2">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="bg-white rounded-xl shadow-xl px-4 py-3 max-w-[200px] relative"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-2 -right-2 w-5 h-5 bg-gray-400 hover:bg-gray-500 rounded-full flex items-center justify-center"
            >
              <FaTimes className="text-white text-[10px]" />
            </button>
            <p className="text-[#2C3E28] text-xs font-body font-medium leading-snug">
              ¡Agenda tu consulta ahora! 🌿
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        href={`${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-16 h-16 bg-[#25D366] hover:bg-[#20BA5C] rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30 transition-all duration-300 hover:scale-110"
        aria-label="Contactar por WhatsApp"
        onClick={() => setShowTooltip(false)}
      >
        <FaWhatsapp className="text-white text-3xl" />
      </motion.a>
    </div>
  )
}
