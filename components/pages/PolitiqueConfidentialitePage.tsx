import { motion } from "framer-motion";
import { Shield, Lock, Eye, UserCheck, FileText, AlertCircle } from "lucide-react";

export function PolitiqueConfidentialitePage() {
  return (
    <div className="bg-[#fdfcfb] min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] bg-linear-to-br from-[#e1746a]/5 via-white to-[#ff9d78]/5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#e1746a]/10 rounded-2xl mb-6">
            <Shield className="w-8 h-8 text-[#e1746a]" />
          </div>
          <h1 className="font-['Rethink_Sans',sans-serif] text-[48px] md:text-[64px] lg:text-[80px] leading-[1.1] text-[#0c0c0c] mb-6">
            Politique de confidentialité
          </h1>
          <p className="font-['Outfit',sans-serif] text-[18px] text-[#0c0c0c]/70">
            Protection de vos données personnelles
          </p>
        </motion.div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-20 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto space-y-12"
        >
          {/* Introduction */}
          <div className="p-8 bg-linear-to-br from-[#e1746a]/5 to-[#ff9d78]/5 rounded-2xl border border-[#e1746a]/20">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-[#e1746a] shrink-0 mt-1" />
              <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
                <p>
                  La protection de vos données personnelles est notre priorité. Cette politique vous informe sur la manière dont nous collectons, utilisons et protégeons vos informations conformément au RGPD.
                </p>
              </div>
            </div>
          </div>

          {/* Données collectées */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-7 h-7 text-[#e1746a]" />
              <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c]">
                Données collectées
              </h2>
            </div>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed space-y-4">
              <p>Nous collectons les données suivantes :</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Identité : nom, prénom, date de naissance</li>
                <li>Coordonnées : adresse email, numéro de téléphone, adresse postale</li>
                <li>Données de santé : uniquement dans le cadre médical et avec votre consentement explicite</li>
                <li>Données de navigation : cookies, adresse IP, pages consultées</li>
              </ul>
            </div>
          </div>

          {/* Finalités */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <UserCheck className="w-7 h-7 text-[#e1746a]" />
              <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c]">
                Utilisation des données
              </h2>
            </div>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed space-y-4">
              <p>Vos données sont utilisées pour :</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Gérer vos rendez-vous et consultations</li>
                <li>Assurer le suivi médical de vos traitements</li>
                <li>Vous informer de nos services et promotions (avec votre accord)</li>
                <li>Améliorer la qualité de nos services</li>
                <li>Respecter nos obligations légales et réglementaires</li>
              </ul>
            </div>
          </div>

          {/* Base légale */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Base légale du traitement
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                Le traitement de vos données repose sur :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
                <li>Votre consentement explicite pour les données de santé</li>
                <li>L'exécution du contrat de soins</li>
                <li>Le respect d'obligations légales (comptabilité, facturation)</li>
                <li>Notre intérêt légitime pour l'amélioration de nos services</li>
              </ul>
            </div>
          </div>

          {/* Destinataires */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Eye className="w-7 h-7 text-[#e1746a]" />
              <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c]">
                Destinataires des données
              </h2>
            </div>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                Vos données sont accessibles uniquement à :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
                <li>Notre personnel médical et administratif habilité</li>
                <li>Nos sous-traitants techniques (hébergement, maintenance)</li>
                <li>Les autorités compétentes sur demande légale</li>
              </ul>
              <p className="mt-4">
                Nous ne vendons ni ne louons vos données à des tiers.
              </p>
            </div>
          </div>

          {/* Durée de conservation */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Durée de conservation
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Dossier médical : 20 ans après le dernier contact</li>
                <li>Données de facturation : 10 ans (obligation comptable)</li>
                <li>Données de prospection : 3 ans après le dernier contact</li>
                <li>Cookies : 13 mois maximum</li>
              </ul>
            </div>
          </div>

          {/* Sécurité */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-7 h-7 text-[#e1746a]" />
              <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c]">
                Sécurité des données
              </h2>
            </div>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                Nous mettons en œuvre toutes les mesures techniques et organisationnelles appropriées pour garantir la sécurité de vos données :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
                <li>Chiffrement des données sensibles (SSL/TLS)</li>
                <li>Accès restreint au personnel autorisé</li>
                <li>Sauvegardes régulières et sécurisées</li>
                <li>Audits de sécurité périodiques</li>
              </ul>
            </div>
          </div>

          {/* Vos droits */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Vos droits
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p className="mb-4">Conformément au RGPD, vous disposez des droits suivants :</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Droit d'accès :</strong> obtenir une copie de vos données</li>
                <li><strong>Droit de rectification :</strong> corriger vos données inexactes</li>
                <li><strong>Droit à l'effacement :</strong> demander la suppression de vos données</li>
                <li><strong>Droit à la limitation :</strong> limiter le traitement de vos données</li>
                <li><strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré</li>
                <li><strong>Droit d'opposition :</strong> vous opposer au traitement de vos données</li>
                <li><strong>Droit de retirer votre consentement</strong> à tout moment</li>
              </ul>
              <p className="mt-6">
                Pour exercer vos droits, contactez-nous à : <a href="mailto:dpo@clinique-excellence.fr" className="text-[#e1746a] hover:underline">dpo@clinique-excellence.fr</a>
              </p>
              <p className="mt-4">
                Vous disposez également du droit d'introduire une réclamation auprès de la CNIL.
              </p>
            </div>
          </div>

          {/* Cookies */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Cookies
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>Nous utilisons les cookies suivants :</p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
                <li><strong>Cookies essentiels :</strong> nécessaires au fonctionnement du site</li>
                <li><strong>Cookies analytiques :</strong> mesure d'audience (avec votre consentement)</li>
                <li><strong>Cookies de préférence :</strong> mémorisation de vos choix</li>
              </ul>
              <p className="mt-4">
                Vous pouvez gérer vos préférences cookies à tout moment via les paramètres de votre navigateur.
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="p-8 bg-white rounded-2xl border border-[#0c0c0c]/10">
            <h2 className="font-['Rethink_Sans',sans-serif] text-[28px] text-[#0c0c0c] mb-4">
              Contact DPO
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>Délégué à la Protection des Données (DPO)</p>
              <p className="mt-2">Email : <a href="mailto:dpo@clinique-excellence.fr" className="text-[#e1746a] hover:underline">dpo@clinique-excellence.fr</a></p>
              <p>Adresse : 123 Avenue des Champs-Élysées, 75008 Paris</p>
            </div>
          </div>

          {/* Mise à jour */}
          <div className="text-center pt-8 border-t border-[#0c0c0c]/10">
            <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/50">
              Dernière mise à jour : 10 novembre 2024
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
