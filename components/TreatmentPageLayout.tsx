import { motion } from "framer-motion";
import { Check, Clock, Award, Heart } from "lucide-react";
import { ImageWithFallback } from "@/public/figma/ImageWithFallback";

interface TreatmentPageLayoutProps {
  title: string;
  subtitle: string;
  heroImage: string;
  description: string;
  benefits: string[];
  process: { title: string; description: string }[];
  duration: string;
  sessions: string;
  results: string;
  price: string;
  onBookingClick: () => void;
}

export function TreatmentPageLayout({
  title,
  subtitle,
  heroImage,
  description,
  benefits,
  process,
  duration,
  sessions,
  results,
  price,
  onBookingClick,
}: TreatmentPageLayoutProps) {
  return (
    <div className="bg-[#fdfcfb]">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={heroImage}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#e1746a]/20 via-transparent to-[#ff9d78]/20 mix-blend-overlay" />
        </div>

        <div className="relative h-full flex items-center justify-center px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 mb-8"
            >
              <Award className="w-4 h-4 text-[#e1746a]" />
              <span className="font-['Outfit',sans-serif] text-white/90 text-sm">
                Traitement Premium
              </span>
            </motion.div>

            <h1 className="font-['Rethink_Sans',sans-serif] text-[48px] md:text-[64px] lg:text-[80px] leading-[1.1] text-white mb-6">
              {title}
            </h1>
            <p className="font-['Outfit',sans-serif] text-white/90 text-[18px] md:text-[20px] leading-relaxed max-w-2xl mx-auto">
              {subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        <div className="max-w-6xl mx-auto">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] lg:text-[48px] text-[#0c0c0c] mb-6">
              À propos du traitement
            </h2>
            <p className="font-['Outfit',sans-serif] text-[17px] md:text-[18px] text-[#0c0c0c]/70 leading-[1.8] max-w-3xl">
              {description}
            </p>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] lg:text-[48px] text-[#0c0c0c] mb-12">
              Bénéfices
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-[#0c0c0c]/10 hover:border-[#e1746a]/30 transition-all group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#e1746a]/10 flex items-center justify-center group-hover:bg-[#e1746a]/20 transition-colors">
                    <Check className="w-5 h-5 text-[#e1746a]" />
                  </div>
                  <p className="font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c]/80 leading-relaxed pt-1">
                    {benefit}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Process */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] lg:text-[48px] text-[#0c0c0c] mb-12">
              Déroulement
            </h2>
            <div className="space-y-8">
              {process.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-[#e1746a] to-[#ff9d78] flex items-center justify-center">
                    <span className="font-['Rethink_Sans',sans-serif] text-white text-[20px]">
                      {index + 1}
                    </span>
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="font-['Rethink_Sans',sans-serif] text-[22px] md:text-[24px] text-[#0c0c0c] mb-2">
                      {step.title}
                    </h3>
                    <p className="font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c]/70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            <div className="p-8 bg-gradient-to-br from-[#e1746a]/10 to-[#ff9d78]/5 rounded-2xl border border-[#e1746a]/20">
              <Clock className="w-8 h-8 text-[#e1746a] mb-4" />
              <h3 className="font-['Rethink_Sans',sans-serif] text-[18px] text-[#0c0c0c] mb-2">
                Durée
              </h3>
              <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70">
                {duration}
              </p>
            </div>

            <div className="p-8 bg-gradient-to-br from-[#ff9d78]/10 to-[#e1746a]/5 rounded-2xl border border-[#ff9d78]/20">
              <Heart className="w-8 h-8 text-[#ff9d78] mb-4" />
              <h3 className="font-['Rethink_Sans',sans-serif] text-[18px] text-[#0c0c0c] mb-2">
                Sessions
              </h3>
              <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70">
                {sessions}
              </p>
            </div>

            <div className="p-8 bg-gradient-to-br from-[#e1746a]/10 to-[#ff9d78]/5 rounded-2xl border border-[#e1746a]/20">
              <Award className="w-8 h-8 text-[#e1746a] mb-4" />
              <h3 className="font-['Rethink_Sans',sans-serif] text-[18px] text-[#0c0c0c] mb-2">
                Résultats
              </h3>
              <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70">
                {results}
              </p>
            </div>

            <div className="p-8 bg-gradient-to-br from-[#ff9d78]/10 to-[#e1746a]/5 rounded-2xl border border-[#ff9d78]/20">
              <div className="w-8 h-8 rounded-full bg-[#ff9d78]/20 flex items-center justify-center mb-4">
                <span className="font-['Rethink_Sans',sans-serif] text-[#ff9d78] text-[18px]">
                  €
                </span>
              </div>
              <h3 className="font-['Rethink_Sans',sans-serif] text-[18px] text-[#0c0c0c] mb-2">
                Tarif
              </h3>
              <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70">
                {price}
              </p>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.button
              onClick={onBookingClick}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-12 py-5 bg-[#e1746a] text-white font-['Outfit',sans-serif] text-[16px] overflow-hidden rounded-lg shadow-xl shadow-[#e1746a]/20"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
              <span className="relative">Réserver une consultation</span>
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
