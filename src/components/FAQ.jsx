import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaMinus } from 'react-icons/fa'
import { site } from '../siteConfig'

function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="border border-[#D4A574]/20 rounded-2xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 bg-[#FBF8F3] hover:bg-[#F5EEE3] transition-colors text-left"
      >
        <span className="font-heading font-semibold text-[#2C3E28] text-base">{q}</span>
        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#4A6741]/10 flex items-center justify-center">
          {isOpen ? (
            <FaMinus className="text-[#4A6741] text-xs" />
          ) : (
            <FaPlus className="text-[#4A6741] text-xs" />
          )}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 py-4 bg-[#F5EEE3] border-t border-[#D4A574]/10">
              <p className="font-body text-[#6B5B4E] text-sm leading-relaxed">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section className="py-24 bg-[#FBF8F3]">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-accent text-[#B86D52] text-2xl mb-2">Preguntas frecuentes</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#2C3E28]">
            Resolvemos tus dudas
          </h2>
        </motion.div>

        <div className="space-y-3">
          {site.faq.map((item, i) => (
            <motion.div
              key={item.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <FAQItem
                q={item.q}
                a={item.a}
                isOpen={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
              />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center font-body text-[#6B5B4E] text-sm mt-8"
        >
          ¿Tienes otra pregunta?{' '}
          <a
            href={`${site.whatsapp}?text=${encodeURIComponent('Hola, tengo una consulta sobre la atención nutricional.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#4A6741] font-semibold hover:underline"
          >
            Escríbenos por WhatsApp
          </a>
        </motion.p>
      </div>
    </section>
  )
}
