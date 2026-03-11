import { motion } from 'framer-motion'
import { FaWhatsapp, FaLeaf } from 'react-icons/fa'
import { site } from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=1920&q=80')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#2C3E28]/95 via-[#2C3E28]/85 to-[#4A3728]/80" />

      {/* Decorative leaves */}
      <div className="absolute top-10 right-10 opacity-10">
        <FaLeaf className="text-[#D4A574] text-9xl rotate-45" />
      </div>
      <div className="absolute bottom-10 left-16 opacity-10">
        <FaLeaf className="text-[#D4A574] text-7xl -rotate-12" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-accent text-[#D4A574] text-3xl mb-3"
        >
          Da el primer paso
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-[#FBF8F3] mb-6 leading-tight"
        >
          Tu mejor versión<br />
          <span className="text-[#D4A574]">te está esperando</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-body text-[#FBF8F3]/75 text-lg mb-10 leading-relaxed"
        >
          Agenda tu primera consulta hoy y comienza el camino hacia una alimentación
          consciente, saludable y adaptada a ti.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          href={`${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20BA5C] text-white px-10 py-5 rounded-full font-bold text-lg shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-green-500/30"
        >
          <FaWhatsapp className="text-2xl" />
          Agendar mi consulta ahora
        </motion.a>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-[#FBF8F3]/40 text-xs font-body mt-5"
        >
          Sin compromiso · Respuesta rápida · Atención personalizada
        </motion.p>
      </div>
    </section>
  )
}
