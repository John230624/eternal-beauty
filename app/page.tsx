"use client";

import { useState } from "react";
// Assurez-vous que tous ces chemins d'importation sont corrects
import { ModernHeader } from "@/components/ModernHeader";
import { ModernHero } from "@/components/ModernHero";
import { PresentationSection } from "@/components/PresentationSection";
import { TreatmentsSection } from "@/components/TreatmentsSection";
import { DoctorSection } from "@/components/DoctorSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FAQSection } from "@/components/FAQSection";
import { ModernFooter } from "@/components/ModernFooter";
import { ModernBookingModal } from "@/components/ModernBookingModal";
import { LoadingScreen } from "@/components/LoadingScreen";

// Importations des pages détaillées
import { CadeauxPage } from "@/components/pages/CadeauxPage";
import { ContactPage } from "@/components/ContactPage";

// 🚀 NOUVELLES IMPORTATIONS
import { PromotionsPage } from "@/components/pages/PromotionsPage"; // Assurez-vous du chemin
import { StoriesPage } from "@/components/pages/StoriesPage"; // Assurez-vous du chemin
import { YannisBakhouchePage } from "@/components/pages/YannisBakhouchePage"; // 👈 NOUVELLE IMPORTATION

// Importez vos autres pages (non modifiées ici)
import { EpilationLaserPage } from "@/components/pages/EpilationLaserPage";
import { DetatouagePage } from "@/components/pages/DetatouagePage";
import { InjectionsPage } from "@/components/pages/InjectionsPage";
import { SoinsVisagePage } from "@/components/pages/SoinsVisagePage";
import { VitaminotherapiePage } from "@/components/pages/VitaminotherapiePage";
import { MassagePage } from "@/components/pages/MassagePage";
import { AProposPage } from "@/components/pages/AProposPage";
import { NosServicesPage } from "@/components/pages/NosServicesPage";
import { CGVPage } from "@/components/pages/CGVPage";
import { MentionsLegalesPage } from "@/components/pages/MentionsLegalesPage";
import { PolitiqueConfidentialitePage } from "@/components/pages/PolitiqueConfidentialitePage";

// Type des pages acceptées par l'application
type PageType =
  | "home"
  | "contact"
  | "epilation-laser"
  | "detatouage"
  | "injections"
  | "soins-visage"
  | "vitaminotherapie"
  | "massage"
  | "cadeaux"
  | "stories"
  | "yannis"
  | "promotions"
  | "apropos"
  | "services"
  | "politique"
  | "cgv"
  | "mentions"
  | "faq";

// --- DONNÉES DE LA PAGE (conservées) ---
const faqData = [
  {
    question: "Quels sont les traitements proposés ?",
    reponse: "Nous proposons une gamme complète...",
  },
  // ... (votre tableau faqData complet)
];

const testimonials = [
  {
    name: "Claire M.",
    role: "Mannequin",
    text: "...",
    image: "/images/avatar.jpg",
  },
  // ... (votre tableau testimonials complet)
];
// ----------------------------

export default function Home() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageType>("home");

  // Fonction de navigation vers l'Accueil (utilisée par les pages)
  const handleNavigateHome = () => {
    setCurrentPage("home");
    window.scrollTo(0, 0);
  };

  // Gère la navigation pour les traitements et remonte la page
  const handleNavigateTreatment = (page: string) => {
    setCurrentPage(page as PageType);
    window.scrollTo(0, 0);
  };

  // Gère la navigation pour les pages simples et remonte la page
  const handleNavigatePage = (page: string) => {
    setCurrentPage(page as PageType);
    window.scrollTo(0, 0);
  };

  // Fonction de rendu du contenu de la page
  const renderPage = () => {
    switch (currentPage) {
      // 🚀 CAS PAGES DÉTAILLÉES (avec props)
      case "contact":
        return <ContactPage />;

      case "cadeaux":
        return (
          <CadeauxPage
            onNavigateHome={handleNavigateHome}
            onBookingClick={() => setIsBookingModalOpen(true)}
          />
        );

      case "promotions":
        return (
          <PromotionsPage
            onNavigateHome={handleNavigateHome}
            onBookingClick={() => setIsBookingModalOpen(true)}
          />
        );

      case "stories":
        return <StoriesPage onNavigateHome={handleNavigateHome} />;

      // --- PAGES DE TRAITEMENTS ---
      case "epilation-laser":
        return (
          <EpilationLaserPage
            onBookingClick={() => setIsBookingModalOpen(true)}
          />
        );
      case "detatouage":
        return (
          <DetatouagePage onBookingClick={() => setIsBookingModalOpen(true)} />
        );
      case "injections":
        return (
          <InjectionsPage onBookingClick={() => setIsBookingModalOpen(true)} />
        );
      case "soins-visage":
        return (
          <SoinsVisagePage onBookingClick={() => setIsBookingModalOpen(true)} />
        );
      case "vitaminotherapie":
        return (
          <VitaminotherapiePage
            onBookingClick={() => setIsBookingModalOpen(true)}
          />
        );
      case "massage":
        return (
          <MassagePage onBookingClick={() => setIsBookingModalOpen(true)} />
        );

      // --- PAGES SIMPLES RESTANTES (Contenu temporaire ou composants réels) ---
      case "apropos":
        return <AProposPage />;
      case "services":
        return <NosServicesPage />;
      case "politique":
        return <PolitiqueConfidentialitePage />;
      case "cgv":
        return <CGVPage />;
      case "mentions":
        return <MentionsLegalesPage />;

      // Composant Yannis (Docteur) : Remplacement du bloc temporaire par le composant
      case "yannis":
        return (
          <YannisBakhouchePage // 👈 COMPOSANT FINAL
            onNavigateHome={handleNavigateHome}
            onBookingClick={() => setIsBookingModalOpen(true)}
          />
        );

      case "faq":
        return (
          <div className="py-20 lg:py-28 max-w-7xl mx-auto px-6">
            <h1 className="font-['Rethink_Sans',sans-serif] text-[40px] md:text-[52px] leading-tight text-[#0c0c0c] mb-12">
              Questions Fréquentes
            </h1>
            <FAQSection faqData={faqData} />
          </div>
        );

      // --- PAGE D'ACCUEIL ---
      default:
      case "home":
        return (
          <>
            <ModernHero onBookingClick={() => setIsBookingModalOpen(true)} />
            <PresentationSection
              onBookingClick={() => setIsBookingModalOpen(true)}
            />
            <TreatmentsSection onNavigateTreatment={handleNavigateTreatment} />
            <DoctorSection doctorImage="/images/docteur.jpg" />
            <TestimonialsSection
              testimonials={testimonials}
              backgroundImage="/images/background-testimonials.jpg"
            />
            <FAQSection faqData={faqData} />
          </>
        );
    }
  };

  return (
    <>
      <LoadingScreen />
      <div className="flex flex-col items-center relative w-full min-h-screen">
        <ModernHeader
          onBookingClick={() => setIsBookingModalOpen(true)}
          onNavigateContact={() => handleNavigatePage("contact")}
          onNavigateHome={() => handleNavigatePage("home")}
          onNavigateTreatment={handleNavigateTreatment}
          onNavigatePage={handleNavigatePage}
        />

        <main className="w-full">{renderPage()}</main>

        <ModernFooter onNavigate={handleNavigatePage} />
      </div>

      <ModernBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </>
  );
}
