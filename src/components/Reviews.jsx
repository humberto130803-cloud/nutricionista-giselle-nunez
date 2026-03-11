import { motion } from 'framer-motion'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import { site } from '../siteConfig'

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="py-24 bg-[#F5EEE3]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="font-accent text-[#B86D52] text-2xl mb-2">Lo que dicen mis pacientes</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#2C3E28] mb-4">
            Historias de bienestar
          </h2>
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="text-[#D4A574] text-xl" />
            ))}
          </div>
          <p className="text-[#6B5B4E] font-body text-sm">Calificación 5 estrellas en Google</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {site.reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#FBF8F3] rounded-2xl p-7 shadow-md border border-[#D4A574]/15 relative"
            >
              <FaQuoteLeft className="text-[#4A6741]/20 text-4xl absolute top-5 right-6" />
              <div className="flex gap-1 mb-4">
                {[...Array(r.rating)].map((_, j) => (
                  <FaStar key={j} className="text-[#D4A574] text-sm" />
                ))}
              </div>
              <p className="font-body text-[#6B5B4E] text-sm leading-relaxed mb-5 italic">
                "{r.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#4A6741]/10 flex items-center justify-center">
                  <span className="font-heading text-[#4A6741] font-bold text-sm">
                    {r.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-[#2C3E28] text-sm">{r.name}</p>
                  <p className="text-[#6B5B4E] text-xs font-body">Paciente verificada</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA to leave a review */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-[#6B5B4E] font-body text-sm">
            ¿Ya eres paciente?{' '}
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4A6741] font-semibold hover:underline"
            >
              Deja tu reseña en Google
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
