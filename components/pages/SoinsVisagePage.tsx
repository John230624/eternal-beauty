import { TreatmentPageLayout } from "@/components/TreatmentPageLayout";

interface SoinsVisagePageProps {
  onBookingClick: () => void;
}

export function SoinsVisagePage({ onBookingClick }: SoinsVisagePageProps) {
  return (
    <TreatmentPageLayout
      title="Soins visage"
      subtitle="Protocoles personnalisés pour une peau éclatante et rajeunie"
      heroImage="https://images.unsplash.com/photo-1761718210055-e83ca7e2c9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcGElMjBmYWNpYWx8ZW58MXx8fHwxNzYyNzEyMjc2fDA&ixlib=rb-4.1.0&q=80&w=1080"
      description="Nos soins du visage combinent techniques manuelles expertes et technologies de pointe pour révéler l'éclat naturel de votre peau. Chaque protocole est personnalisé selon votre type de peau et vos besoins spécifiques. Nous utilisons des produits cosméceutiques haut de gamme aux actifs concentrés pour des résultats visibles et durables. Du nettoyage en profondeur aux soins anti-âge, nos traitements s'adaptent à toutes les problématiques cutanées."
      benefits={[
        "Nettoyage en profondeur et purification complète de l'épiderme",
        "Hydratation intense et restauration de la barrière cutanée",
        "Réduction visible des rides, ridules et signes de l'âge",
        "Éclat immédiat et teint unifié dès la première séance",
        "Protocoles anti-acné et traitement des imperfections",
        "Moment de détente et de bien-être dans un environnement luxueux",
      ]}
      process={[
        {
          title: "Diagnostic de peau",
          description: "Analyse complète de votre peau avec notre technologie de diagnostic pour identifier vos besoins spécifiques.",
        },
        {
          title: "Nettoyage et préparation",
          description: "Double nettoyage, exfoliation douce et préparation de la peau pour optimiser l'absorption des actifs.",
        },
        {
          title: "Traitement personnalisé",
          description: "Application de sérums ciblés, masques haute performance et technologies (LED, ultrasons, radiofréquence selon le protocole).",
        },
        {
          title: "Massage et finalisation",
          description: "Massage du visage et du cou pour stimuler la circulation. Application de crème protectrice et conseils d'entretien.",
        },
      ]}
      duration="60 à 90 minutes"
      sessions="1 cure de 4 à 6 séances"
      results="Visible dès la 1ère séance"
      price="À partir de 120€/séance"
      onBookingClick={onBookingClick}
    />
  );
}
