import { TreatmentPageLayout } from "../TreatmentPageLayout";

interface MassagePageProps {
  onBookingClick: () => void;
}

export function MassagePage({ onBookingClick }: MassagePageProps) {
  return (
    <TreatmentPageLayout
      title="Massage"
      subtitle="Détente absolue et bien-être thérapeutique par des techniques expertes"
      heroImage="https://images.unsplash.com/photo-1745327883508-b6cd32e5dde5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBtYXNzYWdlJTIwdGhlcmFweXxlbnwxfHx8fDE3NjI2MjcyNDh8MA&ixlib=rb-4.1.0&q=80&w=1080"
      description="Nos massages thérapeutiques combinent techniques ancestrales et approches modernes pour vous offrir une expérience de détente profonde. Nos praticiens experts adaptent chaque séance à vos besoins spécifiques, que vous recherchiez la relaxation, le soulagement de tensions musculaires ou la revitalisation énergétique. Dans un environnement apaisant et luxueux, laissez-vous transporter vers un état de bien-être absolu."
      benefits={[
        "Relaxation profonde et réduction significative du stress et de l'anxiété",
        "Soulagement des tensions musculaires et des douleurs chroniques",
        "Amélioration de la circulation sanguine et lymphatique",
        "Meilleure qualité de sommeil et récupération optimale",
        "Boost du système immunitaire et détoxification naturelle",
        "Moment privilégié de reconnexion corps-esprit",
      ]}
      process={[
        {
          title: "Consultation bien-être",
          description:
            "Discussion de vos besoins, zones de tension et préférences. Choix du type de massage et des huiles essentielles adaptées.",
        },
        {
          title: "Préparation et ambiance",
          description:
            "Installation sur notre table de massage chauffante dans une ambiance apaisante (lumière tamisée, musique douce, aromathérapie).",
        },
        {
          title: "Massage personnalisé",
          description:
            "Application de techniques expertes adaptées à vos besoins : suédois, deep tissue, pierres chaudes, ou massage ayurvédique.",
        },
        {
          title: "Retour au calme",
          description:
            "Temps de repos pour prolonger les bienfaits. Infusion détox offerte et conseils pour maintenir le bien-être au quotidien.",
        },
      ]}
      duration="60 à 90 minutes"
      sessions="Selon vos besoins"
      results="Bien-être immédiat et durable"
      price="À partir de 90€/séance"
      onBookingClick={onBookingClick}
    />
  );
}
