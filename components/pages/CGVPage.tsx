import { motion } from "framer-motion";
import { FileText } from "lucide-react";

export function CGVPage() {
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
            <FileText className="w-8 h-8 text-[#e1746a]" />
          </div>
          <h1 className="font-['Rethink_Sans',sans-serif] text-[48px] md:text-[64px] lg:text-[80px] leading-[1.1] text-[#0c0c0c] mb-6">
            Conditions Générales de Vente
          </h1>
          <p className="font-['Outfit',sans-serif] text-[18px] text-[#0c0c0c]/70">
            Conditions applicables à nos prestations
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
          {/* Préambule */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Préambule
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                Les présentes Conditions Générales de Vente (CGV) s'appliquent à toutes les prestations de soins esthétiques et médicaux proposées par la Clinique de Beauté Excellence, située au 123 Avenue des Champs-Élysées, 75008 Paris.
              </p>
              <p className="mt-4">
                Toute réservation ou commande implique l'acceptation sans réserve des présentes CGV.
              </p>
            </div>
          </div>

          {/* Article 1 */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Article 1 - Prestations
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed space-y-4">
              <p>
                Nos prestations comprennent notamment :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Épilation laser</li>
                <li>Détatouage au laser</li>
                <li>Injections esthétiques (acide hyaluronique, toxine botulique)</li>
                <li>Soins du visage</li>
                <li>Vitaminothérapie</li>
                <li>Massage esthétique</li>
              </ul>
              <p className="mt-4">
                Toute prestation fait l'objet d'une consultation préalable obligatoire avec un professionnel qualifié.
              </p>
            </div>
          </div>

          {/* Article 2 */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Article 2 - Réservation et rendez-vous
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed space-y-4">
              <p>
                Les rendez-vous peuvent être pris :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Par téléphone au +33 1 23 45 67 89</li>
                <li>Par email à contact@clinique-excellence.fr</li>
                <li>Directement en ligne via notre formulaire de réservation</li>
              </ul>
              <p className="mt-4">
                Toute réservation sera confirmée par email ou SMS dans les 24h ouvrées.
              </p>
            </div>
          </div>

          {/* Article 3 */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Article 3 - Tarifs
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                Les tarifs de nos prestations sont indiqués en euros TTC. Ils sont susceptibles d'évoluer à tout moment mais seront facturés sur la base des tarifs en vigueur au moment de la réservation.
              </p>
              <p className="mt-4">
                Des forfaits et packages multi-séances sont disponibles. Les tarifs détaillés sont communiqués lors de la consultation initiale.
              </p>
            </div>
          </div>

          {/* Article 4 */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Article 4 - Modalités de paiement
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed space-y-4">
              <p>
                Les moyens de paiement acceptés sont :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Carte bancaire (Visa, Mastercard, American Express)</li>
                <li>Espèces (jusqu'à 1000€)</li>
                <li>Chèque</li>
                <li>Virement bancaire</li>
              </ul>
              <p className="mt-4">
                Le paiement s'effectue au moment de la prestation, sauf pour les forfaits qui peuvent nécessiter un acompte de 30%.
              </p>
              <p className="mt-4">
                Des facilités de paiement en plusieurs fois peuvent être proposées pour les forfaits supérieurs à 500€.
              </p>
            </div>
          </div>

          {/* Article 5 */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Article 5 - Annulation et modification
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                Toute annulation ou modification de rendez-vous doit être effectuée au moins <strong>48 heures à l'avance</strong> par téléphone ou email.
              </p>
              <p className="mt-4">
                En cas d'annulation tardive (moins de 48h) ou d'absence non justifiée :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
                <li>1ère fois : simple rappel</li>
                <li>2ème fois : facturation de 50% du montant de la séance</li>
                <li>3ème fois : facturation de 100% du montant de la séance</li>
              </ul>
              <p className="mt-4">
                Les séances annulées dans le cadre d'un forfait ne sont ni remboursables ni reportables au-delà de la durée de validité du forfait (12 mois).
              </p>
            </div>
          </div>

          {/* Article 6 */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Article 6 - Droit de rétractation
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                Conformément à l'article L221-28 du Code de la consommation, le droit de rétractation de 14 jours ne s'applique pas aux prestations de services pleinement exécutées avant la fin du délai de rétractation.
              </p>
              <p className="mt-4">
                Pour les forfaits non commencés, vous disposez d'un délai de rétractation de 14 jours à compter de la signature du contrat.
              </p>
            </div>
          </div>

          {/* Article 7 */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Article 7 - Contre-indications et consentement éclairé
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                Le client s'engage à signaler toute contre-indication médicale susceptible d'affecter la prestation (grossesse, allergies, traitements en cours, pathologies).
              </p>
              <p className="mt-4">
                Un formulaire de consentement éclairé sera signé avant toute intervention, après information complète sur les bénéfices, risques et alternatives.
              </p>
              <p className="mt-4">
                La clinique se réserve le droit de refuser une prestation en cas de contre-indication médicale.
              </p>
            </div>
          </div>

          {/* Article 8 */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Article 8 - Responsabilité
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                La clinique met en œuvre tous les moyens pour assurer des prestations de qualité avec des équipements aux normes et des praticiens qualifiés.
              </p>
              <p className="mt-4">
                Les résultats peuvent varier selon les personnes. Aucune garantie de résultat ne peut être formellement apportée.
              </p>
              <p className="mt-4">
                La clinique est assurée en responsabilité civile professionnelle auprès de [Nom de l'assureur], police n°XXXXX.
              </p>
            </div>
          </div>

          {/* Article 9 */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Article 9 - Réclamations
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                Pour toute réclamation, merci de nous contacter par email à contact@clinique-excellence.fr ou par courrier à notre adresse.
              </p>
              <p className="mt-4">
                Nous nous engageons à répondre dans un délai de 15 jours ouvrés.
              </p>
              <p className="mt-4">
                En cas de litige, une solution amiable sera recherchée avant toute action judiciaire. À défaut, le tribunal compétent sera celui du ressort de Paris.
              </p>
            </div>
          </div>

          {/* Article 10 */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Article 10 - Données personnelles
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                Les données personnelles collectées font l'objet d'un traitement informatique conforme au RGPD.
              </p>
              <p className="mt-4">
                Pour plus d'informations, consultez notre <a href="#" className="text-[#e1746a] hover:underline">Politique de Confidentialité</a>.
              </p>
            </div>
          </div>

          {/* Article 11 */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Article 11 - Modifications des CGV
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                La clinique se réserve le droit de modifier les présentes CGV à tout moment. Les conditions applicables sont celles en vigueur à la date de la réservation.
              </p>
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
