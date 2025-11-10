import { motion } from "framer-motion";
import { Award, Shield, Zap, CheckCircle2 } from "lucide-react";

interface DoctorSectionProps {
  doctorImage: string;
}

export function DoctorSection({ doctorImage }: DoctorSectionProps) {
  const features = [
    {
      icon: Award,
      title: "Un accompagnement médicalisé",
      description:
        "Le Dr. Yannis Bakhouche, expert en médecine esthétique, assure un suivi personnalisé pour garantir un résultat optimal et sécurisé.",
      color: "from-[#e1746a] to-[#ff9d78]",
    },
    {
      icon: Zap,
      title: "Une technologie de dernière génération",
      description:
        "Nous utilisons un laser médical haute performance, conçu pour une épilation rapide, sans inconfort et adaptée à toutes les carnations.",
      color: "from-[#ff9d78] to-[#e1746a]",
    },
    {
      icon: Shield,
      title: "Un protocole optimisé",
      description:
        "Nos séances sont plus courtes, plus efficaces et espacées de manière à garantir une disparition progressive et homogène des poils.",
      color: "from-[#609579] to-[#e1746a]",
    },
  ];

  const certifications = [
    "Diplômé Faculté de Médecine Paris",
    "Certifié dermatologie esthétique",
    "Membre SNME",
    "Formation continue innovante",
  ];

  return (
    <section className="bg-linear-to-b from-[#f4e7dc] to-[#fdfcfb] w-full overflow-hidden relative py-24 md:py-32 lg:py-40">
      <div className="px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 md:mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e1746a]/10 backdrop-blur-sm border border-[#e1746a]/20 mb-6">
            <div className="w-2 h-2 bg-[#e1746a] rounded-full animate-pulse" />
            <span className="font-['Outfit',sans-serif] text-[#e1746a] text-sm">
              Notre expert
            </span>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center mb-24">
          {/* Doctor Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:max-w-[600px] flex flex-col gap-8"
          >
            <div className="space-y-6">
              <p className="font-['Outfit',sans-serif] text-[18px] text-[#0c0c0c]/60 uppercase tracking-wider">
                Un accompagnement médicalisé
              </p>

              <h2 className="font-['Rethink_Sans',sans-serif] leading-[1.05] text-[48px] md:text-[64px] lg:text-[80px] xl:text-[96px] text-[#0c0c0c]">
                Dr. Yannis
                <br />
                <span className="bg-linear-to-r from-[#e1746a] to-[#ff9d78] bg-clip-text text-transparent">
                  Bakhouche
                </span>
              </h2>

              <p className="font-['Outfit',sans-serif] text-[20px] md:text-[22px] text-[#0c0c0c]/80">
                Expert en médecine esthétique
              </p>

              <div className="h-px bg-linear-to-r from-[#e1746a] via-[#ff9d78] to-transparent my-8" />

              <p className="font-['Outfit',sans-serif] leading-[1.8] text-[16px] md:text-[17px] text-[#0c0c0c]/80">
                Diplômé de la Faculté de Médecine de Paris et certifié en
                dermatologie esthétique, le Dr. Bakhouche possède plus de 10 ans
                d'expérience. Membre du Syndicat National de Médecine
                Esthétique, il se forme régulièrement aux dernières innovations
                pour garantir des soins de qualité optimale.
              </p>

              {/* Certifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#e1746a] shrink-0" />
                    <span className="font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70">
                      {cert}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Doctor Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-[550px] xl:w-[646px] h-[500px] md:h-[700px] lg:h-[817px] relative shrink-0 group"
          >
            <div className="absolute inset-0 overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-linear-to-br from-[#e1746a]/20 to-transparent rounded-full blur-3xl" />
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-linear-to-tr from-[#ff9d78]/20 to-transparent rounded-full blur-3xl" />

              {/* Image */}
              <motion.img
                alt="Dr. Yannis Bakhouche"
                className="absolute h-full left-1/2 -translate-x-1/2 lg:left-[-30.8%] lg:translate-x-0 max-w-none top-0 w-auto lg:w-[189.47%] object-cover transition-transform duration-700 group-hover:scale-105"
                src={doctorImage}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.7 }}
              />

              {/* Gradient Overlay */}
              <div className="absolute bg-linear-to-t from-[rgba(0,0,0,0.1)] via-transparent to-[rgba(0,0,0,0.3)] inset-0" />

              {/* Border Glow */}
              <div className="absolute inset-0 border border-white/20 group-hover:border-[#e1746a]/40 transition-colors duration-500" />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-xl px-6 py-4 shadow-2xl border border-white/40"
            >
              <p className="font-['Outfit',sans-serif] text-sm text-[#0c0c0c]/60 mb-1">
                Expérience
              </p>
              <p className="font-['Rethink_Sans',sans-serif] text-[32px] bg-linear-to-r from-[#e1746a] to-[#ff9d78] bg-clip-text text-transparent">
                10+ ans
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Features Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
              {/* Animated Background */}
              <div
                className={`absolute inset-0 bg-linear-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-all duration-500`}
              />

              {/* Icon */}
              <div className="relative mb-6">
                <div
                  className={`w-16 h-16 rounded-2xl bg-linear-to-br ${feature.color} flex items-center justify-center transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Content */}
              <h3 className="font-['Rethink_Sans',sans-serif] text-[20px] md:text-[22px] text-[#0c0c0c] mb-3 leading-tight">
                {feature.title}
              </h3>
              <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70 leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative Line */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-[#e1746a] to-[#ff9d78] group-hover:w-full transition-all duration-500" />

              {/* Shine Effect */}
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
