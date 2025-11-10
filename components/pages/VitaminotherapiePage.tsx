import { TreatmentPageLayout } from "@/components/TreatmentPageLayout";

interface VitaminotherapiePageProps {
  onBookingClick: () => void;
}

export function VitaminotherapiePage({
  onBookingClick,
}: VitaminotherapiePageProps) {
  return (
    <TreatmentPageLayout
      title="Vitaminothérapie"
      subtitle="Boost d'énergie et de vitalité par perfusion intraveineuse de vitamines"
      heroImage="https://images.unsplash.com/photo-1729544015876-ea9b1cf1f1a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdiUyMHZpdGFtaW4lMjB0aGVyYXB5fGVufDF8fHx8MTc2MjcxMjI3N3ww&ixlib=rb-4.1.0&q=80&w=1080"
      description="La vitaminothérapie par voie intraveineuse est une méthode révolutionnaire pour optimiser votre santé et votre bien-être. En administrant directement vitamines, minéraux et antioxydants dans votre circulation sanguine, nous contournons le système digestif pour une absorption optimale à 100%. Cette approche permet d'obtenir des résultats rapides et puissants : boost d'énergie, renforcement immunitaire, amélioration de la qualité de la peau et détoxification profonde."
      benefits={[
        "Boost d'énergie immédiat et amélioration de la vitalité générale",
        "Renforcement du système immunitaire pour une meilleure résistance",
        "Hydratation cellulaire profonde et détoxification de l'organisme",
        "Amélioration visible de l'éclat et de la qualité de la peau",
        "Récupération accélérée après effort physique ou période de stress",
        "Cocktails personnalisés selon vos besoins spécifiques",
      ]}
      process={[
        {
          title: "Consultation initiale",
          description:
            "Évaluation de votre état de santé général, de vos besoins et objectifs. Choix du cocktail vitaminique adapté.",
        },
        {
          title: "Installation confortable",
          description:
            "Installation dans notre espace détente privé. Mise en place de la perfusion intraveineuse par notre équipe médicale.",
        },
        {
          title: "Perfusion et relaxation",
          description:
            "Perfusion lente des nutriments pendant que vous vous détendez. Surveillance continue pour votre sécurité et confort.",
        },
        {
          title: "Conseils personnalisés",
          description:
            "Recommandations pour optimiser et prolonger les bénéfices du traitement. Planification des séances suivantes si nécessaire.",
        },
      ]}
      duration="30 à 60 minutes"
      sessions="1 à 4 séances/mois selon besoins"
      results="Effets immédiats, durée 1-2 semaines"
      price="À partir de 150€/séance"
      onBookingClick={onBookingClick}
    />
  );
}
