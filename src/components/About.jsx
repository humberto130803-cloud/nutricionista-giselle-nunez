import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import { site } from '../siteConfig'

const highlights = [
  'Nutricionista con licencia oficial en Panamá',
  'Enfoque personalizado y basado en evidencia científica',
  'Planes adaptados a tu estilo de vida y preferencias',
  'Acompañamiento continuo durante todo el proceso',
]

export default function About() {
  return (
    <section
      id="sobre-mi"
      className="py-24 bg-[#FBF8F3] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80"
              alt="Alimentación saludable"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C3E28]/40 to-transparent" />
          </div>
          {/* Photo of Giselle overlapping */}
          <div className="absolute -bottom-6 -right-6 md:-right-8 bg-[#FBF8F3] p-2 rounded-2xl shadow-xl border border-[#D4A574]/20">
            <img
              src={site.logo}
              alt="Lic. Giselle Núñez"
              className="w-28 h-32 rounded-xl object-cover"
              style={{ objectPosition: 'top center' }}
            />
          </div>
          {/* Decorative leaf element */}
          <div className="absolute -top-6 -left-6 w-20 h-20 rounded-full bg-[#4A6741]/10 border-2 border-[#4A6741]/20" />
        </motion.div>

        {/* Text side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="font-accent text-[#B86D52] text-2xl mb-2">Sobre mí</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#2C3E28] mb-6 leading-tight">
            Tu aliada en el camino hacia una vida más saludable
          </h2>
          <p className="font-body text-[#6B5B4E] text-base leading-relaxed mb-6">
            Soy la <strong className="text-[#2C3E28]">Lic. Giselle Núñez</strong>, nutricionista licenciada en Panamá.
            Mi pasión es ayudar a las personas a transformar su relación con la comida de manera
            sostenible, sin dietas extremas ni sacrificios innecesarios.
          </p>
          <p className="font-body text-[#6B5B4E] text-base leading-relaxed mb-8">
            Creo que cada persona es única, y por eso diseño planes de alimentación completamente
            personalizados que se adaptan a tu ritmo de vida, tus gustos y tus metas de salud.
          </p>

          <ul className="space-y-3 mb-8">
            {highlights.map((h, i) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-start gap-3"
              >
                <FaCheckCircle className="text-[#4A6741] mt-0.5 flex-shrink-0" />
                <span className="font-body text-[#2B2518] text-sm">{h}</span>
              </motion.li>
            ))}
          </ul>

          <a
            href={`${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#4A6741] hover:bg-[#2C3E28] text-[#FBF8F3] px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Agendar mi consulta
          </a>
        </motion.div>
      </div>
    </section>
  )
}
