import { motion } from 'framer-motion'
import { site } from '../siteConfig'

export default function TrustBar() {
  return (
    <section className="bg-[#2C3E28] py-10">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {site.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <span className="font-heading text-3xl md:text-4xl font-bold text-[#D4A574] mb-1">
                {stat.value}
              </span>
              <span className="text-[#FBF8F3]/70 font-body text-sm">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
