import { motion } from "framer-motion";
import {
  Camera,
  Heart,
  Star,
  TrendingUp,
} from "lucide-react"; // Ajout de HomeIcon pour un usage optionnel, mais la prop onNavigateHome est déjà utilisée.
import { ImageWithFallback } from "@/public/figma/ImageWithFallback";

interface StoriesPageProps {
  onNavigateHome: () => void;
}

export function StoriesPage({ onNavigateHome }: StoriesPageProps) {
  const stories = [
    {
      title: "Transformation Complète",
      subtitle: "Marie, 35 ans",
      description:
        "Après plusieurs séances d'injections et de soins du visage, Marie a retrouvé confiance en elle. Son teint est éclatant et ses traits sublimés naturellement.",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      treatment: "Injections + Soins visage",
    },
    {
      title: "Liberté Retrouvée",
      subtitle: "Sophie, 28 ans",
      description:
        "Grâce à l'épilation laser, Sophie n'a plus à se soucier de l'épilation quotidienne. Un gain de temps et de confort au quotidien.",
      image:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      treatment: "Épilation laser complète",
    },
    {
      title: "Nouveau Départ",
      subtitle: "Lucas, 42 ans",
      description:
        "Le détatouage laser a permis à Lucas de tourner une page et d'effacer un tatouage dont il ne voulait plus. Résultats impressionnants après 6 séances.",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      treatment: "Détatouage laser",
    },
    {
      title: "Éclat Naturel",
      subtitle: "Émilie, 31 ans",
      description:
        "La vitaminothérapie a transformé la peau d'Émilie. Son teint est lumineux et son énergie décuplée.",
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      treatment: "Vitaminothérapie",
    },
    {
      title: "Bien-être Global",
      subtitle: "Nathalie, 45 ans",
      description:
        "Les massages réguliers ont considérablement amélioré la qualité de vie de Nathalie. Moins de stress, plus de sérénité.",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      treatment: "Massages thérapeutiques",
    },
    {
      title: "Rajeunissement Subtil",
      subtitle: "Catherine, 50 ans",
      description:
        "Un protocole complet de soins a permis à Catherine de retrouver un visage reposé et des traits harmonieux, sans artifice.",
      image:
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      treatment: "Soins anti-âge",
    },
  ];

  const stats = [
    { icon: Heart, value: "500+", label: "Clients satisfaits" },
    { icon: Star, value: "4.9/5", label: "Note moyenne" },
    { icon: TrendingUp, value: "95%", label: "Taux de satisfaction" },
  ];

  return (
    <div className="bg-[#fdfcfb]">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[350px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Success Stories"
            className="w-full h-full object-cover"
          />
          {/* Correction: bg-gradient-to-b -> bg-linear-to-b */}
          <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/30 to-black/60" />
          {/* Correction: bg-gradient-to-r -> bg-linear-to-r */}
          <div className="absolute inset-0 bg-linear-to-r from-[#e1746a]/20 via-transparent to-[#ff9d78]/20 mix-blend-overlay" />
        </div>

        <div className="relative h-full flex items-center justify-center px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm mb-6"
            >
              <Camera className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="font-['Rethink_Sans',sans-serif] text-[48px] md:text-[64px] lg:text-[80px] leading-[1.1] text-white mb-6">
              Success Stories
            </h1>
            <p className="font-['Outfit',sans-serif] text-white/90 text-[18px] md:text-[20px] leading-relaxed max-w-2xl mx-auto">
              Découvrez les transformations et témoignages de nos clients
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                {/* Correction: bg-gradient-to-br -> bg-linear-to-br */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-[#e1746a]/10 to-[#ff9d78]/10 mb-4">
                  <stat.icon className="w-8 h-8 text-[#e1746a]" />
                </div>
                <div className="font-['Rethink_Sans',sans-serif] text-[36px] text-[#0c0c0c] mb-2">
                  {stat.value}
                </div>
                <div className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories Grid */}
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
              Leurs Histoires
            </h2>
            <p className="font-['Outfit',sans-serif] text-[16px] md:text-[18px] text-[#0c0c0c]/70 max-w-2xl mx-auto leading-relaxed">
              Chaque transformation est unique et reflète notre engagement
              envers l'excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Correction: bg-gradient-to-t -> bg-linear-to-t */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-['Outfit',sans-serif] text-[#0c0c0c] mb-2">
                      {story.treatment}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-['Rethink_Sans',sans-serif] text-[22px] text-[#0c0c0c] mb-2">
                    {story.title}
                  </h3>
                  <p className="font-['Outfit',sans-serif] text-[14px] text-[#e1746a] mb-3">
                    {story.subtitle}
                  </p>
                  <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70 leading-relaxed">
                    {story.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] bg-linear-to-b from-white to-[#fdfcfb]">
        {/* Correction: bg-gradient-to-b -> bg-linear-to-b */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
            Écrivez Votre Histoire
          </h2>
          <p className="font-['Outfit',sans-serif] text-[16px] md:text-[18px] text-[#0c0c0c]/70 mb-8 leading-relaxed">
            Rejoignez nos clients satisfaits et commencez votre propre
            transformation
          </p>
          <motion.button
            onClick={onNavigateHome}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            // Correction: bg-gradient-to-r -> bg-linear-to-r
            className="inline-flex items-center gap-3 px-8 py-4 bg-linear-to-r from-[#e1746a] to-[#ff9d78] text-white font-['Outfit',sans-serif] rounded-xl shadow-xl"
          >
            Découvrir nos traitements
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}
