import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Award, Shield, Sparkles } from "lucide-react";
import Image from "next/image";

interface PresentationSectionProps {
  onBookingClick: () => void;
}

export function PresentationSection({
  onBookingClick,
}: PresentationSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const features = [
    {
      icon: Award,
      title: "Excellence Médicale",
      description:
        "Équipe certifiée et technologies de pointe pour des résultats optimaux",
      color: "from-[#e1746a] to-[#ff9d78]",
    },
    {
      icon: Shield,
      title: "Sécurité Garantie",
      description:
        "Protocoles médicaux stricts et suivi personnalisé pour votre tranquillité",
      color: "from-[#ff9d78] to-[#609579]",
    },
    {
      icon: Sparkles,
      title: "Résultats Naturels",
      description:
        "Sublimez votre beauté sans artifice grâce à notre approche sur-mesure",
      color: "from-[#609579] to-[#e1746a]",
    },
  ];

  return (
    <section
      ref={ref}
      className="bg-linear-to-b from-[#fdfcfb] to-[#f4e7dc] w-full overflow-hidden relative py-24 md:py-32 lg:py-40"
    >
      <div className="px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 md:mb-28"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e1746a]/10 backdrop-blur-sm border border-[#e1746a]/20 mb-6">
            <div className="w-2 h-2 bg-[#e1746a] rounded-full animate-pulse" />
            <span className="font-['Outfit',sans-serif] text-[#e1746a] text-sm">
              À propos
            </span>
          </div>
          <h2 className="font-['Rethink_Sans',sans-serif] leading-[1.1] text-[40px] md:text-[56px] lg:text-[68px] xl:text-[80px] text-[#0c0c0c] max-w-4xl">
            L'excellence esthétique,
            <br />
            <span className="bg-linear-to-r from-[#e1746a] to-[#ff9d78] bg-clip-text text-transparent">
              accessible à tous
            </span>
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-20">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            <div className="space-y-6">
              <p className="font-['Outfit',sans-serif] leading-[1.8] text-[17px] md:text-[18px] text-[#0c0c0c]/80">
                Située au cœur de la ville,{" "}
                <span className="text-[#e1746a]">Eternal Beauty</span> combine
                médecine esthétique de pointe et approche humaine dans un cadre
                élégant et apaisant.
              </p>
              <p className="font-['Outfit',sans-serif] leading-[1.8] text-[17px] md:text-[18px] text-[#0c0c0c]/80">
                Chaque traitement est personnalisé selon votre morphologie et
                vos objectifs pour un résultat harmonieux et naturel.
              </p>
            </div>

            <motion.div
              style={{ y: y2 }}
              className="w-full h-[380px] md:h-[460px] lg:h-[520px] mt-4 relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-linear-to-br from-[#e1746a]/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Image
                alt="Traitement esthétique professionnel"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src="/images/presentation-clinique1.jpg"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
            </motion.div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <motion.div
              style={{ y: y1 }}
              className="w-full h-[500px] md:h-[620px] lg:h-[740px] relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-linear-to-tl from-[#e1746a]/30 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Image
                alt="Clinique esthétique de luxe"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="/images/presentation-clinique3.jpg"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute bottom-8 right-8 bg-white/95 backdrop-blur-xl px-6 py-4 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full bg-linear-to-br from-[#e1746a] to-[#ff9d78] border-2 border-white"
                      />
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-[#e1746a]"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="font-['Outfit',sans-serif] text-sm text-[#0c0c0c]">
                      <span className="font-medium">500+</span> clients
                      satisfaits
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-white/60 backdrop-blur-xl p-8 border border-white/40 overflow-hidden cursor-pointer"
            >
              {/* Gradient Background on Hover */}
              <div
                className={`absolute inset-0 bg-linear-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              />

              {/* Icon */}
              <div className="relative mb-6">
                <div
                  className={`w-14 h-14 rounded-2xl bg-linear-to-br ${feature.color} flex items-center justify-center transform group-hover:rotate-6 transition-transform duration-500`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
              </div>

              {/* Content */}
              <h3 className="font-['Rethink_Sans',sans-serif] text-[22px] md:text-[24px] text-[#0c0c0c] mb-3">
                {feature.title}
              </h3>
              <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70 leading-relaxed">
                {feature.description}
              </p>

              {/* Shine Effect */}
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="border-t border-[#0c0c0c]/10 pt-16 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="max-w-xl">
            <h3 className="font-['Rethink_Sans',sans-serif] text-[28px] md:text-[36px] text-[#0c0c0c] mb-4">
              Technologies de pointe
            </h3>
            <p className="font-['Outfit',sans-serif] leading-[1.75] text-[16px] text-[#0c0c0c]/70 mb-6">
              Équipements laser dernière génération, protocoles certifiés et
              innovation continue pour votre sécurité et satisfaction.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Candela", "Alma Lasers", "Certifié CE"].map((badge) => (
                <span
                  key={badge}
                  className="inline-block px-5 py-2.5 bg-white/80 backdrop-blur-sm border border-[#e1746a]/20 text-[#e1746a] font-['Outfit',sans-serif] text-[14px] hover:bg-[#e1746a] hover:text-white transition-all cursor-default"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <motion.button
            onClick={onBookingClick}
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.98 }}
            className="group relative px-10 py-5 bg-[#e1746a] text-white font-['Outfit',sans-serif] text-[16px] overflow-hidden whitespace-nowrap"
          >
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
            <span className="relative flex items-center gap-3">
              Réserver une consultation
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
