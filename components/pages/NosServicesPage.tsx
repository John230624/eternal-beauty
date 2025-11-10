import { motion } from "framer-motion";
import { Sparkles, Zap, Heart, Shield, Star, Clock } from "lucide-react";

export function NosServicesPage() {
  const services = [
    {
      icon: Sparkles,
      title: "Épilation laser",
      description:
        "Technologie laser de dernière génération adaptée à tous les types de peau",
      features: [
        "Résultats durables",
        "Indolore avec système de refroidissement",
        "6-8 séances en moyenne",
      ],
      color: "from-[#e1746a] to-[#ff9d78]",
    },
    {
      icon: Zap,
      title: "Détatouage",
      description: "Laser Q-Switched pour effacer vos tatouages sans cicatrice",
      features: [
        "Toutes couleurs d'encre",
        "Protocole personnalisé",
        "Suivi médical rigoureux",
      ],
      color: "from-[#ff9d78] to-[#e1746a]",
    },
    {
      icon: Heart,
      title: "Injections",
      description:
        "Acide hyaluronique et toxine botulique pour un résultat naturel",
      features: [
        "Produits certifiés CE",
        "Résultats immédiats",
        "Effets réversibles",
      ],
      color: "from-[#e1746a] to-[#d0665a]",
    },
    {
      icon: Sparkles,
      title: "Soins visage",
      description:
        "Traitements personnalisés pour révéler l'éclat de votre peau",
      features: ["Hydrafacial", "Peeling médical", "LED thérapie"],
      color: "from-[#ff9d78] to-[#e1746a]",
    },
    {
      icon: Shield,
      title: "Vitaminothérapie",
      description: "Perfusions IV de vitamines pour booster votre organisme",
      features: ["Cure détox", "Anti-âge", "Boost d'énergie"],
      color: "from-[#d0665a] to-[#e1746a]",
    },
    {
      icon: Star,
      title: "Massage",
      description: "Techniques thérapeutiques pour détente et régénération",
      features: [
        "Drainage lymphatique",
        "Massage anti-cellulite",
        "Relaxation profonde",
      ],
      color: "from-[#e1746a] to-[#ff9d78]",
    },
  ];

  const advantages = [
    {
      icon: Shield,
      title: "Sécurité garantie",
      description: "Équipements médicaux certifiés et protocoles validés",
    },
    {
      icon: Star,
      title: "Expertise reconnue",
      description: "Médecins diplômés et formés aux dernières techniques",
    },
    {
      icon: Heart,
      title: "Approche personnalisée",
      description: "Consultation approfondie et protocole sur-mesure",
    },
    {
      icon: Clock,
      title: "Suivi rigoureux",
      description: "Accompagnement continu avant, pendant et après les soins",
    },
  ];

  return (
    <div className="bg-[#fdfcfb] min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] bg-gradient-to-br from-[#e1746a]/5 via-white to-[#ff9d78]/5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="font-['Rethink_Sans',sans-serif] text-[48px] md:text-[64px] lg:text-[80px] leading-[1.1] text-[#0c0c0c] mb-6">
            Nos services
          </h1>
          <p className="font-['Outfit',sans-serif] text-[18px] md:text-[20px] text-[#0c0c0c]/70 leading-relaxed">
            Une gamme complète de soins esthétiques et médicaux pour sublimer
            votre beauté naturelle
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-20 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl border border-[#0c0c0c]/10 p-8 hover:border-[#e1746a]/30 transition-all hover:shadow-xl hover:shadow-[#e1746a]/10"
            >
              {/* Icon */}
              <div
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Title */}
              <h3 className="font-['Rethink_Sans',sans-serif] text-[28px] text-[#0c0c0c] mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c]/70 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2">
                    <div
                      className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} mt-2 flex-shrink-0`}
                    />
                    <span className="font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/60">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Hover decoration */}
              <div
                className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-b-2xl`}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-16 md:py-20 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] bg-gradient-to-b from-white to-[#fdfcfb]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="font-['Rethink_Sans',sans-serif] text-[40px] md:text-[48px] lg:text-[56px] text-[#0c0c0c] mb-6">
              Nos avantages
            </h2>
            <p className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 max-w-2xl mx-auto">
              Ce qui fait la différence Eternal Beauty
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#e1746a] to-[#ff9d78] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <advantage.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-['Rethink_Sans',sans-serif] text-[20px] text-[#0c0c0c] mb-3">
                  {advantage.title}
                </h3>
                <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70 leading-relaxed">
                  {advantage.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#e1746a] to-[#ff9d78] rounded-3xl p-12 md:p-16 relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-2xl" />

          <div className="relative z-10">
            <h2 className="font-['Rethink_Sans',sans-serif] text-[36px] md:text-[48px] text-white mb-6 leading-tight">
              Prêt à commencer votre transformation ?
            </h2>
            <p className="font-['Outfit',sans-serif] text-[17px] text-white/90 mb-8 leading-relaxed">
              Réservez votre consultation personnalisée avec le Dr. Bakhouche
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 bg-white text-[#e1746a] font-['Outfit',sans-serif] text-[16px] hover:bg-white/95 transition-colors shadow-xl"
            >
              Réserver maintenant
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
