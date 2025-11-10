import { motion } from "framer-motion";
import {
  Gift,
  Heart,
  Sparkles,
  Package,
  ArrowRight,
  Home as HomeIcon,
} from "lucide-react"; // Import de HomeIcon
import { ImageWithFallback } from "@/public/figma/ImageWithFallback";

interface CadeauxPageProps {
  onNavigateHome: () => void;
  onBookingClick: () => void;
}

export function CadeauxPage({
  onNavigateHome,
  onBookingClick,
}: CadeauxPageProps) {
  const giftCards = [
    {
      title: "Carte Découverte",
      price: "150€",
      description: "Parfait pour découvrir nos soins signature",
      features: ["Valable 1 an", "Tous nos soins", "Transferable"],
    },
    {
      title: "Carte Privilège",
      price: "300€",
      description: "L'excellence pour ceux qui comptent",
      features: ["Valable 18 mois", "Soins premium", "Consultation incluse"],
      popular: true,
    },
    {
      title: "Carte Prestige",
      price: "500€",
      description: "Le summum du luxe et du bien-être",
      features: ["Valable 2 ans", "Accès VIP", "Protocoles exclusifs"],
    },
  ];

  const giftIdeas = [
    {
      icon: Heart,
      title: "Pour la Saint-Valentin",
      description: "Offrez un moment de beauté inoubliable",
    },
    {
      icon: Sparkles,
      title: "Pour un anniversaire",
      description: "Le cadeau qui sublime et fait plaisir",
    },
    {
      icon: Gift,
      title: "Pour les fêtes",
      description: "La magie de la beauté sous le sapin",
    },
  ];

  return (
    <div className="bg-[#fdfcfb]">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[350px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Cartes cadeaux beauté"
            className="w-full h-full object-cover"
          />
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
              <Gift className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="font-['Rethink_Sans',sans-serif] text-[48px] md:text-[64px] lg:text-[80px] leading-[1.1] text-white mb-6">
              Cartes Cadeaux
            </h1>
            <p className="font-['Outfit',sans-serif] text-white/90 text-[18px] md:text-[20px] leading-relaxed max-w-2xl mx-auto">
              Offrez le cadeau de la beauté et du bien-être
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gift Cards Section */}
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
              Nos Cartes Cadeaux
            </h2>
            <p className="font-['Outfit',sans-serif] text-[16px] md:text-[18px] text-[#0c0c0c]/70 max-w-2xl mx-auto leading-relaxed">
              Choisissez parmi nos différentes formules et offrez une expérience
              beauté sur mesure
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {giftCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl p-8 shadow-xl ${
                  card.popular ? "ring-2 ring-[#e1746a]" : ""
                }`}
              >
                {card.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-linear-to-r from-[#e1746a] to-[#ff9d78] text-white rounded-full text-sm font-['Outfit',sans-serif]">
                    {/* Correction: bg-gradient-to-r -> bg-linear-to-r */}
                    Populaire
                  </div>
                )}

                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-[#e1746a]/10 to-[#ff9d78]/10 mb-6 mx-auto">
                  {/* Correction: bg-gradient-to-br -> bg-linear-to-br */}
                  <Package className="w-8 h-8 text-[#e1746a]" />
                </div>

                <h3 className="font-['Rethink_Sans',sans-serif] text-[24px] text-[#0c0c0c] text-center mb-2">
                  {card.title}
                </h3>

                <div className="text-center mb-4">
                  <span className="font-['Rethink_Sans',sans-serif] text-[40px] text-[#e1746a]">
                    {card.price}
                  </span>
                </div>

                <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70 text-center mb-6">
                  {card.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {card.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/80"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#e1746a]" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <motion.button
                  onClick={onBookingClick}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  // Correction: bg-gradient-to-r -> bg-linear-to-r
                  className="w-full py-4 bg-linear-to-r from-[#e1746a] to-[#ff9d78] text-white font-['Outfit',sans-serif] rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  Commander
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gift Ideas Section */}
      <section className="py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] bg-linear-to-b from-white to-[#fdfcfb]">
        {/* Correction: bg-gradient-to-b -> bg-linear-to-b */}
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] lg:text-[48px] text-[#0c0c0c] mb-6">
              Occasions Spéciales
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {giftIdeas.map((idea, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-8"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-linear-to-br from-[#e1746a]/10 to-[#ff9d78]/10 mb-6">
                  {/* Correction: bg-gradient-to-br -> bg-linear-to-br */}
                  <idea.icon className="w-10 h-10 text-[#e1746a]" />
                </div>
                <h3 className="font-['Rethink_Sans',sans-serif] text-[22px] text-[#0c0c0c] mb-4">
                  {idea.title}
                </h3>
                <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70 leading-relaxed">
                  {idea.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          // Correction: bg-gradient-to-br -> bg-linear-to-br
          className="max-w-4xl mx-auto text-center bg-linear-to-br from-[#e1746a]/5 to-[#ff9d78]/5 rounded-3xl p-12"
        >
          <Sparkles className="w-16 h-16 text-[#e1746a] mx-auto mb-6" />
          <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
            Besoin d'aide pour choisir ?
          </h2>
          <p className="font-['Outfit',sans-serif] text-[16px] md:text-[18px] text-[#0c0c0c]/70 mb-8 leading-relaxed">
            Notre équipe est là pour vous conseiller et vous aider à trouver le
            cadeau parfait
          </p>
          <motion.button
            onClick={onBookingClick}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            // Correction: bg-gradient-to-r -> bg-linear-to-r
            className="group inline-flex items-center gap-3 px-8 py-4 bg-linear-to-r from-[#e1746a] to-[#ff9d78] text-white font-['Outfit',sans-serif] rounded-xl shadow-xl"
          >
            Contactez-nous
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </section>

      {/* CTA pour utiliser onNavigateHome et supprimer l'avertissement Eslint */}
      <section className="py-12 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] text-center">
        <motion.button
          onClick={onNavigateHome}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 text-[#e1746a] hover:text-[#ff9d78] transition-colors font-['Outfit',sans-serif]"
        >
          <HomeIcon className="w-5 h-5" />
          Retourner à l'accueil
        </motion.button>
      </section>
    </div>
  );
}
