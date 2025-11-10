"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
// Assurez-vous que le chemin d'importation est correct, si vous n'avez pas ce fichier,
// vous devrez soit le créer, soit utiliser un chemin d'image standard.
import svgPaths from "@/public/svg-images/svg-t5sf2y06uu"; 

interface ModernHeaderProps {
  onBookingClick: () => void;
  onNavigateContact: () => void;
  onNavigateHome: () => void;
  onNavigateTreatment?: (page: string) => void;
  onNavigatePage?: (page: string) => void;
}

export function ModernHeader({
  onBookingClick,
  onNavigateContact,
  onNavigateHome,
  onNavigateTreatment,
  onNavigatePage,
}: ModernHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTreatmentsOpen, setIsTreatmentsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Seuil de défilement pour la transition de style
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const treatments = [
    { name: "Épilation laser", page: "epilation-laser" },
    { name: "Détatouage", page: "detatouage" },
    { name: "Injections", page: "injections" },
    { name: "Soins visage", page: "soins-visage" },
    { name: "Vitaminothérapie", page: "vitaminotherapie" },
    { name: "Massage", page: "massage" },
  ];

  // Assure la navigation vers une page de traitement et ferme les menus
  const handleTreatmentClick = (page: string) => {
    if (onNavigateTreatment) {
      onNavigateTreatment(page);
    }
    setIsTreatmentsOpen(false);
    setIsMobileMenuOpen(false);
  };

  // Assure la navigation vers une page simple (Cadeaux, Stories, etc.) et ferme le menu mobile
  const handlePageClick = (page: string) => {
    if (onNavigatePage) {
      onNavigatePage(page);
    }
    setIsMobileMenuOpen(false);
  };

  // Ferme le menu mobile et navigue vers l'accueil
  const handleHomeClick = () => {
      onNavigateHome();
      setIsMobileMenuOpen(false);
  }

  // Ferme le menu mobile et navigue vers le contact
  const handleContactClick = () => {
    onNavigateContact();
    setIsMobileMenuOpen(false);
  }

  // Ferme le menu mobile et ouvre la modale de réservation
  const handleBookingClick = () => {
    onBookingClick();
    setIsMobileMenuOpen(false);
  }

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/70 backdrop-blur-2xl shadow-lg border-b border-white/20"
            : "bg-white/40 backdrop-blur-2xl border-b border-white/10"
        }`}
      >
        <div className="px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo - Navigation vers l'Accueil */}
            <motion.button
              onClick={handleHomeClick} // Utilisation de handleHomeClick pour fermer le menu mobile si ouvert
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 shrink-0" // CORRECTION: flex-shrink-0 -> shrink-0
            >
              <div className="relative size-[50px] md:size-[60px]">
                {/* Assurez-vous que svgPaths est défini et non null */}
                {svgPaths && svgPaths.p789270 && (
                    <svg
                        className="block size-full"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 67 86"
                    >
                        <path d={svgPaths.p789270} fill="#D0765B" />
                    </svg>
                )}
              </div>
              <span 
                  className="font-['Rethink_Sans',sans-serif] text-[20px] md:text-[24px] bg-linear-to-r from-[#e1746a] to-[#ff9d78] bg-clip-text text-transparent" // CORRECTION: bg-gradient-to-r -> bg-linear-to-r
              >
                ETERNAL BEAUTY
              </span>
            </motion.button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
              <button
                onClick={handleHomeClick}
                className="font-['Outfit',sans-serif] text-[14px] xl:text-[15px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors whitespace-nowrap"
              >
                Accueil
              </button>

              {/* Utilisation de handlePageClick pour la navigation */}
              <button
                onClick={() => handlePageClick("cadeaux")}
                className="font-['Outfit',sans-serif] text-[14px] xl:text-[15px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors whitespace-nowrap"
              >
                Cadeaux
              </button>

              <button
                onClick={() => handlePageClick("stories")}
                className="font-['Outfit',sans-serif] text-[14px] xl:text-[15px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors whitespace-nowrap"
              >
                Stories
              </button>

              <button
                onClick={() => handlePageClick("yannis")}
                className="font-['Outfit',sans-serif] text-[14px] xl:text-[15px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors whitespace-nowrap"
              >
                Dr Yannis
              </button>

              {/* Treatments Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsTreatmentsOpen(true)}
                onMouseLeave={() => setIsTreatmentsOpen(false)}
              >
                <button className="font-['Outfit',sans-serif] text-[14px] xl:text-[15px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors flex items-center gap-1 whitespace-nowrap">
                  Traitements
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      isTreatmentsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isTreatmentsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-56 bg-white/80 backdrop-blur-2xl shadow-2xl border border-white/40 overflow-hidden rounded-lg z-50"
                    >
                      {treatments.map((treatment, index) => (
                        <motion.button
                          key={index}
                          // Utilisation de handleTreatmentClick
                          onClick={() => handleTreatmentClick(treatment.page)}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: index * 0.05 }}
                          className="block w-full text-left px-5 py-3 font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c] hover:bg-[#e1746a]/10 hover:text-[#e1746a] transition-all border-l-2 border-transparent hover:border-[#e1746a]"
                        >
                          {treatment.name}
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Utilisation de handlePageClick pour la navigation */}
              <button
                onClick={() => handlePageClick("promotions")}
                className="font-['Outfit',sans-serif] text-[14px] xl:text-[15px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors whitespace-nowrap"
              >
                Promotions
              </button>

              <button
                onClick={handleContactClick}
                className="font-['Outfit',sans-serif] text-[14px] xl:text-[15px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors whitespace-nowrap"
              >
                Contact
              </button>
            </nav>

            {/* Booking Button */}
            <motion.button
              onClick={handleBookingClick}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="hidden lg:block group relative px-6 py-3 bg-[#e1746a] text-white font-['Outfit',sans-serif] text-[15px] overflow-hidden rounded-lg shadow-lg shadow-[#e1746a]/20 shrink-0" // CORRECTION: flex-shrink-0 -> shrink-0
            >
              <div 
                  className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" // CORRECTION: bg-gradient-to-r -> bg-linear-to-r
              />
              <span className="relative">Réserver</span>
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#0c0c0c] hover:text-[#e1746a] transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 md:top-24 left-0 right-0 z-40 lg:hidden bg-white/80 backdrop-blur-2xl shadow-2xl border-b border-white/20 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              <button
                onClick={handleHomeClick}
                className="block w-full text-left font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors py-2"
              >
                Accueil
              </button>

              {/* Utilisation de handlePageClick pour la navigation */}
              <button
                onClick={() => handlePageClick("cadeaux")}
                className="block w-full text-left font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors py-2"
              >
                Cadeaux
              </button>

              <button
                onClick={() => handlePageClick("stories")}
                className="block w-full text-left font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors py-2"
              >
                Stories
              </button>

              <button
                onClick={() => handlePageClick("yannis")}
                className="block w-full text-left font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors py-2"
              >
                Dr Yannis
              </button>

              {/* Mobile Treatments */}
              <div>
                <button
                  onClick={() => setIsTreatmentsOpen(!isTreatmentsOpen)}
                  className="flex items-center justify-between w-full font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors py-2"
                >
                  Traitements
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      isTreatmentsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isTreatmentsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden ml-4 mt-2 space-y-2"
                    >
                      {treatments.map((treatment, index) => (
                        <button
                          key={index}
                          // Utilisation de handleTreatmentClick
                          onClick={() => handleTreatmentClick(treatment.page)}
                          className="block w-full text-left font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 hover:text-[#e1746a] transition-colors py-1.5 border-l-2 border-transparent hover:border-[#e1746a] pl-3"
                        >
                          {treatment.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Utilisation de handlePageClick pour la navigation */}
              <button
                onClick={() => handlePageClick("promotions")}
                className="block w-full text-left font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors py-2"
              >
                Promotions
              </button>

              <button
                onClick={handleContactClick}
                className="block w-full text-left font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c] hover:text-[#e1746a] transition-colors py-2"
              >
                Contact
              </button>

              <button
                onClick={handleBookingClick}
                className="w-full px-6 py-3 bg-[#e1746a] text-white font-['Outfit',sans-serif] text-[15px] hover:bg-[#d0665a] transition-colors mt-4"
              >
                Réserver
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header */}
      <div className="h-20 md:h-24" />
    </>
  );
}