"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image"; // Importation de Image de Next.js

// 🚀 IMPORTATION DE L'IMAGE LOCALE
// Assurez-vous d'avoir bien placé l'image dans public/images/hero-doctor-model.jpg
const heroImage = "/images/hero-doctor-model.png";

interface ModernHeroProps {
  onBookingClick: () => void;
  onDiscoverClick?: () => void;
}

export function ModernHero({
  onBookingClick,
  onDiscoverClick,
}: ModernHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax réduit
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const handleDiscoverClick = () => {
    if (onDiscoverClick) {
      onDiscoverClick();
    } else {
      // Scroll vers la section des traitements (doit avoir l'ID="traitements" sur la page d'accueil)
      const treatmentsSection = document.getElementById("traitements");
      if (treatmentsSection) {
        treatmentsSection.scrollIntoView({ behavior: "smooth" });
      } else {
        // Fallback: scroll au début de la page si l'ID n'est pas trouvé
        window.scrollTo({ top: window.innerHeight * 0.9, behavior: "smooth" });
      }
    }
  };

  return (
    <section ref={ref} className="w-full overflow-hidden relative">
      <div className="relative w-full h-screen min-h-[700px] max-h-[900px]">
        {/* Background with Parallax */}
        <motion.div style={{ y }} className="absolute inset-0">
          {/* Background Image Container */}
          {/* Couleurs de fond pour correspondre à l'ambiance douce de l'image */}
          <div className="absolute inset-0 bg-linear-to-br from-[#F8C4B4] via-[#E8B5AA] to-[#F0C0B0]">
            {/* Utilisation du composant Image de Next.js */}
            <Image
              src={heroImage}
              alt="Sublimez votre beauté naturelle"
              className="w-full h-full object-cover object-center"
              style={{ objectPosition: "65% center" }} // Ajustement du focus de l'image
              fill
              sizes="100vw"
              priority
            />

            {/* Dark Overlay (Maintenu pour la lisibilité du texte) */}
            <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/10 to-black/30" />

            {/* Bottom Left Text Mask (Maintenu si l'image contenait du texte à cacher) */}
            <div className="absolute bottom-0 left-0 w-[450px] h-[200px] bg-linear-to-r from-black/40 via-black/30 to-transparent" />
          </div>
        </motion.div>

        {/* Centered Content */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 sm:px-8 md:px-10">
          <div className="flex flex-col items-center text-center max-w-4xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-[#e1746a]" />
              <span className="font-['Outfit',sans-serif] text-white text-sm tracking-wide">
                Excellence Médicale & Beauté
              </span>
            </motion.div>

            {/* Main Title */}
            <div className="mb-10 overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="font-['Rethink_Sans',sans-serif] text-white"
              >
                <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[1.05] mb-4">
                  Sublimez votre
                </div>
                <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[1.05] bg-linear-to-r from-[#e1746a] via-[#ff9d78] to-[#e1746a] bg-clip-text text-transparent bg-size-[200%_auto] animate-shimmer">
                  Beauté Naturelle
                </div>
              </motion.h1>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="font-['Outfit',sans-serif] text-white/90 text-lg sm:text-xl max-w-2xl mb-12 leading-relaxed"
            >
              Une approche personnalisée pour révéler et maintenir votre éclat
              avec une expertise de pointe.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
            >
              {/* Primary Button */}
              <motion.button
                onClick={onBookingClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="group relative px-8 py-4 bg-white text-[#0c0c0c] font-['Outfit',sans-serif] overflow-hidden shadow-2xl rounded-sm"
              >
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-[#e1746a]/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                <span className="relative flex items-center gap-2">
                  Réserver ma consultation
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

              {/* Secondary Button */}
              <motion.button
                onClick={handleDiscoverClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-transparent text-white font-['Outfit',sans-serif] border-2 border-white/40 hover:border-white/80 hover:bg-white/10 transition-all rounded-sm backdrop-blur-sm"
              >
                Découvrir nos traitements
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 1.2,
            repeat: Infinity,
            repeatType: "reverse",
            repeatDelay: 0.5,
          }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span className="font-['Outfit',sans-serif] text-white/60 text-xs tracking-[0.2em] uppercase">
            Scroll
          </span>
          <ChevronDown className="w-6 h-6 text-white/60" />
        </motion.div>
      </div>

      {/* Styles CSS (Maintenus pour l'effet shimmer sur le titre) */}
      <style jsx global>{`
        /* Définition du pattern d'animation shimmer, réutilisé pour le titre */
        @keyframes shimmer {
          0% {
            background-position: 0% center;
          }
          100% {
            background-position: 200% center;
          }
        }

        .animate-shimmer {
          animation: shimmer 3s linear infinite;
        }
      `}</style>
    </section>
  );
}
