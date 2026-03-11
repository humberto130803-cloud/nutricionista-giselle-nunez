import { FaWhatsapp, FaPhone, FaMapMarkerAlt, FaLeaf } from 'react-icons/fa'
import { site } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-[#2C3E28] text-[#FBF8F3]/70">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={site.logo}
                alt="Lic. Giselle Núñez"
                className="w-12 h-12 rounded-full object-cover border-2 border-[#D4A574]/40"
                style={{ objectPosition: 'top center' }}
              />
              <div>
                <p className="font-heading text-[#FBF8F3] font-bold">Lic. Giselle Núñez</p>
                <p className="text-[#D4A574] text-xs font-body">Nutricionista · Panamá</p>
              </div>
            </div>
            <p className="font-body text-sm leading-relaxed">
              Nutrición personalizada, empática y orientada a tu bienestar integral.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-heading text-[#FBF8F3] font-semibold mb-4 flex items-center gap-2">
              <FaLeaf className="text-[#4A6741]" /> Navegación
            </h3>
            <ul className="space-y-2">
              {[
                ['Inicio', '#inicio'],
                ['Servicios', '#servicios'],
                ['Sobre mí', '#sobre-mi'],
                ['Reseñas', '#resenas'],
                ['Contacto', '#contacto'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="font-body text-sm hover:text-[#D4A574] transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-[#FBF8F3] font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-body text-sm hover:text-[#25D366] transition-colors group"
                >
                  <FaWhatsapp className="text-[#25D366] flex-shrink-0" />
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3 font-body text-sm">
                <FaPhone className="text-[#D4A574] flex-shrink-0" />
                {site.phone}
              </li>
              <li className="flex items-start gap-3 font-body text-sm">
                <FaMapMarkerAlt className="text-[#B86D52] flex-shrink-0 mt-0.5" />
                {site.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#FBF8F3]/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs font-body">
          <p>© {new Date().getFullYear()} Lic. Giselle Núñez — Todos los derechos reservados</p>
          <p>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4A574] hover:text-[#FBF8F3] transition-colors font-medium"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
