import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaClock, FaPhone, FaWhatsapp } from 'react-icons/fa'
import { site } from '../siteConfig'

export default function Location() {
  return (
    <section
      id="contacto"
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1920&q=80')` }}
      />
      <div className="absolute inset-0 bg-[#FBF8F3]/95" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="font-accent text-[#B86D52] text-2xl mb-2">¿Dónde encontrarme?</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#2C3E28] mb-4">
            Horarios y contacto
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Info cards */}
          <div className="space-y-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-[#FBF8F3] rounded-2xl p-6 shadow-md border border-[#D4A574]/20 flex gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-[#4A6741]/10 flex items-center justify-center flex-shrink-0">
                <FaMapMarkerAlt className="text-[#4A6741] text-xl" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-[#2C3E28] mb-1">Ubicación</h3>
                <p className="font-body text-[#6B5B4E] text-sm">{site.address}</p>
                <p className="font-body text-[#6B5B4E] text-xs mt-1 italic">
                  * Confirma la dirección exacta por WhatsApp al agendar tu cita
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-[#FBF8F3] rounded-2xl p-6 shadow-md border border-[#D4A574]/20 flex gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-[#4A6741]/10 flex items-center justify-center flex-shrink-0">
                <FaClock className="text-[#4A6741] text-xl" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-[#2C3E28] mb-2">Horario de atención</h3>
                {site.hours.map((h) => (
                  <div key={h.day} className="flex justify-between items-center gap-8 py-1.5 border-b border-[#D4A574]/10 last:border-0">
                    <span className="font-body text-[#2B2518] text-sm font-medium">{h.day}</span>
                    <span className="font-body text-[#4A6741] text-sm font-semibold">{h.time}</span>
                  </div>
                ))}
                <p className="font-body text-[#6B5B4E] text-xs mt-2 italic">
                  * Horario sujeto a cambios. Consulta disponibilidad por WhatsApp.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-[#FBF8F3] rounded-2xl p-6 shadow-md border border-[#D4A574]/20 flex gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-[#4A6741]/10 flex items-center justify-center flex-shrink-0">
                <FaPhone className="text-[#4A6741] text-xl" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-[#2C3E28] mb-1">Teléfono</h3>
                <a
                  href={`tel:${site.phone}`}
                  className="font-body text-[#4A6741] text-base font-semibold hover:underline"
                >
                  {site.phone}
                </a>
              </div>
            </motion.div>
          </div>

          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-[#2C3E28] rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-xl"
          >
            <div className="w-20 h-20 rounded-full bg-[#25D366]/20 flex items-center justify-center mb-6">
              <FaWhatsapp className="text-[#25D366] text-4xl" />
            </div>
            <h3 className="font-heading text-[#FBF8F3] text-2xl font-bold mb-3">
              Agenda tu cita fácilmente
            </h3>
            <p className="font-body text-[#FBF8F3]/70 text-sm mb-8 leading-relaxed">
              Escríbeme por WhatsApp y con gusto te ayudo a encontrar el horario que mejor
              se adapte a tu agenda.
            </p>
            <a
              href={`${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366] hover:bg-[#20BA5C] text-white px-8 py-4 rounded-full font-bold text-base shadow-lg transition-all duration-300 hover:-translate-y-0.5 w-full justify-center"
            >
              <FaWhatsapp className="text-xl" />
              Escribir por WhatsApp
            </a>
            <p className="text-[#FBF8F3]/40 text-xs font-body mt-4">
              Respuesta rápida · Sin compromiso
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
