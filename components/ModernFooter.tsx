"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
// Suppression des imports Instagram et Facebook car les liens sociaux sont retirés

interface ModernFooterProps {
  onNavigate?: (page: string) => void;
}

export function ModernFooter({ onNavigate }: ModernFooterProps) {
  // Définition des couleurs et des liens internes pour la clarté et la modification facile
  const accentStart = "#e1746a"; // Couleur de départ du dégradé (Chaud)
  const accentEnd = "#ff9d78"; // Couleur de fin du dégradé (Vibrant)
  const textColor = "#0c0c0c"; // Texte noir
  const prevSectionColor = "#ffffff"; // Supposons que la section au-dessus est BLANCHE

  // 1. Suppression des liens sociaux
  // const socialLinks = [ ... ]; // Retiré

  // 2. et 3. Mise à jour de la structure des liens de navigation
  const footerLinks = [
    {
      title: "Traitements",
      links: [
        { label: "Épilation laser", page: "epilation-laser" },
        { label: "Détatouage", page: "detatouage" },
        { label: "Injections", page: "injections" },
        { label: "Soins visage", page: "soins-visage" },
        { label: "Vitaminothérapie", page: "vitaminotherapie" },
        { label: "Massage", page: "massage" },
      ],
    },
    {
      title: "Navigation",
      links: [
        { label: "Accueil", page: "home" },
        // 'À propos' et 'Nos services' sont retirés
        { label: "Contact", page: "contact" },
        { label: "FAQ", page: "faq" },
      ],
    },
    {
      title: "Légal",
      links: [
        { label: "Politique de confidentialité", page: "politique" },
        { label: "Conditions générales", page: "cgv" },
        { label: "Mentions légales", page: "mentions" },
        { label: "Cookies", page: "cookies" },
      ],
    },
  ];

  // Fonction de navigation utilisant la prop onNavigate
  const handleLinkClick = (page: string) => {
    if (onNavigate) {
      onNavigate(page);
      // Fait défiler vers le haut après la navigation
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      console.warn(
        `onNavigate prop n'est pas définie. Tentative de navigation vers ${page}.`
      );
    }
  };

  return (
    <footer className="w-full bg-linear-to-b from-[#fdfcfb] to-[#f4e7dc] overflow-hidden relative">
      {/* SÉPARATION PROFESSIONNELLE */}
      <div
        className={`absolute top-0 left-0 right-0 h-10 -mt-10`}
        style={{
          backgroundImage: `linear-gradient(to bottom, ${prevSectionColor} 0%, rgba(255, 255, 255, 0) 100%)`,
        }}
      >
        <div
          className={`absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-[${accentStart}]/50 to-[${accentEnd}]/50`}
        />
      </div>

      <div className="px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] pt-24 pb-20 md:pt-28 lg:pt-36">
        {/* Newsletter Section - Pas d'image en arrière-plan (bg-white simple) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          // Suppression des classes liées à l'image, en gardant le style luxe
          className="bg-white p-8 md:p-12 lg:p-14 mb-12 relative overflow-hidden shadow-xl shadow-gray-200/50 border border-[#f3e9e3]"
        >
          {/* Ligne décorative subtile */}
          <div
            className={`absolute top-0 left-0 h-1 w-20 bg-linear-to-r from-[${accentStart}] to-[${accentEnd}]`}
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3
                className={`font-['Rethink_Sans',sans-serif] text-[30px] md:text-[38px] text-[${textColor}] mb-3 leading-tight`}
              >
                L'actualité de la beauté
              </h3>
              <p
                className={`font-['Outfit',sans-serif] text-[16px] text-[${textColor}]/75 leading-relaxed`}
              >
                Inscrivez-vous pour des conseils experts, des aperçus et nos
                offres exclusives.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 md:justify-end">
              <input
                type="email"
                placeholder="Votre adresse email"
                className={`flex-1 px-5 py-4 bg-gray-50 border border-[#DCD7D0] text-[${textColor}] font-['Outfit',sans-serif] text-[15px] placeholder:text-[#AAAAAA] focus:outline-none focus:border-[${accentStart}] focus:ring-0 transition-colors`}
              />
              <motion.button
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                }}
                whileTap={{ scale: 0.98 }}
                className={`px-8 py-4 bg-linear-to-br from-[${accentStart}] to-[${accentEnd}] text-white font-['Outfit',sans-serif] text-[15px] tracking-wide hover:opacity-95 transition-opacity whitespace-nowrap`}
              >
                S&apos;inscrire
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-12">
          {/* Left Section - Brand */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Logo Bicolore sur une Ligne */}
              <h2 className="font-['Rethink_Sans',sans-serif] text-[40px] md:text-[52px] lg:text-[64px] leading-[1.05] mb-6 whitespace-nowrap">
                <span
                  className={`bg-linear-to-r from-[${accentStart}] to-[${accentEnd}] bg-clip-text text-transparent`}
                >
                  ETERNAL
                </span>
                <span className={`text-[${textColor}]`}> BEAUTY</span>
              </h2>
              <p
                className={`font-['Outfit',sans-serif] text-[16px] md:text-[17px] text-[${textColor}]/70 leading-[1.7] mb-8 max-w-md`}
              >
                Révélez votre beauté naturelle grâce à une médecine esthétique
                de pointe, alliant expertise médicale et technologies
                innovantes.
              </p>

              {/* Contact Info */}
              <div className="space-y-4 mb-8">
                <a
                  href="tel:+32470123456" // Numéro de téléphone belge fictif
                  className={`flex items-center gap-3 text-[${textColor}]/80 hover:text-[${accentStart}] transition-colors group`}
                >
                  <div
                    className={`w-10 h-10 rounded-full bg-[${accentStart}]/10 flex items-center justify-center group-hover:bg-[${accentStart}] transition-colors`}
                  >
                    <Phone
                      className={`w-5 h-5 text-[${accentStart}] group-hover:text-white transition-colors`}
                    />
                  </div>
                  <span className="font-['Outfit',sans-serif] text-[15px]">
                    +32 470 12 34 56
                  </span>
                </a>
                <a
                  href="mailto:contact@eternalbeauty.be" // Email belge fictif
                  className={`flex items-center gap-3 text-[${textColor}]/80 hover:text-[${accentStart}] transition-colors group`}
                >
                  <div
                    className={`w-10 h-10 rounded-full bg-[${accentStart}]/10 flex items-center justify-center group-hover:bg-[${accentStart}] transition-colors`}
                  >
                    <Mail
                      className={`w-5 h-5 text-[${accentStart}] group-hover:text-white transition-colors`}
                    />
                  </div>
                  <span className="font-['Outfit',sans-serif] text-[15px]">
                    contact@eternalbeauty.be
                  </span>
                </a>
                {/* 3. Adresse mise à jour pour la Belgique */}
                <div
                  className={`flex items-start gap-3 text-[${textColor}]/80`}
                >
                  <div
                    className={`w-10 h-10 rounded-full bg-[${accentStart}]/10 flex items-center justify-center shrink-0`}
                  >
                    <MapPin className={`w-5 h-5 text-[${accentStart}]`} />
                  </div>
                  <span className="font-['Outfit',sans-serif] text-[15px] leading-relaxed">
                    Avenue Louise 251
                    <br />
                    1050 Bruxelles, Belgique
                  </span>
                </div>
              </div>

              {/* Suppression des Social Links */}
              {/* <div className="flex gap-3"> ... </div> est retiré */}
            </motion.div>
          </div>

          {/* Right Section - Links */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
            {footerLinks.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <h3
                  className={`font-['Rethink_Sans',sans-serif] text-[18px] md:text-[20px] text-[${textColor}] mb-5`}
                >
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      {/* Utilisation de <button> pour la navigation interne via onNavigate */}
                      <button
                        onClick={() => handleLinkClick(link.page)}
                        className={`font-['Outfit',sans-serif] text-[14px] md:text-[15px] text-[${textColor}]/60 hover:text-[${accentStart}] transition-colors inline-flex items-center gap-1 group`}
                      >
                        {link.label}
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#0c0c0c]/10 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p
              className={`font-['Outfit',sans-serif] text-[14px] text-[${textColor}]/60`}
            >
              © {new Date().getFullYear()} Eternal Beauty. Tous droits réservés.
            </p>
            <div className="flex items-center gap-2">
              <span className="font-['Outfit',sans-serif] text-[13px] text-[#0c0c0c]/40">
                Fait avec
              </span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
              >
                <svg
                  className={`w-4 h-4 text-[${accentStart}]`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                    clipRule="evenodd"
                  />
                </svg>
              </motion.div>
              <span className="font-['Outfit',sans-serif] text-[13px] text-[#0c0c0c]/40">
                à Bruxelles
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className={`fixed bottom-8 right-8 w-14 h-14 rounded-full bg-linear-to-br from-[${accentStart}] to-[${accentEnd}] flex items-center justify-center text-white shadow-2xl z-40`}
        aria-label="Retour en haut"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </motion.button>
    </footer>
  );
}
