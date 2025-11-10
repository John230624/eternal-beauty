import { TreatmentPageLayout } from "@/components/TreatmentPageLayout";

interface InjectionsPageProps {
  onBookingClick: () => void;
}

export function InjectionsPage({ onBookingClick }: InjectionsPageProps) {
  return (
    <TreatmentPageLayout
      title="Injections"
      subtitle="Résultats naturels et harmonieux avec acide hyaluronique et botox médical"
      heroImage="https://images.unsplash.com/photo-1687869486538-37594fa3e94d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNpYWwlMjBpbmplY3Rpb24lMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzYyNDIyMzUwfDA&ixlib=rb-4.1.0&q=80&w=1080"
      description="Nos injections d'acide hyaluronique et de toxine botulique sont réalisées par des médecins experts en médecine esthétique. Nous privilégions des résultats naturels qui respectent l'harmonie de votre visage. L'acide hyaluronique restaure les volumes et hydrate en profondeur, tandis que la toxine botulique lisse les rides d'expression avec subtilité. Chaque traitement est personnalisé selon vos besoins et vos attentes."
      benefits={[
        "Correction des rides et ridules avec des résultats immédiats et naturels",
        "Restauration des volumes du visage (pommettes, lèvres, menton)",
        "Hydratation profonde et effet repulpant de la peau",
        "Prévention du vieillissement cutané grâce à une action ciblée",
        "Traitement rapide sans éviction sociale",
        "Produits premium certifiés et biocompatibles pour votre sécurité",
      ]}
      process={[
        {
          title: "Consultation médicale",
          description:
            "Analyse morphologique du visage, discussion de vos attentes et définition d'un plan de traitement sur-mesure.",
        },
        {
          title: "Préparation",
          description:
            "Nettoyage et désinfection de la zone. Application d'une crème anesthésiante si nécessaire pour votre confort.",
        },
        {
          title: "Injections précises",
          description:
            "Injections réalisées avec des aiguilles ultra-fines ou micro-canules pour un maximum de précision et de confort.",
        },
        {
          title: "Suivi post-traitement",
          description:
            "Massage doux si nécessaire, conseils personnalisés et rendez-vous de contrôle après 15 jours.",
        },
      ]}
      duration="30 à 45 minutes"
      sessions="1 séance, retouche possible"
      results="Immédiat, dure 6 à 18 mois"
      price="À partir de 250€/zone"
      onBookingClick={onBookingClick}
    />
  );
}
