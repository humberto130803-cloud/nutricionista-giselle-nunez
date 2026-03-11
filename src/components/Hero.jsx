import { motion } from 'framer-motion'
import { FaWhatsapp, FaArrowDown } from 'react-icons/fa'
import { site } from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=1920&q=80')`,
        }}
      />
      {/* Dark overlay with olive tones */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2C3E28]/85 via-[#2C3E28]/70 to-[#4A3728]/60" />
      {/* Leaf texture overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Text content */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-accent text-[#D4A574] text-3xl md:text-4xl mb-3"
          >
            {site.taglineScript}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-[#FBF8F3] leading-tight mb-4"
          >
            Tu bienestar<br />
            <span className="text-[#D4A574]">comienza</span><br />
            en el plato
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#FBF8F3]/80 font-body text-lg mb-8 max-w-md leading-relaxed"
          >
            Atención nutricional personalizada, empática y basada en ciencia.
            Transforma tu relación con la comida con la guía de una profesional certificada.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href={`${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366] hover:bg-[#20BA5C] text-white px-7 py-4 rounded-full font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              <FaWhatsapp className="text-xl" />
              Agendar consulta
            </a>
            <a
              href="#servicios"
              className="flex items-center gap-2 border-2 border-[#FBF8F3]/40 hover:border-[#D4A574] text-[#FBF8F3] hover:text-[#D4A574] px-7 py-4 rounded-full font-semibold text-base transition-all duration-300"
            >
              Ver servicios
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-6 mt-8"
          >
            {['Nutricionista licenciada', 'Atención personalizada', 'Panamá'].map((tag) => (
              <span key={tag} className="flex items-center gap-2 text-[#FBF8F3]/70 text-sm font-body">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A574] inline-block" />
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:flex justify-center"
        >
          <div className="relative">
            {/* Decorative ring */}
            <div className="absolute -inset-4 rounded-full border-2 border-[#D4A574]/30 animate-pulse" />
            <div className="absolute -inset-8 rounded-full border border-[#D4A574]/15" />
            <img
              src={site.logo}
              alt="Lic. Giselle Núñez — Nutricionista"
              className="w-72 h-80 object-cover rounded-3xl shadow-2xl border-4 border-[#D4A574]/40"
              style={{ objectPosition: 'top center' }}
            />
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-[#FBF8F3] rounded-2xl px-4 py-3 shadow-xl">
              <p className="font-heading text-[#2C3E28] font-bold text-sm">Lic. Giselle Núñez</p>
              <p className="text-[#4A6741] text-xs font-body">Nutricionista Certificada</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#FBF8F3]/50"
      >
        <span className="text-xs font-body tracking-widest uppercase">Descubrir</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <FaArrowDown className="text-sm" />
        </motion.div>
      </motion.div>
    </section>
  )
}
