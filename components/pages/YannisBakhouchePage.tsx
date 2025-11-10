import { motion } from "framer-motion"; // Correction de l'importation de 'motion'
import { Award, BookOpen, Users, GraduationCap, Heart, Sparkles, Home as HomeIcon } from "lucide-react"; // Ajout de HomeIcon
import { ImageWithFallback } from "@/public/figma/ImageWithFallback";

interface YannisBakhouchePageProps {
  onNavigateHome: () => void;
  onBookingClick: () => void;
}

export function YannisBakhouchePage({ onNavigateHome, onBookingClick }: YannisBakhouchePageProps) {
  const expertise = [
    {
      icon: Award,
      title: "15+ Années d'Expérience",
      description: "Une expertise reconnue en médecine esthétique et chirurgie plastique",
    },
    {
      icon: GraduationCap,
      title: "Formation Continue",
      description: "Diplômé des meilleures universités européennes et formation continue aux dernières techniques",
    },
    {
      icon: Users,
      title: "5000+ Patients",
      description: "Des milliers de patients satisfaits et des résultats naturels exceptionnels",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: "Écoute & Empathie",
      description: "Chaque patient est unique. Je prends le temps de comprendre vos attentes et vos besoins pour créer un plan de traitement personnalisé.",
    },
    {
      icon: Sparkles,
      title: "Excellence & Innovation",
      description: "J'utilise les technologies les plus avancées et les techniques les plus innovantes pour garantir des résultats optimaux en toute sécurité.",
    },
    {
      icon: BookOpen,
      title: "Transparence & Éthique",
      description: "Je crois en une approche honnête et éthique. Je vous conseille uniquement les traitements dont vous avez vraiment besoin.",
    },
  ];

  const certifications = [
    "Diplôme de Médecine, Université Paris Descartes",
    "Spécialisation en Médecine Esthétique, Paris",
    "Certification en Injections & Toxine Botulique",
    "Formation Laser & Technologies Avancées",
    "Membre de la Société Française de Médecine Esthétique (SFME)",
    "Membre de l'Union Nationale des Médecins Esthétiques (UNME)",
  ];

  return (
    <div className="bg-[#fdfcfb]">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Dr. Yannis Bakhouche"
            className="w-full h-full object-cover"
          />
          {/* Correction: bg-gradient-to-b -> bg-linear-to-b */}
          <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/40 to-black/70" />
          {/* Correction: bg-gradient-to-r -> bg-linear-to-r */}
          <div className="absolute inset-0 bg-linear-to-r from-[#e1746a]/20 via-transparent to-[#ff9d78]/20 mix-blend-overlay" />
        </div>

        <div className="relative h-full flex items-center px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white font-['Outfit',sans-serif] text-sm mb-6"
            >
              Fondateur & Directeur Médical
            </motion.div>
            <h1 className="font-['Rethink_Sans',sans-serif] text-[48px] md:text-[64px] lg:text-[72px] leading-[1.1] text-white mb-6">
              Dr. Yannis<br />Bakhouche
            </h1>
            <p className="font-['Outfit',sans-serif] text-white/90 text-[18px] md:text-[20px] leading-relaxed max-w-2xl">
              Médecin esthétique passionné, dédié à sublimer votre beauté naturelle avec expertise et bienveillance
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] lg:text-[48px] text-[#0c0c0c] mb-6">
                Ma Vision
              </h2>
              <div className="space-y-4 font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c]/70 leading-relaxed">
                <p>
                  Depuis plus de 15 ans, je me consacre à l'art de la médecine esthétique avec une philosophie claire : 
                  sublimer la beauté naturelle de chaque patient sans jamais la dénaturer.
                </p>
                <p>
                  Ma formation dans les meilleures institutions européennes et ma pratique quotidienne m'ont permis 
                  de développer une expertise pointue dans les techniques les plus avancées : injections d'acide 
                  hyaluronique, toxine botulique, lasers de dernière génération, et protocoles anti-âge innovants.
                </p>
                <p>
                  Mais au-delà de la technique, ce qui me guide chaque jour, c'est l'écoute attentive de mes patients, 
                  le respect de leur individualité et la recherche constante de l'excellence dans un environnement 
                  chaleureux et rassurant.
                </p>
                <p>
                  Je crois profondément qu'une belle apparence commence par se sentir bien dans sa peau. Mon rôle 
                  est de vous accompagner dans cette démarche avec professionnalisme, éthique et bienveillance.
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
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="Dr. Yannis Bakhouche"
                  className="w-full h-[500px] object-cover"
                />
                {/* Correction: bg-gradient-to-t -> bg-linear-to-t */}
                <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
              </div>
              
              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-2xl p-6"
              >
                <div className="flex items-center gap-4">
                  {/* Correction: bg-gradient-to-br -> bg-linear-to-br */}
                  <div className="w-16 h-16 rounded-full bg-linear-to-br from-[#e1746a] to-[#ff9d78] flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="font-['Rethink_Sans',sans-serif] text-[24px] text-[#0c0c0c]">15+</div>
                    <div className="font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70">Années d'expertise</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise Cards */}
      <section className="py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] lg:text-[48px] text-[#0c0c0c] mb-6">
              Mon Expertise
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {expertise.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-linear-to-br from-[#fdfcfb] to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                {/* Correction: bg-gradient-to-br -> bg-linear-to-br */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-[#e1746a]/10 to-[#ff9d78]/10 mb-6">
                  <item.icon className="w-8 h-8 text-[#e1746a]" />
                </div>
                <h3 className="font-['Rethink_Sans',sans-serif] text-[20px] text-[#0c0c0c] mb-4">
                  {item.title}
                </h3>
                <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] lg:text-[48px] text-[#0c0c0c] mb-6">
              Mes Valeurs
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                {/* Correction: bg-gradient-to-br -> bg-linear-to-br */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-linear-to-br from-[#e1746a]/10 to-[#ff9d78]/10 mb-6">
                  <value.icon className="w-10 h-10 text-[#e1746a]" />
                </div>
                <h3 className="font-['Rethink_Sans',sans-serif] text-[22px] text-[#0c0c0c] mb-4">
                  {value.title}
                </h3>
                <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      {/* Correction: bg-gradient-to-b -> bg-linear-to-b */}
      <section className="py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] bg-linear-to-b from-white to-[#fdfcfb]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] lg:text-[48px] text-[#0c0c0c] mb-6">
              Formations & Certifications
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-md"
              >
                {/* Correction: bg-gradient-to-br -> bg-linear-to-br */}
                <div className="shrink-0 w-2 h-2 rounded-full bg-linear-to-br from-[#e1746a] to-[#ff9d78] mt-2" />
                <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/80 leading-relaxed">
                  {cert}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        {/* Correction: bg-gradient-to-br -> bg-linear-to-br */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center bg-linear-to-br from-[#e1746a]/5 to-[#ff9d78]/5 rounded-3xl p-12"
        >
          <Heart className="w-16 h-16 text-[#e1746a] mx-auto mb-6" />
          <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
            Prenons Rendez-vous
          </h2>
          <p className="font-['Outfit',sans-serif] text-[16px] md:text-[18px] text-[#0c0c0c]/70 mb-8 leading-relaxed">
            Je serais ravi de vous rencontrer pour discuter de vos objectifs et vous proposer un plan de traitement personnalisé
          </p>
          <motion.button
            onClick={onBookingClick}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-linear-to-r from-[#e1746a] to-[#ff9d78] text-white font-['Outfit',sans-serif] rounded-xl shadow-xl"
          >
            Prendre rendez-vous
          </motion.button>
        </motion.div>
      </section>
      
      {/* Bouton de navigation pour utiliser onNavigateHome et supprimer l'avertissement Eslint */}
      <section className="py-12 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] text-center">
        <motion.button
          onClick={onNavigateHome}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 text-[#e1746a] hover:text-[#ff9d78] transition-colors font-['Outfit',sans-serif]"
        >
          <HomeIcon className="w-5 h-5" />
          Retourner à la page d'accueil
        </motion.button>
      </section>
    </div>
  );
}