import { motion } from "framer-motion";
import { Award, Heart, Users, Clock } from "lucide-react";
import { ImageWithFallback } from "@/public/figma/ImageWithFallback";

export function AProposPage() {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description:
        "Des protocoles médicaux validés et une expertise reconnue dans le domaine de la médecine esthétique.",
    },
    {
      icon: Heart,
      title: "Bienveillance",
      description:
        "Une approche humaine et personnalisée, à l'écoute de vos besoins et de vos attentes.",
    },
    {
      icon: Users,
      title: "Confiance",
      description:
        "Une transparence totale sur nos méthodes, nos résultats et nos tarifs.",
    },
    {
      icon: Clock,
      title: "Disponibilité",
      description:
        "Un suivi rigoureux et un accompagnement tout au long de votre parcours de soin.",
    },
  ];

  const stats = [
    { number: "10+", label: "Années d'expérience" },
    { number: "5000+", label: "Patients satisfaits" },
    { number: "15+", label: "Traitements proposés" },
    { number: "98%", label: "Taux de satisfaction" },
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
            À propos
          </h1>
          <p className="font-['Outfit',sans-serif] text-[18px] md:text-[20px] text-[#0c0c0c]/70 leading-relaxed">
            Une clinique d'excellence dédiée à votre beauté naturelle
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-20 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-['Rethink_Sans',sans-serif] text-[40px] md:text-[48px] lg:text-[56px] text-[#0c0c0c] mb-6 leading-tight">
              Notre histoire
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed space-y-4">
              <p>
                Fondée en 2014 par le Dr. Bakhouche, Eternal Beauty est née
                d'une vision simple : rendre la médecine esthétique accessible à
                tous, sans compromis sur la qualité et la sécurité.
              </p>
              <p>
                Notre clinique située au cœur de Paris combine expertise
                médicale pointue et technologies de dernière génération pour
                vous offrir des résultats naturels et durables.
              </p>
              <p>
                Aujourd'hui, nous sommes fiers d'avoir accompagné plus de 5000
                patients dans leur quête de confiance et de bien-être, avec un
                taux de satisfaction de 98%.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGluaWMlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjI3NjE2ODB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Notre clinique"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#e1746a] to-[#ff9d78] rounded-2xl opacity-20 -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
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
              Nos valeurs
            </h2>
            <p className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 max-w-2xl mx-auto">
              Les principes qui guident notre pratique quotidienne
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 bg-white rounded-2xl border border-[#0c0c0c]/10 hover:border-[#e1746a]/30 transition-colors group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#e1746a] to-[#ff9d78] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-['Rethink_Sans',sans-serif] text-[24px] text-[#0c0c0c] mb-3">
                  {value.title}
                </h3>
                <p className="font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c]/70 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-20 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-['Rethink_Sans',sans-serif] text-[48px] md:text-[56px] bg-gradient-to-r from-[#e1746a] to-[#ff9d78] bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-20 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] bg-gradient-to-br from-[#e1746a]/5 via-white to-[#ff9d78]/5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="font-['Rethink_Sans',sans-serif] text-[40px] md:text-[48px] lg:text-[56px] text-[#0c0c0c] mb-6">
            Notre équipe
          </h2>
          <p className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed mb-8">
            Une équipe pluridisciplinaire d'experts passionnés, réunis autour
            d'une même mission : sublimer votre beauté naturelle en toute
            sécurité.
          </p>
          <p className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
            Médecins esthétiques diplômés, infirmières spécialisées,
            esthéticiennes certifiées... Chaque membre de notre équipe suit
            régulièrement des formations pour maîtriser les dernières
            innovations du secteur.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
