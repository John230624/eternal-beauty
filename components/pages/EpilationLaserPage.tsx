import { TreatmentPageLayout } from "@/components/TreatmentPageLayout";

interface EpilationLaserPageProps {
  onBookingClick: () => void;
}

export function EpilationLaserPage({
  onBookingClick,
}: EpilationLaserPageProps) {
  return (
    <TreatmentPageLayout
      title="Épilation laser"
      subtitle="Technologie laser de dernière génération pour une peau douce et lisse durablement"
      heroImage="https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXNlciUyMGhhaXIlMjByZW1vdmFsJTIwdHJlYXRtZW50fGVufDF8fHx8MTc2MjcxMjI3NXww&ixlib=rb-4.1.0&q=80&w=1080"
      description="L'épilation laser est une méthode révolutionnaire qui permet d'éliminer les poils de manière progressive et durable. Notre technologie de pointe s'adapte à tous les types de peau et de poils, offrant des résultats exceptionnels en toute sécurité. Le laser cible précisément le follicule pileux sans endommager la peau environnante, garantissant un traitement efficace et confortable."
      benefits={[
        "Élimination durable des poils indésirables sur toutes les zones du corps",
        "Technologie adaptée à tous les types et couleurs de peau",
        "Séances rapides et peu douloureuses avec système de refroidissement",
        "Résultats progressifs et naturels visibles dès les premières séances",
        "Réduction significative de la pilosité dès 4 à 6 séances",
        "Fin des irritations et poils incarnés liés au rasage ou à l'épilation classique",
      ]}
      process={[
        {
          title: "Consultation initiale",
          description:
            "Évaluation de votre type de peau et de pilosité, définition d'un protocole personnalisé et test de sensibilité.",
        },
        {
          title: "Préparation de la zone",
          description:
            "Nettoyage et rasage de la zone à traiter si nécessaire. Application d'un gel de protection.",
        },
        {
          title: "Traitement laser",
          description:
            "Application du laser sur la zone ciblée avec système de refroidissement pour votre confort. Le laser émet des impulsions précises.",
        },
        {
          title: "Soins post-traitement",
          description:
            "Application d'une crème apaisante et conseils personnalisés pour optimiser les résultats et le confort.",
        },
      ]}
      duration="20 à 60 min selon la zone"
      sessions="4 à 8 séances espacées"
      results="Jusqu'à 90% de réduction"
      price="À partir de 80€/séance"
      onBookingClick={onBookingClick}
    />
  );
}
