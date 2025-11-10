import { motion } from "framer-motion";
import {
  Tag,
  Clock,
  Sparkles,
  TrendingUp,
  Gift,
  Calendar,
  Home as HomeIcon,
} from "lucide-react"; // Ajout de HomeIcon
import { ImageWithFallback } from "@/public/figma/ImageWithFallback";

interface PromotionsPageProps {
  onNavigateHome: () => void;
  onBookingClick: () => void;
}

export function PromotionsPage({
  onNavigateHome,
  onBookingClick,
}: PromotionsPageProps) {
  const promotions = [
    {
      tag: "Nouveauté",
      title: "Pack Découverte",
      subtitle: "Première visite",
      discount: "-30%",
      originalPrice: "200€",
      newPrice: "140€",
      description:
        "Découvrez nos soins signature avec un forfait découverte incluant une consultation complète et un soin du visage sur mesure.",
      validUntil: "31 Décembre 2025",
      popular: true,
    },
    {
      tag: "Limitée",
      title: "Cure Anti-Âge",
      subtitle: "3 séances",
      discount: "-25%",
      originalPrice: "750€",
      newPrice: "562€",
      description:
        "Programme complet de rajeunissement avec injections d'acide hyaluronique et protocole de soins intensifs.",
      validUntil: "15 Décembre 2025",
    },
    {
      tag: "Été 2025",
      title: "Épilation Complète",
      subtitle: "Forfait 6 séances",
      discount: "-40%",
      originalPrice: "1200€",
      newPrice: "720€",
      description:
        "Offre spéciale épilation laser complète. Profitez de l'hiver pour préparer votre été en toute sérénité.",
      validUntil: "28 Février 2025",
    },
    {
      tag: "Flash",
      title: "Massage Duo",
      subtitle: "2 personnes",
      discount: "-35%",
      originalPrice: "300€",
      newPrice: "195€",
      description:
        "Partagez un moment de détente unique avec votre proche. Deux massages relaxants de 60 minutes.",
      validUntil: "20 Décembre 2025",
    },
    {
      tag: "Exclusive",
      title: "Vitaminothérapie",
      subtitle: "Cure de 4 séances",
      discount: "-20%",
      originalPrice: "600€",
      newPrice: "480€",
      description:
        "Boostez votre éclat naturel avec notre cure exclusive de vitaminothérapie. Résultats visibles dès la première séance.",
      validUntil: "31 Janvier 2025",
    },
    {
      tag: "Spécial",
      title: "Détatouage Laser",
      subtitle: "Zone moyenne",
      discount: "-15%",
      originalPrice: "400€",
      newPrice: "340€",
      description:
        "Effacez le passé avec notre technologie laser de dernière génération. Prix par séance pour une zone moyenne.",
      validUntil: "31 Mars 2025",
    },
  ];

  const features = [
    {
      icon: Clock,
      title: "Offres à durée limitée",
      description: "Profitez de prix exceptionnels",
    },
    {
      icon: Gift,
      title: "Cadeaux inclus",
      description: "Des surprises avec chaque forfait",
    },
    {
      icon: TrendingUp,
      title: "Meilleure qualité",
      description: "Prix réduits, qualité premium",
    },
  ];

  return (
    <div className="bg-[#fdfcfb]">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[350px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Promotions exclusives"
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
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm mb-6"
            >
              <Tag className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="font-['Rethink_Sans',sans-serif] text-[48px] md:text-[64px] lg:text-[80px] leading-[1.1] text-white mb-6">
              Promotions
            </h1>
            <p className="font-['Outfit',sans-serif] text-white/90 text-[18px] md:text-[20px] leading-relaxed max-w-2xl mx-auto">
              Profitez de nos offres exclusives à durée limitée
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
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
                  <feature.icon className="w-8 h-8 text-[#e1746a]" />
                </div>
                <h3 className="font-['Rethink_Sans',sans-serif] text-[20px] text-[#0c0c0c] mb-2">
                  {feature.title}
                </h3>
                <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotions Grid */}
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
              Offres du Moment
            </h2>
            <p className="font-['Outfit',sans-serif] text-[16px] md:text-[18px] text-[#0c0c0c]/70 max-w-2xl mx-auto leading-relaxed">
              Des réductions exceptionnelles sur nos traitements les plus
              demandés
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {promotions.map((promo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 ${
                  promo.popular ? "ring-2 ring-[#e1746a]" : ""
                }`}
              >
                {promo.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-linear-to-r from-[#e1746a] to-[#ff9d78] text-white rounded-full text-xs font-['Outfit',sans-serif]">
                    {/* Correction: bg-gradient-to-r -> bg-linear-to-r */}
                    Populaire
                  </div>
                )}

                <div className="flex items-start justify-between mb-4">
                  {/* Correction: bg-gradient-to-r -> bg-linear-to-r */}
                  <div className="inline-block px-3 py-1 bg-linear-to-r from-[#e1746a]/10 to-[#ff9d78]/10 rounded-full">
                    <span className="font-['Outfit',sans-serif] text-xs text-[#e1746a]">
                      {promo.tag}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="font-['Rethink_Sans',sans-serif] text-[28px] text-[#e1746a]">
                      {promo.discount}
                    </div>
                  </div>
                </div>

                <h3 className="font-['Rethink_Sans',sans-serif] text-[24px] text-[#0c0c0c] mb-1">
                  {promo.title}
                </h3>
                <p className="font-['Outfit',sans-serif] text-[14px] text-[#e1746a] mb-4">
                  {promo.subtitle}
                </p>

                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-['Outfit',sans-serif] text-[18px] text-[#0c0c0c]/40 line-through">
                    {promo.originalPrice}
                  </span>
                  <span className="font-['Rethink_Sans',sans-serif] text-[32px] text-[#0c0c0c]">
                    {promo.newPrice}
                  </span>
                </div>

                <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70 leading-relaxed mb-6">
                  {promo.description}
                </p>

                <div className="flex items-center gap-2 text-[#0c0c0c]/60 mb-6 pb-6 border-b border-[#0c0c0c]/10">
                  <Calendar className="w-4 h-4" />
                  <span className="font-['Outfit',sans-serif] text-[13px]">
                    Valable jusqu'au {promo.validUntil}
                  </span>
                </div>

                <motion.button
                  onClick={onBookingClick}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  // Correction: bg-gradient-to-r -> bg-linear-to-r
                  className="w-full py-4 bg-linear-to-r from-[#e1746a] to-[#ff9d78] text-white font-['Outfit',sans-serif] rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  Réserver maintenant
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] bg-linear-to-b from-white to-[#fdfcfb]">
        {/* Correction: bg-gradient-to-b -> bg-linear-to-b */}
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
            Ne Manquez Aucune Offre
          </h2>
          <p className="font-['Outfit',sans-serif] text-[16px] md:text-[18px] text-[#0c0c0c]/70 mb-8 leading-relaxed">
            Inscrivez-vous à notre newsletter pour recevoir en exclusivité nos
            meilleures promotions et nos nouveautés
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-6 py-4 bg-white border border-[#0c0c0c]/10 rounded-xl font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c] focus:outline-none focus:border-[#e1746a] transition-colors"
            />
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              // Correction: bg-gradient-to-r -> bg-linear-to-r
              className="px-8 py-4 bg-linear-to-r from-[#e1746a] to-[#ff9d78] text-white font-['Outfit',sans-serif] rounded-xl shadow-xl whitespace-nowrap"
            >
              S'inscrire
            </motion.button>
          </div>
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
