import { TreatmentPageLayout } from "@/components/TreatmentPageLayout";

interface DetatouagePageProps {
  onBookingClick: () => void;
}

export function DetatouagePage({ onBookingClick }: DetatouagePageProps) {
  return (
    <TreatmentPageLayout
      title="Détatouage"
      subtitle="Effacement progressif et sécurisé de vos tatouages grâce à la technologie laser Q-Switched"
      heroImage="https://images.unsplash.com/photo-1753260724749-25110c0ce91c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXR0b28lMjByZW1vdmFsJTIwY2xpbmljfGVufDF8fHx8MTc2MjcxMjI3Nnww&ixlib=rb-4.1.0&q=80&w=1080"
      description="Notre technologie laser Q-Switched de dernière génération permet d'effacer vos tatouages en toute sécurité. Le laser fragmente les pigments d'encre en minuscules particules qui sont ensuite naturellement éliminées par le système lymphatique. Notre expertise nous permet de traiter tous types de tatouages, couleurs et tailles avec une efficacité maximale."
      benefits={[
        "Effacement progressif sans cicatrices avec notre technologie de pointe",
        "Traitement efficace sur toutes les couleurs d'encre, même les plus résistantes",
        "Protocole adapté à tous les types de peau et phototypes",
        "Suivi médical personnalisé tout au long du processus",
        "Résultats visibles dès les premières séances",
        "Procédure sécurisée réalisée par des professionnels qualifiés",
      ]}
      process={[
        {
          title: "Consultation et analyse",
          description:
            "Examen détaillé du tatouage, évaluation de la couleur, profondeur et taille. Établissement d'un plan de traitement personnalisé.",
        },
        {
          title: "Préparation et anesthésie",
          description:
            "Nettoyage de la zone. Application d'une crème anesthésiante locale pour votre confort pendant le traitement.",
        },
        {
          title: "Traitement laser",
          description:
            "Le laser Q-Switched fragmente les pigments d'encre en impulsions ultra-courtes. Sensation comparable à un élastique sur la peau.",
        },
        {
          title: "Soins et récupération",
          description:
            "Pansement protecteur et conseils post-traitement. Surveillance de la cicatrisation entre les séances.",
        },
      ]}
      duration="15 à 45 min selon la taille"
      sessions="5 à 15 séances espacées"
      results="Effacement significatif à complet"
      price="À partir de 150€/séance"
      onBookingClick={onBookingClick}
    />
  );
}
