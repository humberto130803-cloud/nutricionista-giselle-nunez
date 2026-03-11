import { motion } from 'framer-motion'
import { FaLeaf, FaAppleAlt, FaWeight, FaRunning, FaHeartbeat, FaGraduationCap } from 'react-icons/fa'
import { site } from '../siteConfig'

const iconMap = {
  FaLeaf,
  FaAppleAlt,
  FaWeight,
  FaRunning,
  FaHeartbeat,
  FaGraduationCap,
}

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1920&q=80')` }}
      />
      <div className="absolute inset-0 bg-[#2C3E28]/90" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="font-accent text-[#D4A574] text-2xl mb-2">Lo que ofrezco</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#FBF8F3] mb-4">
            Servicios nutricionales
          </h2>
          <p className="text-[#FBF8F3]/70 font-body text-base max-w-xl mx-auto">
            Cada servicio está diseñado para acompañarte en tu camino hacia una vida más sana,
            equilibrada y llena de energía.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {site.services.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-[#FBF8F3]/95 hover:bg-[#FBF8F3] rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-[#D4A574]/10"
              >
                <div className="w-12 h-12 rounded-xl bg-[#4A6741]/10 group-hover:bg-[#4A6741]/15 flex items-center justify-center mb-4 transition-colors">
                  {Icon && <Icon className="text-[#4A6741] text-xl" />}
                </div>
                <h3 className="font-heading text-[#2C3E28] font-bold text-lg mb-2">{s.title}</h3>
                <p className="font-body text-[#6B5B4E] text-sm leading-relaxed">{s.description}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href={`${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#D4A574] hover:bg-[#B86D52] text-[#2C3E28] hover:text-white px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 shadow-lg"
          >
            Consultar disponibilidad
          </a>
        </motion.div>
      </div>
    </section>
  )
}
